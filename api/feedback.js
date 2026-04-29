/**
 * Vercel Serverless Function: /api/feedback
 * Stores feedback to Vercel KV (or falls back to a log)
 * Optional: connect a free Supabase/Neon database for persistence
 */
export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const body = await req.json();
    const feedback = {
      ...body,
      serverTimestamp: new Date().toISOString(),
      userAgent: req.headers.get('user-agent') || '',
    };

    // Option A: Log to console (visible in Vercel function logs)
    console.log('FEEDBACK_RECEIVED:', JSON.stringify(feedback));

    // Option B: Send to a Supabase table (uncomment if you set up Supabase)
    // const SUPABASE_URL = process.env.SUPABASE_URL;
    // const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY;
    // if (SUPABASE_URL && SUPABASE_KEY) {
    //   await fetch(`${SUPABASE_URL}/rest/v1/proposal_feedback`, {
    //     method: 'POST',
    //     headers: {
    //       'apikey': SUPABASE_KEY,
    //       'Authorization': `Bearer ${SUPABASE_KEY}`,
    //       'Content-Type': 'application/json',
    //       'Prefer': 'return=minimal',
    //     },
    //     body: JSON.stringify(feedback),
    //   });
    // }

    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
    });
  }
}
