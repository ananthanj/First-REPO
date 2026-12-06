const {chromium}=require('playwright');
const boards={'a-post':[1080,1350],'a-story':[1080,1920],'b-post':[1080,1350],'b-story':[1080,1920],'c-post':[1080,1350],'c-story':[1080,1920]};
(async()=>{const b=await chromium.launch();
for(const [id,[w,h]] of Object.entries(boards)){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
 await p.goto('file://'+__dirname+'/index.html?board='+id);
 await p.evaluate(()=>document.fonts.ready); await p.waitForLoadState('networkidle');
 const fonts=await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join(','));
 await p.screenshot({path:''+__dirname+'/export/kadhastree-'+id+'.png'});
 console.log(id,'fonts:',fonts); await p.close();}
await b.close()})();
