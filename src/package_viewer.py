import json,struct,base64,pathlib
root=pathlib.Path('..')
b=(root/'Qubba-V4.glb').read_bytes()
n=struct.unpack_from('<I',b,12)[0]
g=json.loads(b[20:20+n])
for i,img in enumerate(g['images']):
 v=g['bufferViews'][img['bufferView']]
 start=28+n+v.get('byteOffset',0)
 names=[m['name'] for m in g['materials'] if 'baseColorTexture' in m['pbrMetallicRoughness'] and g['textures'][m['pbrMetallicRoughness']['baseColorTexture']['index']]['source']==i]
 name=str(i).zfill(2)+'-'+'-'.join(names)+('.png' if img['mimeType']=='image/png' else '.jpg')
 (root/'textures'/name).write_bytes(b[start:start+v['byteLength']])
viewer=pathlib.Path('v.js').read_text()
assert viewer.count('MODEL64')==1
(root/'index.html').write_text(pathlib.Path('shell').read_text()+viewer.replace('MODEL64',base64.b64encode(b).decode())+'</script></html>')
