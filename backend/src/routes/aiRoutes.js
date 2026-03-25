const express = require('express');
const DeepseekService = require('../services/deepseek.service');
const router = express.Router();

// ── Existing APIs ─────────────────────────────────────────────────────────────

router.post('/generate-code', async (req, res) => {
  try {
    const { prompt, language = 'javascript' } = req.body;
    if (!prompt) return res.status(400).json({ error: 'Prompt required' });
    const result = await DeepseekService.generateCode(prompt, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/generate-component', async (req, res) => {
  try {
    const { componentType, description } = req.body;
    if (!componentType || !description) {
      return res.status(400).json({ error: 'Missing parameters' });
    }
    const result = await DeepseekService.generateComponent(componentType, description);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/generate-styling', async (req, res) => {
  try {
    const { description } = req.body;
    if (!description) return res.status(400).json({ error: 'Description required' });
    const result = await DeepseekService.generateStyling(description);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Code Operations ───────────────────────────────────────────────────────────

// 1. Generate HTML
router.post('/generate-html', async (req, res) => {
  try {
    const { description, includeSemantics = true } = req.body;
    if (!description) return res.status(400).json({ error: 'Description required' });
    const result = await DeepseekService.generateHtml(description, includeSemantics);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Generate JavaScript
router.post('/generate-javascript', async (req, res) => {
  try {
    const { description, useES6 = true } = req.body;
    if (!description) return res.status(400).json({ error: 'Description required' });
    const result = await DeepseekService.generateJavascript(description, useES6);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Debug code
router.post('/debug-code', async (req, res) => {
  try {
    const { code, language = 'javascript' } = req.body;
    if (!code) return res.status(400).json({ error: 'Code required' });
    const result = await DeepseekService.debugCode(code, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Optimize code
router.post('/optimize-code', async (req, res) => {
  try {
    const { code, language = 'javascript' } = req.body;
    if (!code) return res.status(400).json({ error: 'Code required' });
    const result = await DeepseekService.optimizeCode(code, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Explain code
router.post('/explain-code', async (req, res) => {
  try {
    const { code, language = 'javascript' } = req.body;
    if (!code) return res.status(400).json({ error: 'Code required' });
    const result = await DeepseekService.explainCode(code, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. Refactor code
router.post('/refactor-code', async (req, res) => {
  try {
    const { code, language = 'javascript' } = req.body;
    if (!code) return res.status(400).json({ error: 'Code required' });
    const result = await DeepseekService.refactorCode(code, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. Convert code between languages
router.post('/convert-code', async (req, res) => {
  try {
    const { code, sourceLanguage, targetLanguage } = req.body;
    if (!code || !sourceLanguage || !targetLanguage) {
      return res.status(400).json({ error: 'code, sourceLanguage, and targetLanguage are required' });
    }
    const result = await DeepseekService.convertCode(code, sourceLanguage, targetLanguage);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Component Generation ──────────────────────────────────────────────────────

// 8. Generate Navbar
router.post('/generate-navbar', async (req, res) => {
  try {
    const { brand, links = [], style = 'modern' } = req.body;
    const result = await DeepseekService.generateNavbar({ brand, links, style });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 9. Generate Footer
router.post('/generate-footer', async (req, res) => {
  try {
    const { brand, columns = [], style = 'modern' } = req.body;
    const result = await DeepseekService.generateFooter({ brand, columns, style });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 10. Generate Hero section
router.post('/generate-hero', async (req, res) => {
  try {
    const { headline, subheadline, ctaText = 'Get Started', style = 'modern' } = req.body;
    if (!headline) return res.status(400).json({ error: 'Headline required' });
    const result = await DeepseekService.generateHero({ headline, subheadline, ctaText, style });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 11. Generate Form
router.post('/generate-form', async (req, res) => {
  try {
    const { formType = 'contact', fields = [], style = 'modern' } = req.body;
    const result = await DeepseekService.generateForm({ formType, fields, style });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 12. Generate Card
router.post('/generate-card', async (req, res) => {
  try {
    const { cardType = 'product', description, style = 'modern' } = req.body;
    if (!description) return res.status(400).json({ error: 'Description required' });
    const result = await DeepseekService.generateCard({ cardType, description, style });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Design & Styling ──────────────────────────────────────────────────────────

// 13. Generate Theme
router.post('/generate-theme', async (req, res) => {
  try {
    const { brandName, primaryColor, mood = 'professional' } = req.body;
    const result = await DeepseekService.generateTheme({ brandName, primaryColor, mood });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 14. Generate Responsive Layout
router.post('/generate-responsive-layout', async (req, res) => {
  try {
    const { description } = req.body;
    if (!description) return res.status(400).json({ error: 'Description required' });
    const result = await DeepseekService.generateResponsiveLayout(description);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 15. Generate Animations
router.post('/generate-animations', async (req, res) => {
  try {
    const { description } = req.body;
    if (!description) return res.status(400).json({ error: 'Description required' });
    const result = await DeepseekService.generateAnimations(description);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 16. Suggest Icons
router.post('/suggest-icons', async (req, res) => {
  try {
    const { description } = req.body;
    if (!description) return res.status(400).json({ error: 'Description required' });
    const result = await DeepseekService.suggestIcons(description);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Content & Copy ────────────────────────────────────────────────────────────

// 17. Generate Content
router.post('/generate-content', async (req, res) => {
  try {
    const { pageType = 'homepage', brand, audience, tone = 'professional' } = req.body;
    const result = await DeepseekService.generateContent({ pageType, brand, audience, tone });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 18. Generate SEO Metadata
router.post('/generate-seo-metadata', async (req, res) => {
  try {
    const { pageTitle, description, keywords = [] } = req.body;
    if (!pageTitle) return res.status(400).json({ error: 'pageTitle required' });
    const result = await DeepseekService.generateSeoMetadata({ pageTitle, description, keywords });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 19. Generate Blog Post
router.post('/generate-blog-post', async (req, res) => {
  try {
    const { topic, audience, tone = 'informative', wordCount = 800 } = req.body;
    if (!topic) return res.status(400).json({ error: 'Topic required' });
    const result = await DeepseekService.generateBlogPost({ topic, audience, tone, wordCount });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 20. Generate Product Description
router.post('/generate-product-description', async (req, res) => {
  try {
    const { productName, features = [], audience, tone = 'persuasive' } = req.body;
    if (!productName) return res.status(400).json({ error: 'productName required' });
    const result = await DeepseekService.generateProductDescription({ productName, features, audience, tone });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 21. Generate Tagline
router.post('/generate-tagline', async (req, res) => {
  try {
    const { brand, industry, tone = 'professional', count = 5 } = req.body;
    if (!brand) return res.status(400).json({ error: 'Brand required' });
    const result = await DeepseekService.generateTagline({ brand, industry, tone, count });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Architecture & Structure ──────────────────────────────────────────────────

// 22. Generate Database Schema
router.post('/generate-database-schema', async (req, res) => {
  try {
    const { appDescription, entities = [], dbType = 'postgresql' } = req.body;
    if (!appDescription) return res.status(400).json({ error: 'appDescription required' });
    const result = await DeepseekService.generateDatabaseSchema({ appDescription, entities, dbType });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 23. Generate REST API Spec
router.post('/generate-rest-api-spec', async (req, res) => {
  try {
    const { appDescription, resources = [] } = req.body;
    if (!appDescription) return res.status(400).json({ error: 'appDescription required' });
    const result = await DeepseekService.generateRestApiSpec({ appDescription, resources });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 24. Generate Project Structure
router.post('/generate-project-structure', async (req, res) => {
  try {
    const { projectType = 'fullstack', framework = 'react', features = [] } = req.body;
    const result = await DeepseekService.generateProjectStructure({ projectType, framework, features });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 25. Generate README
router.post('/generate-readme', async (req, res) => {
  try {
    const { projectName, description, techStack = [], setupSteps = [] } = req.body;
    if (!projectName) return res.status(400).json({ error: 'projectName required' });
    const result = await DeepseekService.generateReadme({ projectName, description, techStack, setupSteps });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ── Analysis & Review ─────────────────────────────────────────────────────────

// 26. Analyze Performance
router.post('/analyze-performance', async (req, res) => {
  try {
    const { code, language = 'javascript' } = req.body;
    if (!code) return res.status(400).json({ error: 'Code required' });
    const result = await DeepseekService.analyzePerformance(code, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 27. Analyze Accessibility
router.post('/analyze-accessibility', async (req, res) => {
  try {
    const { html } = req.body;
    if (!html) return res.status(400).json({ error: 'HTML required' });
    const result = await DeepseekService.analyzeAccessibility(html);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 28. Analyze Security
router.post('/analyze-security', async (req, res) => {
  try {
    const { code, language = 'javascript' } = req.body;
    if (!code) return res.status(400).json({ error: 'Code required' });
    const result = await DeepseekService.analyzeSecurity(code, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
