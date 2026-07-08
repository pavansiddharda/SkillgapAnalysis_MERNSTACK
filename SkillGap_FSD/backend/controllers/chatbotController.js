const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize the Google Generative AI with the API key from environment variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }

    // Use the gemini-pro model for text generation
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro-latest' });

    // You can optionally add system instructions if supported, or include context in the prompt
    const prompt = `You are an AI assistant for a Skill Gap Analysis application. Answer the following query concisely and helpfully:\n\nUser Query: ${message}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.status(200).json({ success: true, text });
  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ success: false, error: 'Failed to generate response from AI.' });
  }
};
