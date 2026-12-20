import {z} from 'zod';
import {tools} from '../mcp/tools.mjs';
const methods=tools();
export default async function handler(req,res){
 res.setHeader('Content-Type','application/json; charset=utf-8');
 if(req.method!=='GET'){res.writeHead(405).end('{}');return}
 const {op,...args}=Object.fromEntries(new URL(req.url,'http://localhost').searchParams);
 if(!Object.hasOwn(methods,op)){res.writeHead(400).end('{"error":"Unknown operation"}');return}
 const [,schema,run]=methods[op];
 if(args.limit)args.limit=Number(args.limit);
 const parsed=z.object(schema).strict().safeParse(args);
 if(!parsed.success){res.writeHead(400).end('{"error":"Check request parameters"}');return}
 try{res.end(JSON.stringify(await run(parsed.data)))}catch{res.writeHead(404).end('{"error":"Component not found"}')}
}
