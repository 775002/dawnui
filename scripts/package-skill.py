"""Bundle a single self-contained DawnUI skill for offline use."""
import json, sys, zipfile
from pathlib import Path
root = Path(__file__).resolve().parents[1]
bundle = root / 'skills/dawnui'
dest = Path(sys.argv[1]) if len(sys.argv)>1 else root.parent / 'DawnUI-Skill-Offline.zip'
index = root / 'registry/index.json'
data = json.loads(index.read_text(encoding='utf-8'))
with zipfile.ZipFile(dest,'x',compression=zipfile.ZIP_DEFLATED) as out:
    for path in sorted(bundle.rglob('*')):
        if path.is_file() and not any(p.startswith('.') for p in path.relative_to(bundle).parts):
            out.write(path,'dawnui/'+path.relative_to(bundle).as_posix())
    out.write(root/'LICENSE.md','dawnui/LICENSE.md')
    out.write(index,'dawnui/registry/index.json')
    for item in data['components']:
        path = 'registry/components/'+item['id']+'.html'
        assert '/'+path == item['source']
        out.write(root/path,'dawnui/'+path)
print(dest,len(data['components']))
