// Optional LLM Bridge for Deep Neural Synthesis (Gemini / Custom Endpoint)

export async function rewriteWithGemini({ apiKey, model = "gemini-2.5-flash", text, tone, logicDensity }) {
  if (!apiKey) {
    throw new Error("No API key provided. Using built-in NLP engine.");
  }

  const prompt = `You are an expert academic editor and writing stylist. Your task is to rewrite the following AI-generated text into an authentic, natural, human-authored style while adhering strictly to these 6 architectural requirements:
1. Preserve the original grammar structure and core arguments as much as possible without unnecessary padding.
2. Add logical flow and reasoning between sentences (use deliberate connectors like 'therefore', 'as a result', 'in contrast', 'furthermore').
3. Replace vague or repetitive AI-style clichés (e.g., 'delve into', 'testament to', 'in today's world', 'plays a crucial role') with specific, context-driven human phrasing.
4. Introduce natural variations in sentence length and style (burstiness) to mimic real human writing rhythm.
5. Reduce plagiarism and AI detection likelihood by substituting accurate contextual synonyms, reordering clauses naturally, and adding authentic author perspective markers (e.g., 'Our findings indicate...', 'In practical terms...', 'This suggests that...').
6. Ensure technical terms and scientific facts remain 100% accurate. Tone selected: ${tone.toUpperCase()}.

Input Text:
"""
${text}
"""

Output only the revised humanized text without introductory or concluding conversational commentary.`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
      }
    })
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || `API request failed with status ${response.status}`);
  }

  const data = await response.json();
  const output = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!output) throw new Error("Empty response from Gemini API");
  return output.trim();
}
