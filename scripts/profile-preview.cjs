// Anonymous, public profile pages only. No account session or credentials.
const {chromium}=require('playwright-core'),fs=require('node:fs');
const profiles={"goodreads":"https://www.goodreads.com/user/show/171101400-kozmonotizen","letterboxd":"https://letterboxd.com/kozmonotizen/","spotify":"https://open.spotify.com/user/21vmivdyyzsuog7dige5e6p4y"};
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true});
 try{
 await Promise.all(Object.entries(profiles).map(async ([name,url])=>{
  const page=await browser.newPage({viewport:{width:name==='spotify'?800:1070,height:name==='spotify'?450:800},locale:'tr-TR'});
  try{
   const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:20000});
   const headers=res.headers();
   console.log('profile status',name,res.status(),headers['x-frame-options']||'-',headers['content-security-policy']?.match(/frame-ancestors [^;]*/)?.[0]||'-');
   if(!res.ok())return;
   await page.waitForTimeout(3800);
   const body=await page.locator('body').innerText();
   const title=await page.title();
   console.log('public profile',name,title.slice(0,80));
   if(!/kozmonotizen|ahmet/i.test(body+' '+title)||/just a moment|captcha|access denied|robot check/i.test(title))return;
   await page.screenshot({type:'jpeg',quality:88,path:'public/images/room/'+name+'-public.jpg',fullPage:name!=='spotify',timeout:12000});
   console.log('rendered profile',name)
  }catch(e){console.log('unavailable profile',name,e.name)}
  finally{await page.close()}
 }))
 }finally{await browser.close()}
})()
