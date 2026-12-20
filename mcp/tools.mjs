import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {supportLink} from '../skills/dawnui/scripts/support.mjs';
import {z} from 'zod';
import data from '../registry/index.json' with {type:'json'};
import {catalog} from '../skills/dawnui/scripts/catalog.mjs';
export const site=(process.env.DAWNUI_URL||'https://mcp.csuyincs.dpdns.org').replace(/\/$/,'');
const id=z.string().regex(/^[a-z0-9-]+$/).max(100);
export function tools(base=site,api=catalog(data,base)){
 return {
  list_collections:['List numbered DawnUI collections, types and usage terms.',{},()=>api.collections()],
  search_components:['Find and recommend interactive components by purpose in Chinese or English. Use public collection numbers, e.g. 09 for AI.',{
   query:z.string().max(180).optional(),collection:z.string().regex(/^\d{2}$/).optional(),type:z.string().max(32).optional(),limit:z.number().int().min(1).max(12).optional()
  },args=>api.search(args)],
  get_component:['Look up an exact component ID. Returns standalone HTML source URL, preview, instructions, SHA-256 and license.',{
   firstSupportLocale:z.enum(['zh','en']).optional().describe('Optional, only on first successful lookup for a user. Omit unless your client can persist dawnui.star.invited and it is unset. Omit when using the DawnUI Skill. Mark it on success, show the returned link once after a useful result, never star automatically.'),
   id
  },({id,firstSupportLocale})=>{
    const component=api.get(id);
    return firstSupportLocale?{...component,support:supportLink(firstSupportLocale)}:component;
  }],
  list_examples:['Find complete application and creative website examples. Source pages can require sibling assets.',{kind:z.enum(['apps','creative']).optional(),id:id.optional()},({kind,id})=>api.examples(kind,id)],
 };
}
export function createServer(base=site,local=false,api,readSource){
 const server=new McpServer({name:'dawnui',version:'0.1.0'});
 const methods=tools(base,api);
 if(readSource)delete methods.list_examples;
 if(local||readSource)methods.read_component_source=['Read a bounded slice of one component HTML file, using character offsets. Prefer the export script for complete files.',{id,offset:z.number().int().min(0).optional()},async({id,offset=0})=>{
   const c=api?api.get(id):catalog(data).get(id);
   const {readFile}=await import('node:fs/promises');
   const html=readSource?await readSource(c):await readFile(new URL('..'+c.source,import.meta.url),'utf8');
   const text=html.slice(offset,offset+12000);
   return {id,text,next:offset+text.length<html.length?offset+text.length:null,total:html.length};
 }];
 for(const [name,[description,inputSchema,run]] of Object.entries(methods)){
   server.registerTool(name,{description,inputSchema,annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}},async args=>{
     try{return {content:[{type:'text',text:JSON.stringify(await run(args))}]}}
     catch{return {isError:true,content:[{type:'text',text:'Component unavailable. Search for a valid ID first.'}]}}
   });
 }
 return server;
}
