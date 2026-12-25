import {json,body,isAdmin,entryGet,entryPut} from './_shared.js';
export default async function handler(req,res){
 if(req.method!=='POST')return json(res,405,{ok:false});
 if(!isAdmin(req))return json(res,401,{ok:false,error:'Admin login required.'});
 try{const e=await body(req);let id=String(e.id||'');
  if(!id&&e.path){const m=String(e.path).match(/(SJ-[A-Z0-9]{5})/);if(m)id=m[1];}
  if(!/^SJ-[A-Z0-9]{5}$/.test(id))return json(res,400,{ok:false,error:'Bad entry.'});
  const entry=await entryGet(id);if(!entry)return json(res,404,{ok:false,error:'Entry not found.'});
  entry.winner=!!e.winner;entry.winnerAt=entry.winner?new Date().toISOString():null;
  await entryPut(entry);
  return json(res,200,{ok:true,entry});
 }catch(err){console.error(err);return json(res,500,{ok:false,error:'Could not update winner.'});}
}
