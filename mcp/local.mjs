import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const port=Number(process.env.PORT||5199);
const root=fileURLToPath(new URL('../',import.meta.url));
const origin='http://127.0.0.1:'+port;
process.env.DAWNUI_URL=origin;
const {default:mcp}=await import('../api/mcp.mjs');
const {default:actions}=await import('../api/dawnui.mjs');
const server=createServer(async(req,res)=>{
 try{
   if(req.headers.host!=='127.0.0.1:'+port)return res.writeHead(403).end();
   const {pathname}=new URL(req.url,origin);
   if(pathname==='/api/mcp')return await mcp(req,res);
   if(pathname==='/api/dawnui')return await actions(req,res);
   if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end();
   if(!/^\/(registry\/(index\.json|components\/[a-z0-9-]+\.html)|LICENSE\.md|gpt\/openapi\.json)$/.test(pathname)){
     if(/^\/(components|apps|creative|web)\//.test(pathname))return res.writeHead(302,{Location:'http://127.0.0.1:5186'+req.url}).end();
     return res.writeHead(404).end();
   }
   const body=await readFile(resolve(root,'.'+pathname));
   const mime={'.html':'text/html','.json':'application/json','.md':'text/plain'}[extname(pathname)];
   res.setHeader('Content-Type',mime+'; charset=utf-8');
   res.end(body);
 }catch{res.writeHead(404).end()}
});
server.listen(port,'127.0.0.1',()=>console.log(origin+'/api/mcp'));
