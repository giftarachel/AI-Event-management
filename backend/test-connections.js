require('dotenv').config();
const mongoose = require('mongoose');
const { default: OpenAI } = require('openai');
const fs = require('fs');

async function testAll() {
  let logOutput = "";
  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.models.list();
    logOutput += 'OpenAI: OK (' + completion.data.length + ' models)\n';
  } catch (err) {
    logOutput += 'OpenAI Error: ' + err.message + '\n';
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    logOutput += 'MongoDB: OK\n';
  } catch (err) {
    logOutput += 'MongoDB Error Name: ' + err.name + '\n';
    logOutput += 'MongoDB Error Msg: ' + err.message + '\n';
  }

  fs.writeFileSync('connection_log.txt', logOutput);
  process.exit(0);
}
testAll();
