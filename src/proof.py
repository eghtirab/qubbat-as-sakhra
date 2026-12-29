from playwright.sync_api import sync_playwright
import base64,os,sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
 a=b.new_page(viewport={'width':1024,'height':850})
 a.on('console',lambda m:print(m.text[:300],flush=True))
 a.on('pageerror',lambda m:print(m.stack,flush=True))
 if sys.argv[1]=='make':
  with a.expect_download(timeout=90000) as dl:a.goto('file://'+os.getcwd()+'/make.html')
  dl.value.save_as('Final.glb')
 else:
  a.goto('file://'+os.getcwd()+'/preview.html');a.wait_for_function('window.done',timeout=90000)
  for i in sys.argv[2:]:
   a.evaluate('snap('+i+')')
   a.wait_for_timeout(550)
   a.screenshot(timeout=120000,path='../previews/check'+i+'.jpg',quality=95)
 b.close()
