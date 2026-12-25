import {json,isAdmin,entriesAll,configured} from './_shared.js';
export default async function handler(req,res){
 if(!isAdmin(req))return json(res,401,{ok:false,error:'Admin login required.'});
 if(!configured())return json(res,503,{ok:false,error:'Entries storage is not connected yet.'});
 try{const entries=await entriesAll();entries.sort((a,b)=>String(b.at).localeCompare(String(a.at)));
  return json(res,200,{ok:true,entries,updatedAt:new Date().toISOString()});
 }catch(err){console.error(err);return json(res,500,{ok:false,error:'Could not load entries.'});}
}
