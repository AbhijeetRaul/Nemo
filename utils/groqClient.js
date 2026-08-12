const { Groq } = require('groq-sdk');

const generateAIResponse = async (messages) => {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
  });

  try {
    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',  // Latest model
      messages,
      max_tokens: 1024,
      temperature: 0.7
    });

    return response.choices[0].message.content;
  } catch (err) {
    console.error('Groq API error:', err.message);
    throw new Error('Failed to generate response');
  }
};

module.exports = { generateAIResponse };