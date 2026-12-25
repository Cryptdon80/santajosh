import {json} from './_shared.js';
export default async function handler(req,res){
 if(req.method!=='POST')return json(res,405,{ok:false,error:'Method not allowed'});
 // Santa Josh closed entries early on 25 Dec 2026. Existing entries stay in Redis for admin winner picking.
 return json(res,410,{ok:false,error:'Entries are closed. Winners will be contacted by email and WhatsApp.'});
}
