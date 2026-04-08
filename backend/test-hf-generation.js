require('dotenv').config();
const { HfInference } = require('@huggingface/inference');

async function testModels() {
  const hf = new HfInference(process.env.OPENAI_API_KEY);
  
  const modelsToTest = [
    "meta-llama/Llama-3.2-3B-Instruct",
    "Qwen/Qwen2.5-72B-Instruct",
    "mistralai/Mixtral-8x7B-Instruct-v0.1",
    "microsoft/Phi-3-mini-4k-instruct"
  ];

  for (const model of modelsToTest) {
    try {
      console.log(`Testing ${model}...`);
      const completion = await hf.chatCompletion({
        model: model,
        messages: [{ role: "user", content: "Write a JSON object with a single key 'test' and value true." }],
        max_tokens: 100
      });
      console.log(`✅ ${model} SUCCESS:`, completion.choices[0].message.content);
      // We found a working one! Write it to a file so we know.
      const fs = require('fs');
      fs.writeFileSync('working-model.txt', model);
      process.exit(0);
    } catch (err) {
      console.log(`❌ ${model} ERROR:`, err.message);
    }
  }
  process.exit(1);
}

testModels();
