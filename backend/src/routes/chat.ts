import { Router, Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

const router = Router();

// Initialize Google Gen AI
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '');

router.post('/', async (req: Request, res: Response) => {
  try {
    const { message, model = 'gemini-pro' } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!process.env.GOOGLE_AI_API_KEY) {
      return res.status(500).json({ error: 'Google AI API key is not configured' });
    }

    // Get the generative model
    const genModel = genAI.getGenerativeModel({ model });

    // Generate content
    const result = await genModel.generateContent(message);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      response: text,
      model: model
    });
  } catch (error: any) {
    console.error('Error generating content:', error);
    res.status(500).json({
      error: 'Failed to generate content',
      message: error.message
    });
  }
});

export { router as chatRouter };

