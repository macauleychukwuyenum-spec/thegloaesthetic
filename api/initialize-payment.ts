import type { VercelRequest, VercelResponse } from '@vercel/node';
const prices: Record<string, number> = { 'Teeth Whitening':25000,'Teeth Scaling':20000,'Tooth Gems':20000,'Fashion Braces':30000,'Classic Set':13000,'Hybrid Set':17500,'Volume Set':25000,'Mega Volume Set':30000,'Microblading':20000,'Microshading':30000,'Ombre Brows':40000,'Combo Brows':40000,'Brow Lamination and Tint':20000,'Pedicure':10000,'Manicure':5000,'Semi-permanent Tattoos':15000,'Piercing':5000 };
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  const secret=process.env.PAYSTACK_SECRET_KEY; if(!secret) return res.status(503).json({error:'Payments are not configured yet.'});
  const {email,service,amount,customer}=req.body||{}; const expected=prices[service]*100;
  if(!email||!/^\S+@\S+\.\S+$/.test(email)||!expected||Number(amount)!==expected) return res.status(400).json({error:'Please check the selected service and email.'});
  try { const r=await fetch('https://api.paystack.co/transaction/initialize',{method:'POST',headers:{Authorization:`Bearer ${secret}`,'Content-Type':'application/json'},body:JSON.stringify({email,amount:expected,currency:'NGN',metadata:{service,customer:{name:String(customer?.name||'').slice(0,100),phone:String(customer?.phone||'').slice(0,30),date:String(customer?.date||'').slice(0,20),time:String(customer?.time||'').slice(0,20),message:String(customer?.message||'').slice(0,500)}}})}); const data=await r.json(); if(!r.ok||!data.status)return res.status(502).json({error:data.message||'Unable to initialize payment.'}); return res.status(200).json({authorization_url:data.data.authorization_url,reference:data.data.reference}); }
  catch { return res.status(502).json({error:'Payment service is temporarily unavailable.'}); }
}
