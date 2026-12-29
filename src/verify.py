import json,struct,base64,os
f=open("../Qubba-V4.glb","rb").read()
assert len(f)==struct.unpack_from('I',f,8)[0]
g=json.loads(f[20:20+struct.unpack_from('I',f,12)[0]])
assert base64.b64encode(f) in open("../index.html","rb").read()
assert all('bufferView' in i and 'uri' not in i for i in g['images'])
print(len(g['images']),len(g['meshes']),len(g['materials']),len(f))
