
import {json,body,ADMIN_EMAIL,safeEqual,makeSession,isAdmin} from './_shared.js';
export default async function handler(req,res){
 if(req.method==='GET')return json(res,200,{ok:true,admin:isAdmin(req),email:ADMIN_EMAIL});
 if(req.method==='DELETE'){res.setHeader('Set-Cookie','sj_admin=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0');return json(res,200,{ok:true});}
 if(req.method!=='POST')return json(res,405,{ok:false});
 if(!process.env.ADMIN_PASSWORD)return json(res,503,{ok:false,error:'Admin password is not set on the server yet.'});
 try{const e=await body(req);await new Promise(r=>setTimeout(r,600));
  if(String(e.email||'').trim().toLowerCase()!==ADMIN_EMAIL||!safeEqual(e.password,process.env.ADMIN_PASSWORD))return json(res,401,{ok:false,error:'Wrong admin email or password.'});
  res.setHeader('Set-Cookie',`sj_admin=${encodeURIComponent(makeSession())}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=43200`);
  return json(res,200,{ok:true,email:ADMIN_EMAIL});
 }catch{return json(res,400,{ok:false,error:'Login failed.'});}
}
