const express = require('express');
const DeepseekService = require('../services/deepseek.service');
const router = express.Router();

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

module.exports = router;
