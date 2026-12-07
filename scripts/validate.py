#!/usr/bin/env python3
"""Validasi situs sebelum deploy. Gagal (exit 1) bila ada masalah yang akan merusak situs live."""
import glob, json, os, re, sys
from xml.dom import minidom

BASE = 'https://greeneryvilaofficial.github.io/Greenvers/'
ALLOWED_DATA = {'villa-resmi.json', 'laporan-palsu.json'}
errors = []
def fail(msg): errors.append(msg)

# 1. JSON valid
for f in glob.glob('data/*.json'):
    try: json.load(open(f, encoding='utf-8'))
    except Exception as e: fail(f'{f}: JSON tidak valid ({e})')

# 2. Folder data hanya berisi data publik. Catatan tamu bermasalah TIDAK boleh masuk repo (publik).
for f in os.listdir('data'):
    if f not in ALLOWED_DATA:
        fail(f'data/{f}: file tidak dikenal. Jangan simpan data tamu atau pribadi di repo publik.')

# 3. laporan-palsu.json hanya berisi domain situs, bukan data pribadi
try:
    for d in json.load(open('data/laporan-palsu.json', encoding='utf-8')).get('domain_palsu', []):
        if not isinstance(d, str) or not re.fullmatch(r'[a-z0-9][a-z0-9.-]*\.[a-z]{2,}', d.strip().lower()):
            fail(f'data/laporan-palsu.json: "{d}" bukan domain. Isi hanya domain situs penipuan.')
except Exception:
    pass

# 4. Semua rujukan file lokal harus ada (Linux membedakan huruf besar/kecil, seperti GitHub Pages)
def resolve(ref, src):
    ref = ref.strip().strip('\'"')
    if not ref or ref.startswith(('#', 'mailto:', 'tel:', 'data:', 'javascript:', '//', 'blob:')): return None
    if re.search(r'[{}+$]', ref): return None
    if ref.startswith('http'):
        if not ref.startswith(BASE): return None
        ref = ref[len(BASE):]
    ref = re.split(r'[?#]', ref)[0]
    if not ref or ref.endswith('/'): return None
    if src.endswith('.css'): ref = os.path.normpath(os.path.join(os.path.dirname(src), ref))
    return ref.lstrip('./') if not ref.startswith('..') else ref

files = ['index.html'] + glob.glob('css/*.css') + glob.glob('js/*.js')
EXT = r'(?:webp|png|jpe?g|gif|svg|ico|mp3|mp4|json|css|js)'
for src in files:
    text = open(src, encoding='utf-8').read()
    refs = set(re.findall(r'(?:src|href|content)=["\']([^"\']+)["\']', text) if src.endswith('.html') else [])
    refs |= set(re.findall(r'url\(([^)]+)\)', text))
    refs |= set(re.findall(r'["\']([A-Za-z0-9_./:-]+\.' + EXT + r')["\']', text))
    refs |= set(re.findall(r'(https://greeneryvilaofficial\.github\.io/Greenvers/[^\s"\'<>)]+)', text))
    for r in sorted(refs):
        p = resolve(r, src)
        if p and re.search(r'\.' + EXT + r'$', p, re.I) and not os.path.exists(p):
            fail(f'{src}: rujukan "{r}" -> file "{p}" tidak ditemukan')

# 5. sitemap dan robots
try:
    doc = minidom.parse('sitemap.xml')
    if not doc.getElementsByTagName('loc'): fail('sitemap.xml: tidak ada <loc>')
except Exception as e:
    fail(f'sitemap.xml: kosong atau tidak valid ({e})')
if not os.path.exists('robots.txt') or os.path.getsize('robots.txt') == 0:
    fail('robots.txt: kosong atau tidak ada')

if errors:
    print('VALIDASI GAGAL:'); [print(' -', e) for e in errors]; sys.exit(1)
print('Validasi lolos.')
