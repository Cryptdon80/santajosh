import {json,body,isAdmin,entryPut,configured,cleanEntry,validEntry} from './_shared.js';
export default async function handler(req,res){
 if(req.method!=='POST')return json(res,405,{ok:false});
 if(!isAdmin(req))return json(res,401,{ok:false,error:'Admin login required.'});
 if(!configured())return json(res,503,{ok:false,error:'Entries storage is not connected yet.'});
 try{const e=await body(req);const list=Array.isArray(e.entries)?e.entries.slice(0,200):[];
  let imported=0,skipped=0;const ids=[];
  for(const raw of list){const entry=cleanEntry(raw,true);if(!validEntry(entry)){skipped++;continue;}await entryPut(entry);imported++;ids.push(entry.id);}
  return json(res,200,{ok:true,imported,skipped,ids});
 }catch(err){console.error(err);return json(res,500,{ok:false,error:'Import failed.'});}
}
