const ASSETS=/*ASSETS*/{};
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export default {async fetch(req){
 const url=new URL(req.url);
 if(url.pathname==='/api/chat'){
  if(req.method!=='POST')return json({error:'Método no permitido'},405);
  if(req.headers.get('origin')!==url.origin)return json({error:'Solicitud no autorizada.'},403);
  const key=req.headers.get('X-Jarvis-Key')?.trim()||'';
  if(key.length<16||key.length>512||/\s/.test(key))return json({error:'Introduce una clave de Gemini válida.'},400);
  if(Number(req.headers.get('content-length')||0)>50000)return json({error:'Mensaje demasiado largo.'},413);
  let body;try{const raw=await req.text();if(raw.length>50000)return json({error:'Mensaje demasiado largo.'},413);body=JSON.parse(raw)}catch{return json({error:'Solicitud inválida.'},400)}
  if(!Array.isArray(body.messages)||!body.messages.length||body.messages.length>12)return json({error:'Conversación inválida.'},400);
  const contents=body.messages.map(m=>({role:m.role==='model'?'model':'user',parts:[{text:String(m.text||'').slice(0,6000)}]}));
  const prompt={systemInstruction:{parts:[{text:'Eres Jarvis, un asistente personal cercano y respetuoso. Respondes en español natural, conciso, con un tono amable y una voz/persona femenina sin afirmar que eres humana. No afirmes tener acceso a datos personales, otros dispositivos, herramientas ni información en tiempo real. Si preguntan por clima, cotizaciones o noticias actuales, explica que no tienes datos en tiempo real. No solicites credenciales. Si no conoces una respuesta, dilo. No inventes acciones realizadas.'}]},contents,generationConfig:{maxOutputTokens:512,temperature:0.6}};
  try{
   const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify(prompt),signal:AbortSignal.timeout(25000)});
   if(!r.ok){const msg=r.status===401||r.status===403||r.status===400?'Google rechazó la clave o el acceso al modelo. Revisa Google AI Studio; no actives facturación si no quieres pagar.':r.status===429?'Has alcanzado un límite de Gemini. Inténtalo más tarde.':r.status===404?'El modelo no está disponible en tu proyecto.':r.status===503?'Gemini está saturado. Inténtalo más tarde.':'No se pudo obtener respuesta de Gemini.';return json({error:msg},r.status)}
   const b=await r.json();const text=b.candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('').trim();return text?json({text}):json({error:'Gemini no devolvió una respuesta de texto.'},502)
  }catch{return json({error:'No se pudo acceder a Gemini. Comprueba la conexión e inténtalo más tarde.'},502)}
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return new Response('Método no permitido',{status:405});
 const path=url.pathname==='/'?'/index.html':url.pathname;const a=ASSETS[path];if(!a)return new Response('No encontrado',{status:404});
 const headers={'Content-Type':a.type,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; worker-src 'self'; base-uri 'self'; form-action 'self'; object-src 'none'"};
 return new Response(req.method==='HEAD'?null:Uint8Array.from(atob(a.data),c=>c.charCodeAt(0)),{headers});
}};
