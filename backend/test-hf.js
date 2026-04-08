const { default: OpenAI } = require('openai');
const fs = require('fs');

async function testHF() {
  const token = process.env.HUGGINGFACE_TOKEN || 'YOUR_HF_TOKEN_HERE';
  const openai = new OpenAI({
    apiKey: token,
    baseURL: 'https://router.huggingface.co/hf-inference/v1/'
  });

  try {
     const completion = await openai.chat.completions.create({
       model: "Qwen/Qwen2.5-72B-Instruct",
       messages: [{ role: "user", content: "Say 'Success'" }],
       max_tokens: 10,
     });
     fs.writeFileSync('hf-err.txt', 'SUCCESS: ' + completion.choices[0].message.content);
  } catch (err) {
     fs.writeFileSync('hf-err.txt', 'ERROR: ' + err.message);
  }
}
testHF();
