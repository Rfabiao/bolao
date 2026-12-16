let token=null;
function getBolaoConfig(){
 const c=globalThis.BOLAO;
 if(!c || typeof c.url!=='string' || typeof c.key!=='string' || !c.key.trim() || c.key.includes('COLE_')) throw Error('Configuração inválida: objeto='+typeof c+', url='+typeof c?.url+', key='+typeof c?.key+', chave preenchida='+Boolean(c?.key?.trim?.())+', modelo='+Boolean(c?.key?.includes?.('COLE_'))); 
 return c;
}
async function request(path,body,auth=false){const cfg=getBolaoConfig();const headers={apikey:cfg.key,'Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;else if(cfg.key.startsWith('ey'))headers.Authorization='Bearer '+cfg.key;if(!auth)headers['Content-Profile']='bolao';const r=await fetch(cfg.url+path,{method:'POST',headers,body:JSON.stringify(body)});const raw=await r.text();let data=null;if(raw.trim()){try{data=JSON.parse(raw);}catch{throw Error(r.ok?'Resposta inválida do servidor.':`Falha HTTP ${r.status}: ${raw}`);}}if(!r.ok)throw Error(data?.message||data?.msg||data?.error_description||`Falha na comunicação (HTTP ${r.status})`);return data;}
const rpc=(name,body={})=>request('/rest/v1/rpc/'+name,body);
async function bolaoLogin(email,password){const d=await request('/auth/v1/token?grant_type=password',{email,password},true);if(!d?.access_token)throw Error('Autenticação sem token de acesso.');token=d.access_token;}

async function login(email,password){return bolaoLogin(email,password);}
