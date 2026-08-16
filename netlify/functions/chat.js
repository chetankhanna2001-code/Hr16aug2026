const fetch = globalThis.fetch || require('node-fetch');
let AzureOpenAI = null;
try {
  AzureOpenAI = require('@azure/openai').AzureOpenAI;
} catch (e) {
  console.warn('Optional @azure/openai not installed in function environment; running in demo fallback mode.');
}

exports.handler = async function (event, context) {
  try {
    if (!event.body) return { statusCode: 400, body: JSON.stringify({ error: 'Missing body' }) };
    const { message, history } = JSON.parse(event.body);

    const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
    const apiKey = process.env.AZURE_OPENAI_API_KEY;
    const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

    if (!endpoint || !apiKey || !deployment) {
      return {
        statusCode: 200,
        body: JSON.stringify({ reply: "I'm in demo mode. I can help with leave, payroll, benefits, and policies. For detailed or sensitive info, please contact HR." }),
      };
    }

    if (!AzureOpenAI) {
      return {
        statusCode: 200,
        body: JSON.stringify({ reply: "I'm in demo mode. I can help with leave, payroll, benefits, and policies. For detailed or sensitive info, please contact HR." }),
      };
    }

    const client = new AzureOpenAI({ endpoint, apiKey });

    const system = { role: 'system', content: "You are an HR assistant. Scope: leave, payroll, benefits, policies. Politely redirect off-topic questions back to HR." };
    const intro = { role: 'assistant', content: "Hi, I'm your HR assistant. Ask me about leave, payroll, or policies." };

    const messages = [system, intro];
    if (Array.isArray(history)) messages.push(...history.map((h) => ({ role: h.role, content: h.content })));
    messages.push({ role: 'user', content: message });

    const resp = await client.chat.completions.create({
      deploymentId: deployment,
      messages,
      maxTokens: 500,
    });

    const text = resp.choices && resp.choices[0] && resp.choices[0].message && resp.choices[0].message.content
      ? resp.choices[0].message.content
      : 'Sorry, I could not generate a reply.';

    return {
      statusCode: 200,
      body: JSON.stringify({ reply: text }),
    };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ reply: 'Server error' }) };
  }
};
