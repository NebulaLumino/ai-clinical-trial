import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) { _clientPromise = (async () => { const { default: OpenAI } = await import('openai'); return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' }); })(); }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { disease_indication, target_population, phase } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: `You are a clinical trial design expert with deep knowledge of ICH-GCP guidelines, FDA/EMA regulations, and biostatistics. Design a clinical trial protocol for the following.

Disease / Indication: ${disease_indication}
Target Patient Population: ${target_population}
Trial Phase: ${phase}

Provide:
1. Trial design rationale (randomized controlled, open-label, crossover, etc.)
2. Primary endpoint and key secondary endpoints with measurement methods
3. Inclusion and exclusion criteria (10-15 each, specific and clinically meaningful)
4. Sample size justification with power calculation (alpha=0.05, power=80%)
5. Randomization and blinding strategy
6. Statistical analysis plan (intent-to-treat, per-protocol, interim analyses)
7. Safety monitoring plan and stopping rules
8. Visit schedule and study duration
9. Regulatory considerations (IND/CTA requirements, informed consent)
10. Key risks and risk mitigation strategies

Follow ICH E3/E8/E9/R2 guidelines as appropriate for the trial phase.` }] });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) { return NextResponse.json({ error: err.message }, { status: 500 }); }
}