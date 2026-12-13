from pathlib import Path
import shutil

r = Path(__file__).resolve().parents[1]
d = r / 'dist'
if d.exists():
    shutil.rmtree(d)
d.mkdir()

EXCLUDE_NAMES = {
    'dist', '.openai', 'scripts', 'content', 'templates', '.git',
    'validation-results.json'
}

for p in r.iterdir():
    if p.name in EXCLUDE_NAMES or p.suffix.lower() == '.md':
        continue
    if p.is_dir():
        shutil.copytree(p, d / p.name)
    else:
        shutil.copy2(p, d / p.name)
print(f'Packaged production static site to {d}')
