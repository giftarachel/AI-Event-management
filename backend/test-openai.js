require('dotenv').config();
const { default: OpenAI } = require('openai');

async function testGeneration() {
  console.log('Testing OpenAI generation with key...');
  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: "Say hello" }],
      temperature: 0.7,
    });
    console.log('✅ OpenAI SUCCESS:', completion.choices[0].message.content);
  } catch (err) {
    console.error('❌ OpenAI ERROR:', err.message, err.type, err.code);
  }
}
testGeneration();
