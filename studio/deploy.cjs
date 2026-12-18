// Build the hosted version with directory URLs. The ordinary build keeps file previews portable.
require("./build.cjs")
const fs=require("node:fs")
const paths=fs.readdirSync("site",{recursive:true}).filter(n=>n.endsWith('index.html'))
if(paths.length!==28+require("./roles.cjs").length)throw Error("Unexpected page count")
for(const file of paths){
 const path='site/'+file
 const html=fs.readFileSync(path,'utf8').replace(/href="((?:[.\w-]+\/)*)index\.html(?=["?#])/g,(_,dir)=>'href="'+(dir||'./'))
 if(!html.includes('rel="canonical"')||html.includes('Fanizm'))throw Error(file)
 fs.writeFileSync(path,html)
}
for(const theme of ["dark","light"]){
 const file='site/'+theme+'.html'
 fs.writeFileSync(file,fs.readFileSync(file,'utf8').replaceAll("index.html?theme=","/?theme="))
}
console.log("Built "+paths.length+" pages for www.alphacodeai.com")
