import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import data from '../registry/index.json' with {type:'json'};
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const queue=[...data.components], failures=[];
try{
 await Promise.all(Array.from({length:4},async()=>{
  const page=await browser.newPage({offline:true,viewport:{width:620,height:520}});
  let id;
  page.on('pageerror',e=>failures.push([id,e.message.slice(0,120)]));
  while(queue.length){
   const c=queue.shift();id=c.id;
   try{
    await page.goto(pathToFileURL(resolve('registry/components/'+id+'.html')).href,{timeout:10000});
    await page.waitForTimeout(220);
    if(!await page.evaluate(()=>[...document.body.children].some(n=>n.getBoundingClientRect().width && n.getBoundingClientRect().height)))failures.push([id,'empty']);
   }catch(e){failures.push([id,e.message.slice(0,100)])}
  }
 }))
}finally{await browser.close()}
console.log(data.components.length,'loaded, failures:',failures.length,JSON.stringify(failures.slice(0,20)));
if(failures.length)process.exitCode=1;
