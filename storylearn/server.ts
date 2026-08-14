import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy Gemini client helper
let aiClient: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// API: Generate Interactive Story
app.post('/api/generate-story', async (req, res) => {
  try {
    const { topic, difficulty = 'Intermediate', duration = '3 min', style = 'Real Life', language = 'English (US)' } = req.body;

    if (!topic || typeof topic !== 'string' || !topic.trim()) {
      return res.status(400).json({ error: 'Topic is required' });
    }

    const ai = getGeminiClient();

    const systemPrompt = `You are StoryLearn's master pedagogical storyteller.
Your task is to take any technical, scientific, or complex real-world topic and transform it into a vivid, captivating multi-scene learning story.

Key rules:
1. Ground complex abstract concepts in intuitive, memorable real-world metaphors (e.g. coffee shop queues for CPU scheduling, spinning coins for quantum superposition, assembly lines for neural networks).
2. For each scene, clearly provide:
   - sceneNumber (integer from 1 up to 4)
   - title (catchy scene title)
   - storyText (the relatable narrative paragraph describing what characters/objects are doing)
   - connectionTitle (e.g. "Computer Connection", "Physics Connection", "Economic Link", "Biology Connection")
   - conceptTitle (the exact technical term, e.g. "READY STATE", "SUPERPOSITION", "COMPOUND INTEREST")
   - conceptExplanation (clear, accessible explanation linking the story directly to the technical mechanism)
   - conceptMapping:
       - realWorldIcon (suggested lucide icon name like coffee, car, box, flame, receipt, package, soup, zap, scale)
       - realWorldLabel (the metaphoric element, e.g. "Café Queue")
       - arrowLabel (relationship verb, e.g. "Scheduled to", "Represents", "Drives")
       - techIcon (suggested lucide icon name like cpu, computer, atom, database, hard-drive, network)
       - techLabel (the technical counterpart, e.g. "Ready Queue in RAM")
   - keyTakeaway (a 1-sentence punchy memory hook)
   - durationTimestamp (e.g. "01:20 / 04:30")
3. Include 2 multiple-choice quiz questions to check comprehension.
4. Output language: ${language}.
5. Narrative style: ${style}.
6. Target level: ${difficulty}. Duration budget: ${duration}.`;

    const userPrompt = `Create a StoryLearn learning story for the topic: "${topic.trim()}".
Target difficulty: ${difficulty}
Narrative style: ${style}
Duration: ${duration}
Language: ${language}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: 'Catchy and memorable title for the story' },
            category: { type: Type.STRING, description: 'Broad category like Computer Science, Science, AI & Tech, Economics, Life Skills, Physics, Medicine, History' },
            summaryQuote: { type: Type.STRING, description: 'A 1-sentence poetic or punchy summary quote' },
            description: { type: Type.STRING, description: '2 sentence teaser about the narrative adventure' },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sceneNumber: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  storyText: { type: Type.STRING },
                  connectionTitle: { type: Type.STRING },
                  conceptTitle: { type: Type.STRING },
                  conceptExplanation: { type: Type.STRING },
                  conceptMapping: {
                    type: Type.OBJECT,
                    properties: {
                      realWorldIcon: { type: Type.STRING },
                      realWorldLabel: { type: Type.STRING },
                      arrowLabel: { type: Type.STRING },
                      techIcon: { type: Type.STRING },
                      techLabel: { type: Type.STRING }
                    },
                    required: ['realWorldLabel', 'techLabel']
                  },
                  keyTakeaway: { type: Type.STRING },
                  durationTimestamp: { type: Type.STRING }
                },
                required: ['sceneNumber', 'title', 'storyText', 'connectionTitle', 'conceptTitle', 'conceptExplanation', 'conceptMapping', 'keyTakeaway']
              }
            },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  correctAnswer: { type: Type.INTEGER, description: '0-based index of correct option' },
                  explanation: { type: Type.STRING }
                },
                required: ['question', 'options', 'correctAnswer', 'explanation']
              }
            }
          },
          required: ['title', 'category', 'description', 'scenes']
        }
      }
    });

    const storyData = JSON.parse(response.text || '{}');

    // Generate fallback cover image based on category if needed
    const defaultCovers: Record<string, string> = {
      'Computer Science': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwKMXoCojAkhv0B9qwD6S_6VShQTG_77PnvJyomTLaCJ09y57dZkOvhjUi5aVeMN10GawFKSLbO0GjhdM-5H2Ll6UJ2SbJDLsE9OxJ20g6FFtWWuDpmRVhOFHMxNMijthAYvlrQNfFAOL7jbnGviiRKDLvQJoRquG1XQbupfP349InwBnmw_wLTig0KMzS2XjeeXj4QC1_mU8H3kw5pDlEpIJV2QC0uUhPTtUYap_1z_lui6SWBHP9ug',
      'Science': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAA99M350iEsNOZrywj7M0gOUy91ardXVHwJV04G6TXDxbE2h1TRHy3HYqfdoXUTg6r6rnVesonqG7pYUBQGOaNs1LRrjN0EqsPxhKbzUYwAEwCQjjQWr4xv4xqE34NHljHKdm533MkL1pEVOPZJzXkjlByYfg9Sw7EQD0NYm2OAqUniJ-QnL1RFCdJxDgfqSmZk-SBo9NpwLoiL2NRpv4HnhSAxfe7WDvIPop6Z8mdjaNU2Id5ewKs4w',
      'Economics': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyhS5AP5ltLbaXIdAt-1j12QAhvxWgJKAZuNfdU4mpEbHu1Ngg9ehvOdi5EtTWgc02TWkaBGk8YfUpLxhYspuNzsBUcfw_ls9fx2wcEd7POVHY6wRO8uWW-J4pFaZnZ_V5eNJUdAaEFcnWrufrlMRa-7dhr8u6ymDGywBV2HYrVZvPqWY26J9yyLRzF_G_-NjbSNfs6A4uNdYxND4Jcsin85MVbr4mbRs3DmIDZOD4Qz3-r9jO1CGzfA',
      'AI & Tech': 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80',
      'Physics': 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
      'Life Skills': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyhS5AP5ltLbaXIdAt-1j12QAhvxWgJKAZuNfdU4mpEbHu1Ngg9ehvOdi5EtTWgc02TWkaBGk8YfUpLxhYspuNzsBUcfw_ls9fx2wcEd7POVHY6wRO8uWW-J4pFaZnZ_V5eNJUdAaEFcnWrufrlMRa-7dhr8u6ymDGywBV2HYrVZvPqWY26J9yyLRzF_G_-NjbSNfs6A4uNdYxND4Jcsin85MVbr4mbRs3DmIDZOD4Qz3-r9jO1CGzfA'
    };

    const categoryKey = storyData.category || 'Computer Science';
    const coverImage = defaultCovers[categoryKey] || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCU9xIhgMnCfqHSSsRMLDpL__ZHbI29WqkX4Ly3ER7tkEvUZKfCvG9EhfhDQ-ZYRSuNqWppSq7Qe14a-nWbeBJGo65tKpNWw5hGeuiKpgsEdkakHHKzIZ5BsScYTJcZfCuwfwIyWQ5W5r9j_UuClvw3tSKjjbBsBNbLCv8BS4P919hpuxTfRVzPwf_W196nkBzByfhimqfGuQfzsRYahCKhcF4l1oMDgHFfmV-0Ysi5deolwNqWxczJ9A';

    const durationNum = parseInt(duration, 10) || 5;

    const fullStory = {
      id: `custom-${Date.now()}`,
      title: storyData.title || topic,
      topic: topic,
      category: storyData.category || 'General Learning',
      difficulty,
      durationMinutes: durationNum,
      style,
      language,
      coverImage,
      description: storyData.description || `An immersive learning story about ${topic}`,
      summaryQuote: storyData.summaryQuote || 'Learning through relatable stories turns complex ideas into second nature.',
      progressPercent: 0,
      currentChapter: 1,
      totalChapters: storyData.scenes?.length || 3,
      isCustom: true,
      scenes: (storyData.scenes || []).map((sc: any, idx: number) => ({
        id: `sc-${idx + 1}`,
        sceneNumber: sc.sceneNumber || idx + 1,
        title: sc.title || `Scene ${idx + 1}`,
        storyText: sc.storyText || '',
        connectionTitle: sc.connectionTitle || 'Key Connection',
        conceptTitle: sc.conceptTitle || 'CORE CONCEPT',
        conceptExplanation: sc.conceptExplanation || '',
        conceptMapping: {
          realWorldIcon: sc.conceptMapping?.realWorldIcon || 'coffee',
          realWorldLabel: sc.conceptMapping?.realWorldLabel || 'Real World Metaphor',
          arrowLabel: sc.conceptMapping?.arrowLabel || 'Maps to',
          techIcon: sc.conceptMapping?.techIcon || 'cpu',
          techLabel: sc.conceptMapping?.techLabel || 'Technical Mechanism'
        },
        mediaUrl: idx === 0 ? coverImage : 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx2fmLthlmhCOKVDgd7lhGpI6zfoQnEpI3KplURKpSv3R29M4CWx0By7WWxv7k9uquC5Ohiz0G5AMzJfTd5soFmoMT8YZH-1TS1RLs5K3SllDN64q6acra774uOVdYMEqv-p1tNRoHMJFb8ZFaByTBD9UXrjM9ajthe8kvQpPyRxm14o0_132W0dmYK3ZhRY8a5UZqdhgxEKJp5tYjxOI-EnFPhKKoWad2XRySN_lBCmE-K6NEinNsIQ',
        mediaAlt: `Illustration for ${sc.title}`,
        mediaType: 'image',
        durationTimestamp: sc.durationTimestamp || `0${idx + 1}:15 / 0${storyData.scenes.length || 3}:00`,
        keyTakeaway: sc.keyTakeaway || 'Mastering this analogy clarifies the underlying system.'
      })),
      quiz: (storyData.quiz || []).map((q: any, idx: number) => ({
        id: `q-${idx + 1}`,
        question: q.question,
        options: q.options || [],
        correctAnswer: q.correctAnswer ?? 0,
        explanation: q.explanation || ''
      }))
    };

    return res.json({ story: fullStory });
  } catch (error: any) {
    console.error('Error generating story:', error);
    return res.status(500).json({ error: error.message || 'Failed to generate story with Gemini AI' });
  }
});

// API: Ask AI Follow-up on a Scene Concept
app.post('/api/ask-concept', async (req, res) => {
  try {
    const { question, sceneTitle, conceptTitle, conceptExplanation } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: `The learner is exploring the concept "${conceptTitle}" in scene "${sceneTitle}".
Concept Context: "${conceptExplanation}".
Learner asks: "${question}".

Provide a concise, ultra-clear answer (maximum 3 short paragraphs) using another intuitive real-world analogy and encouraging tone.`,
      config: {
        systemInstruction: 'You are the friendly StoryLearn AI tutor. Keep explanations crystal-clear, warm, and analogy-driven.'
      }
    });

    return res.json({ answer: response.text });
  } catch (error: any) {
    console.error('Error asking concept:', error);
    return res.status(500).json({ error: error.message || 'Failed to answer concept inquiry' });
  }
});

// Vite / Static setup
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StoryLearn server running on http://0.0.0.0:${PORT}`);
  });
}

start();
