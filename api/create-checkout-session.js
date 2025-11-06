// api/create-checkout-session.js
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const PRICE_ID = process.env.PRICE_ID;
    const SITE_URL = process.env.SITE_URL || '';
    if (!PRICE_ID) return res.status(500).json({ error: 'Missing PRICE_ID' });

    const base = SITE_URL || '';
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: PRICE_ID, quantity: 1 }],
      success_url: `${base}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/`,
      allow_promotion_codes: false
    });
    return res.status(200).json({ url: session.url });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Stripe error' });
  }
}
