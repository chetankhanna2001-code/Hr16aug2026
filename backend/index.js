require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
let AzureOpenAI = null;
try {
  AzureOpenAI = require('@azure/openai').AzureOpenAI;
} catch (e) {
  console.warn('Optional @azure/openai package not installed; running in demo fallback mode.');
}

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4000;

async function callAzureChat(messages) {
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
  const apiKey = process.env.AZURE_OPENAI_API_KEY;
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;

  if (!endpoint || !apiKey || !deployment) {
    return { reply: "I'm in demo mode. I can help with leave, payroll, benefits, and policies. For detailed or sensitive info, please contact HR." };
  }

  if (!AzureOpenAI) {
    return { reply: "I'm in demo mode. I can help with leave, payroll, benefits, and policies. For detailed or sensitive info, please contact HR." };
  }

  const client = new AzureOpenAI({ endpoint, apiKey });

  const response = await client.chat.completions.create({
    deploymentId: deployment,
    messages,
    maxTokens: 500
  });

  const text = response.choices && response.choices[0] && response.choices[0].message && response.choices[0].message.content
    ? response.choices[0].message.content
    : 'Sorry, I could not generate a reply.';

  return { reply: text };
}

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    const system = { role: 'system', content: "You are an HR assistant. Scope: leave, payroll, benefits, policies. Politely redirect off-topic questions back to HR." };
    const intro = { role: 'assistant', content: "Hi, I'm your HR assistant. Ask me about leave, payroll, or policies." };

    const messages = [system, intro];

    if (Array.isArray(history)) {
      messages.push(...history.map(h => ({ role: h.role, content: h.content })));
    }

    messages.push({ role: 'user', content: message });

    const result = await callAzureChat(messages);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
