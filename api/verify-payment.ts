import type { VercelRequest, VercelResponse } from '@vercel/node';
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  const secret=process.env.PAYSTACK_SECRET_KEY; if(!secret)return res.status(503).json({error:'Payments are not configured yet.'});
  const reference=String(req.body?.reference||''); if(!/^[A-Za-z0-9_-]{8,100}$/.test(reference))return res.status(400).json({error:'Invalid payment reference.'});
  try {const r=await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,{headers:{Authorization:`Bearer ${secret}`}});const data=await r.json();if(!r.ok||!data.status)return res.status(502).json({error:'Unable to verify payment.'});const verified=data.data?.status==='success'&&data.data?.currency==='NGN';return res.status(200).json({status:verified?'success':'failed'});} catch{return res.status(502).json({error:'Payment service is temporarily unavailable.'});}
}
