import {StreamableHTTPServerTransport} from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import {createServer,site} from '../mcp/tools.mjs';
export default async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');res.writeHead(405).end();return}
 if(req.headers.origin && ![site,'https://chatgpt.com'].includes(req.headers.origin)){res.writeHead(403).end();return}
 const server=createServer();
 const transport=new StreamableHTTPServerTransport({sessionIdGenerator:undefined,enableJsonResponse:true});
 res.on('close',()=>server.close().catch(()=>{}));
 try{
   await server.connect(transport);
   await transport.handleRequest(req,res,req.body);
 }catch{if(!res.headersSent)res.writeHead(400);res.end()}
}
