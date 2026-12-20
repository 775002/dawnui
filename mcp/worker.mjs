import {WebStandardStreamableHTTPServerTransport} from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import {createServer,site} from './tools.mjs';
import {catalog} from '../skills/dawnui/scripts/catalog.mjs';
import data from '../registry/index.json' with {type:'json'};
const api=catalog({...data,components:data.components.map(c=>({...c,preview:c.source}))},site);
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.pathname==='/' && request.method==='GET')return Response.json({name:'DawnUI',mcp:site+'/mcp',transport:'Streamable HTTP',components:data.components.length});
  if(url.pathname!=='/mcp')return new Response(null,{status:404});
  if(request.method!=='POST')return new Response(null,{status:405,headers:{allow:'POST'}});
  const origin=request.headers.get('Origin');
  if(origin && ![site,'https://chatgpt.com',url.origin].includes(origin))return new Response(null,{status:403});
  if(!request.headers.get('content-type')?.includes('application/json'))return new Response(null,{status:415});
  if(Number(request.headers.get('content-length'))>65536)return new Response(null,{status:413});
  const server=createServer(site,false,api,async c=>{
   const response=await env.ASSETS.fetch(c.source);
   if(!response.ok)throw Error('Missing asset');
   return response.text();
  });
  const transport=new WebStandardStreamableHTTPServerTransport({sessionIdGenerator:undefined,enableJsonResponse:true});
  try{
   await server.connect(transport);
   return await transport.handleRequest(request);
  }finally{await server.close()}
 }
};
