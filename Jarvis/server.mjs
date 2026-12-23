import http from 'node:http';
import worker from './dist/server/index.js';
const host='127.0.0.1',port=Number(process.env.PORT||8787);
const base='http://'+host+':'+port;
http.createServer(async(req,res)=>{
 try{
  let chunks=[],size=0;
  for await(const chunk of req){size+=chunk.length;if(size>60000){res.writeHead(413);res.end('Solicitud demasiado grande');return}chunks.push(chunk)}
  const headers=new Headers();for(const [k,v] of Object.entries(req.headers))if(v!=null)headers.set(k,Array.isArray(v)?v.join(', '):v);
  const init={method:req.method,headers};if(!['GET','HEAD'].includes(req.method))init.body=Buffer.concat(chunks);
  const request=new Request(new URL(req.url,base),init);
  const response=await worker.fetch(request);
  res.writeHead(response.status,Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
 }catch{res.writeHead(500);res.end('Error interno')}
}).listen(port,host,()=>console.log('Jarvis disponible en '+base));
