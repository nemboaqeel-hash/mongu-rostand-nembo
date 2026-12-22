/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini API client
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || '',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  // API Routes
  app.post('/api/gemini/generate-bio', async (req, res) => {
    try {
      const { name, role, skills, tone, experience } = req.body;
      const prompt = `Write a professional personal website bio (about me section) for ${name || 'a professional'}, who works as a ${role || 'Software Engineer'} with skills in ${skills || 'TypeScript, React, Node.js'}. Experience level: ${experience || '3+ years'}. Tone: ${tone || 'engaging and modern'}. Provide 3 options (Short, Professional, Creative). Format as JSON with keys short, professional, creative.`;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: 'You are an expert copywriter for developer and creative portfolios. Return ONLY valid JSON matching the requested structure.',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              short: { type: 'string' },
              professional: { type: 'string' },
              creative: { type: 'string' },
            },
            required: ['short', 'professional', 'creative'],
          },
        },
        store: false,
      });

      const text = interaction.output_text?.trim() || '{}';
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (error: any) {
      console.error('Error generating bio:', error);
      res.status(500).json({ error: error.message || 'Failed to generate bio' });
    }
  });

  app.post('/api/gemini/generate-project', async (req, res) => {
    try {
      const { title, techStack, keyword } = req.body;
      const prompt = `Generate a compelling project showcase item for a portfolio. Project Name: ${title || 'Awesome App'}, Tech Stack: ${techStack || 'React, Tailwind, Node'}, Keyword/Focus: ${keyword || 'AI & Productivity'}. Return JSON with fields: title, subtitle, description (1 paragraph), and bulletPoints (array of 3 achievement strings).`;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: 'You are an elite portfolio curator. Return ONLY valid JSON.',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              subtitle: { type: 'string' },
              description: { type: 'string' },
              bulletPoints: {
                type: 'array',
                items: { type: 'string' },
              },
            },
            required: ['title', 'subtitle', 'description', 'bulletPoints'],
          },
        },
        store: false,
      });

      const text = interaction.output_text?.trim() || '{}';
      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error('Error generating project:', error);
      res.status(500).json({ error: error.message || 'Failed to generate project' });
    }
  });

  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const { message, portfolioContext } = req.body;
      const prompt = `You are an AI assistant on ${portfolioContext?.name || 'this professional'}'s personal portfolio website. 
Profile info:
- Role: ${portfolioContext?.role || 'Professional'}
- Bio: ${portfolioContext?.bio || ''}
- Skills: ${portfolioContext?.skills?.join(', ') || ''}

Visitor message: "${message}"

Respond helpfully, politely, and professionally as their portfolio concierge. Keep it concise (under 3 sentences).`;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction: 'You are a helpful portfolio concierge assistant.',
        store: false,
      });

      res.json({ reply: interaction.output_text?.trim() || "Thanks for visiting! Feel free to reach out via the contact form." });
    } catch (error: any) {
      console.error('Error in portfolio chat:', error);
      res.status(500).json({ error: error.message || 'Chat failed' });
    }
  });

  // Vite middleware for dev / static serving for production
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
