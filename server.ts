import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { generateAuditReport, cleanDomainName } from './src/utils/mockDataGenerator.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily if key is present
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'SEOScope AI Intelligence Engine',
    version: '1.0.0',
    hasGeminiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY'
  });
});

// Primary Audit Endpoint
app.post('/api/audit', async (req, res) => {
  try {
    const { url, competitorUrls = [] } = req.body;
    if (!url || typeof url !== 'string') {
      res.status(400).json({ error: 'URL parameter is required.' });
      return;
    }

    const { domain, fullUrl } = cleanDomainName(url);
    const baseReport = generateAuditReport(fullUrl, competitorUrls);

    const ai = getGeminiClient();
    if (ai) {
      try {
        const prompt = `You are a senior SEO audit director analyzing the domain "${domain}" (${fullUrl}).
Current SEO scores: Overall=${baseReport.scores.overall}/100, Technical=${baseReport.scores.technical}/100, Performance=${baseReport.scores.performance}/100, Content=${baseReport.scores.content}/100, Mobile=${baseReport.scores.mobile}/100.

Provide a tailored 2-sentence executive summary highlighting specific strengths and key growth opportunities for ${domain}, and 3 tailored strategic SEO recommendations for this specific niche/domain. Format output as JSON:
{
  "executiveSummary": "...",
  "strategicRecommendations": [
    { "title": "...", "problem": "...", "fix": "..." }
  ]
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json'
          }
        });

        if (response.text) {
          const parsed = JSON.parse(response.text);
          if (parsed.executiveSummary) {
            baseReport.executiveSummary = parsed.executiveSummary;
          }
          if (Array.isArray(parsed.strategicRecommendations) && parsed.strategicRecommendations.length > 0) {
            parsed.strategicRecommendations.forEach((item: any, idx: number) => {
              if (baseReport.recommendations[idx]) {
                baseReport.recommendations[idx].title = item.title || baseReport.recommendations[idx].title;
                baseReport.recommendations[idx].problem = item.problem || baseReport.recommendations[idx].problem;
                baseReport.recommendations[idx].howToFix = item.fix || baseReport.recommendations[idx].howToFix;
              }
            });
          }
        }
      } catch (err) {
        console.warn('Gemini API synthesis fallback to structural engine:', err);
      }
    }

    res.json({ success: true, report: baseReport });
  } catch (error: any) {
    console.error('Audit handler error:', error);
    res.status(500).json({ error: error.message || 'Failed to complete audit' });
  }
});

// AI Fix Solution Generator Endpoint
app.post('/api/gemini/explain-issue', async (req, res) => {
  try {
    const { domain, issueTitle, problem, framework = 'React/Next.js' } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Intelligent fallback
      res.json({
        success: true,
        fixCode: `<!-- Fix for ${issueTitle} in ${framework} -->\n<!-- Add this inside your HTML <head> or component layout -->\n<meta name="description" content="Discover ${domain} - High performance platform for growth and optimization." />`,
        explanation: `To fix "${issueTitle}" on ${domain}, update your ${framework} metadata tags. Ensure image dimensions, canonical tags, and structured schema are validated.`
      });
      return;
    }

    const prompt = `You are a principal frontend engineer and technical SEO specialist.
Generate an exact code fix snippet and concise 3-bullet step-by-step fix guide for the issue: "${issueTitle}" on domain "${domain}".
Target framework / stack: ${framework}.
Issue details: ${problem}.

Return JSON:
{
  "fixCode": "...",
  "explanation": "..."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    if (response.text) {
      const parsed = JSON.parse(response.text);
      res.json({
        success: true,
        fixCode: parsed.fixCode || '// Code fix generated',
        explanation: parsed.explanation || 'Apply the code snippet directly to your template or document head.'
      });
    } else {
      res.json({ success: false, error: 'Empty response from AI model' });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to generate AI fix solution' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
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
    console.log(`🚀 SEOScope Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
