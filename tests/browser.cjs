const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site'),prefix='/table-reading-room/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let name=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):'';
  if(u.pathname===prefix)name='index.html';
  const ok=files.has(name);if(!ok)name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});
async function text(page,id,value){assert.equal(await page.locator('#'+id).textContent(),String(value),id);}
const original=['arch','bloom','cairn','drift','echo','fold','grain','hinge'],asc=['hinge','bloom','drift','arch','fold','echo','cairn','grain'],desc=['echo','arch','fold','bloom','drift','hinge','cairn','grain'],all=['name','family','index','edition','tone'];
async function receipt(page,rows,cols,sort,direction){assert.deepEqual(await page.locator('#head th').evaluateAll(a=>a.map(e=>e.dataset.key)),cols);assert.deepEqual(await page.locator('#body tr').evaluateAll(a=>a.map(e=>e.dataset.id)),rows);assert.equal(await page.locator('#body tr th[scope=row]').count(),8);assert.equal(await page.locator('#head th[scope=col]').count(),cols.length);assert.equal(await page.locator('#head th[aria-sort]').count(),sort?1:0);if(sort)assert.equal(await page.locator('#head th[data-key="'+sort+'"]').getAttribute('aria-sort'),direction);assert.equal(await page.locator('#body tr').evaluateAll((a,expectedCols)=>a.every(row=>Array.from(row.children).map(e=>e.dataset.key).join(',')===expectedCols.join(',')),cols),true);await text(page,'shown',cols.length);await text(page,'rows',8);}
async function journey(browser,url,width,motion){
 const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390,reducedMotion:motion});const page=await ctx.newPage(),errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url());});
 for(let name of ['', 'method.html','studio.html','privacy.html']){assert.equal((await page.goto(url+name)).status(),200);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true)}
 await page.goto(url+'lab.html');await page.locator('#body tr').first().waitFor();await receipt(page,original,all,null);
 let index=page.locator('#head th[data-key=index] button');await index.focus();await page.keyboard.press('Space');await receipt(page,asc,all,'index','ascending');assert.equal(await index.evaluate(e=>document.activeElement===e),true);await page.keyboard.press('Enter');await receipt(page,desc,all,'index','descending');assert.equal(await index.evaluate(e=>document.activeElement===e),true);assert.equal(await page.locator('#body tr').last().locator('[data-key=index]').innerText(),'Not set');
 await page.locator('#checks input[value=index]').uncheck();await receipt(page,original,['name','family','edition','tone'],null);await page.locator('#undo').click();await receipt(page,desc,all,'index','descending');assert.equal(await page.locator('#checks input[value=index]').isChecked(),true);
 await page.locator('#column').selectOption({value:'index'});if(width<=390)await page.locator('#earlier').tap();else await page.locator('#earlier').click();await receipt(page,desc,['name','index','family','edition','tone'],'index','descending');
 await page.locator('#checks input[value=tone]').uncheck();await receipt(page,desc,['name','index','family','edition'],'index','descending');await page.locator('#checks input[value=tone]').check();await receipt(page,desc,['name','index','family','edition','tone'],'index','descending');
 await page.locator('#reset').click();await receipt(page,original,all,null);await text(page,'history',0);assert.equal(await page.locator('#undo').isDisabled(),true);assert.equal(await page.locator('#column').inputValue(),'family');
 for(let key of ['family','index','edition','tone'])await page.locator('#checks input[value='+key+']').uncheck();await receipt(page,original,['name'],null);await page.locator('#reset').click();await receipt(page,original,all,null);
 const geometry=await page.evaluate(()=>{const w=document.querySelector('.table-wrap'),t=w.querySelector('table');return {viewport:innerWidth,document:document.documentElement.scrollWidth,wrapWidth:w.clientWidth,wrapScroll:w.scrollWidth,tableWidth:t.getBoundingClientRect().width,overflow:getComputedStyle(w).overflowX};});assert.ok(geometry.document<=geometry.viewport,JSON.stringify(geometry));assert.ok(geometry.wrapWidth<=geometry.viewport,JSON.stringify(geometry));assert.equal(geometry.overflow,'auto');assert.ok(geometry.wrapScroll+1>=geometry.tableWidth,JSON.stringify(geometry));if(width===320)assert.ok(geometry.wrapScroll>geometry.wrapWidth,JSON.stringify(geometry));assert.equal((await page.goto(url+'unknown')).status(),404);assert.match(await page.locator('h1').innerText(),/missing/);assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH,'Use an existing Chrome executable.');
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+prefix;
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
  try{for(const width of [1280,768,390,320])for(const motion of ['no-preference','reduce']){
    await journey(browser,url,width,motion);console.log('Passed',width,motion);
  }}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
