from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
 a=b.new_page(viewport={'width':390,'height':805},is_mobile=True,has_touch=True)
 a.set_default_timeout(180000);errors=[]
 a.on('pageerror',lambda m:errors.append(m.stack))
 a.goto('file://'+os.getcwd()+'/../index.html')
 a.wait_for_function('window.done')
 d=a.context.new_cdp_session(a)
 def touch(t,*pts):
  d.send('Input.dispatchTouchEvent',dict(type='touch'+t,touchPoints=[dict(x=x,y=y,id=i+1) for i,(x,y) in enumerate(pts)]))
 def scale():return a.locator('#scale').text_content()
 def shot(name):a.screenshot(path=name+'.jpg',quality=92)
 print(a.locator('nav .on').text_content(),flush=True)
 shot('begin')
 touch('Start',(67,629));touch('Move',(67,576));a.wait_for_timeout(1600);touch('End')
 shot('walked')
 for n in [1,5,0]:
  a.evaluate('document.querySelector("nav").children[%i].click()'%n)
  touch('Start',(145,310),(245,310));touch('Move',(95,310),(295,310));up=scale()
  touch('Move',(155,310),(235,310));down=scale();touch('End')
  print(n,up,down,flush=True)
  assert up=='2.0×' and down=='0.8×'
  a.evaluate('document.getElementById("scale").click()')
  assert scale()=='1.0×'
 a.evaluate('document.querySelector("nav").children[4].click()')
 touch('Start',(32,308));touch('Move',(195,443));touch('Move',(358,580));touch('End')
 shot('windows')
 print(errors,flush=True)
 b.close()
