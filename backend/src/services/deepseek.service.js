const axios = require('axios');
require('dotenv').config({ path: '../../../.env.local' });

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1';

class DeepseekService {
  static async generateCode(prompt, language = 'javascript') {
    try {
      if (!DEEPSEEK_API_KEY) {
        throw new Error('DEEPSEEK_API_KEY not set');
      }

      const response = await axios.post(
        `${DEEPSEEK_API_URL}/chat/completions`,
        {
          model: 'deepseek-chat',
          messages: [
            {
              role: 'system',
              content: 'You are an expert web developer. Generate clean code.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        },
        {
          headers: {
            'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return {
        code: response.data.choices[0].message.content,
        language: language,
        status: 'success'
      };
    } catch (error) {
      console.error('Deepseek Error:', error.message);
      throw new Error(`Failed to generate code: ${error.message}`);
    }
  }

  static async generateComponent(componentType, description) {
    const prompt = `Generate a React component for ${componentType}: ${description}`;
    return this.generateCode(prompt, 'typescript');
  }

  static async generateStyling(description) {
    const prompt = `Generate CSS styling for: ${description}`;
    return this.generateCode(prompt, 'css');
  }
}

module.exports = DeepseekService;
