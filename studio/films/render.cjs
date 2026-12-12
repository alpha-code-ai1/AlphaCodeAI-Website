const {chromium}=require('playwright'),{pathToFileURL}=require('url'),{spawn}=require('child_process'),{once}=require('events'),fs=require("fs"),sharp=require("sharp")
;(async()=>{
const browser=await chromium.launch({channel:"chrome"}), page=await browser.newPage({viewport:{width:1280,height:720}})
await page.goto(pathToFileURL('films/stage.html').href)
for(const id of ['web-design','applications','ai-automations']){
await page.evaluate(id=>loadFilm(id),id)
const frames=id==='applications'?42:38, count=await page.locator('section').count()
const draft=process.argv.includes('--check')
const out='site/assets/'+id
const ff=draft?null:spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate','24','-i','-','-vcodec','libx264','-pix_fmt','yuv420p','-preset','fast','-crf','18','-movflags','+faststart',out+'.mp4'],{windowsHide:true,stdio:['pipe','ignore','inherit']})
for(let i=draft?21:0;i<count*frames;i+=draft?frames:1){
await page.evaluate(t=>paint(t),i/frames)
let buffer=await page.screenshot({type:'jpeg',quality:95})
if(i===21)await sharp(buffer).webp({quality:92}).toFile(out+'.webp')
if(draft){fs.writeFileSync('../'+id+'-'+Math.floor(i/frames)+'.jpg',buffer);continue}
if(!ff.stdin.write(buffer))await once(ff.stdin,'drain')
}
if(ff){ff.stdin.end();if((await once(ff,'exit'))[0])throw Error('encoding failed')}
console.log('Done',id)
}
await browser.close()
})().catch(e=>{console.error(e);process.exit(1)})
