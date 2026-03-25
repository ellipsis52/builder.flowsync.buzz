const axios = require('axios');
require('dotenv').config({ path: '../../../.env.local' });

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1';

class DeepseekService {
  static async chat(systemPrompt, userPrompt, maxTokens = 2000) {
    if (!DEEPSEEK_API_KEY) {
      throw new Error('DEEPSEEK_API_KEY not set');
    }
    try {
      const response = await axios.post(
        `${DEEPSEEK_API_URL}/chat/completions`,
        {
          model: 'deepseek-chat',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.7,
          max_tokens: maxTokens
        },
        {
          headers: {
            'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('Deepseek Error:', error.message);
      throw new Error(`Deepseek API error: ${error.message}`);
    }
  }

  // ── Existing APIs ────────────────────────────────────────────────────────────

  static async generateCode(prompt, language = 'javascript') {
    const content = await this.chat(
      'You are an expert web developer. Generate clean, well-structured code without extra explanation unless asked.',
      prompt
    );
    return { code: content, language, status: 'success' };
  }

  static async generateComponent(componentType, description) {
    const prompt = `Generate a React component for ${componentType}: ${description}`;
    return this.generateCode(prompt, 'typescript');
  }

  static async generateStyling(description) {
    const prompt = `Generate CSS styling for: ${description}`;
    return this.generateCode(prompt, 'css');
  }

  // ── Code Operations ──────────────────────────────────────────────────────────

  static async generateHtml(description, includeSemantics = true) {
    const semanticsNote = includeSemantics ? 'Use semantic HTML5 elements.' : '';
    const content = await this.chat(
      `You are an expert front-end developer. Generate clean, accessible HTML markup. ${semanticsNote}`,
      `Generate HTML for: ${description}`
    );
    return { html: content, status: 'success' };
  }

  static async generateJavascript(description, useES6 = true) {
    const esNote = useES6 ? 'Use modern ES6+ syntax.' : '';
    const content = await this.chat(
      `You are an expert JavaScript developer. ${esNote} Write clean, readable code with comments.`,
      `Generate JavaScript for: ${description}`
    );
    return { code: content, language: 'javascript', status: 'success' };
  }

  static async debugCode(code, language = 'javascript') {
    const content = await this.chat(
      'You are a senior software engineer specializing in debugging. Identify all bugs and provide corrected code with explanations.',
      `Debug the following ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``
    );
    return { result: content, language, status: 'success' };
  }

  static async optimizeCode(code, language = 'javascript') {
    const content = await this.chat(
      'You are a performance engineering expert. Optimise the code for speed, memory usage, and readability. Explain every change made.',
      `Optimise the following ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``
    );
    return { result: content, language, status: 'success' };
  }

  static async explainCode(code, language = 'javascript') {
    const content = await this.chat(
      'You are a patient and experienced software engineer. Explain code clearly so a junior developer can understand it.',
      `Explain the following ${language} code in plain English:\n\`\`\`${language}\n${code}\n\`\`\``
    );
    return { explanation: content, language, status: 'success' };
  }

  static async refactorCode(code, language = 'javascript') {
    const content = await this.chat(
      'You are a software architect. Refactor the code to improve structure, readability, and maintainability while preserving functionality.',
      `Refactor the following ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``
    );
    return { result: content, language, status: 'success' };
  }

  static async convertCode(code, sourceLanguage, targetLanguage) {
    const content = await this.chat(
      'You are an expert polyglot developer. Convert code between languages while preserving intent and following target-language idioms.',
      `Convert the following ${sourceLanguage} code to ${targetLanguage}:\n\`\`\`${sourceLanguage}\n${code}\n\`\`\``
    );
    return { result: content, sourceLanguage, targetLanguage, status: 'success' };
  }

  // ── Component Generation ─────────────────────────────────────────────────────

  static async generateNavbar(options = {}) {
    const { brand = '', links = [], style = 'modern' } = options;
    const content = await this.chat(
      'You are an expert React/Tailwind developer. Generate clean, accessible, responsive navigation components.',
      `Generate a ${style} React navbar component. Brand: "${brand}". Nav links: ${JSON.stringify(links)}.`
    );
    return { component: content, language: 'typescript', status: 'success' };
  }

  static async generateFooter(options = {}) {
    const { brand = '', columns = [], style = 'modern' } = options;
    const content = await this.chat(
      'You are an expert React/Tailwind developer. Generate clean, accessible, responsive footer components.',
      `Generate a ${style} React footer component. Brand: "${brand}". Footer columns: ${JSON.stringify(columns)}.`
    );
    return { component: content, language: 'typescript', status: 'success' };
  }

  static async generateHero(options = {}) {
    const { headline = '', subheadline = '', ctaText = 'Get Started', style = 'modern' } = options;
    const content = await this.chat(
      'You are an expert React/Tailwind developer. Generate visually compelling hero section components.',
      `Generate a ${style} React hero section. Headline: "${headline}". Subheadline: "${subheadline}". CTA: "${ctaText}".`
    );
    return { component: content, language: 'typescript', status: 'success' };
  }

  static async generateForm(options = {}) {
    const { formType = 'contact', fields = [], style = 'modern' } = options;
    const content = await this.chat(
      'You are an expert React developer. Generate accessible, validated form components with proper error handling.',
      `Generate a ${style} React ${formType} form with the following fields: ${JSON.stringify(fields)}.`
    );
    return { component: content, language: 'typescript', status: 'success' };
  }

  static async generateCard(options = {}) {
    const { cardType = 'product', description, style = 'modern' } = options;
    const content = await this.chat(
      'You are an expert React/Tailwind developer. Generate clean, reusable card components.',
      `Generate a ${style} React ${cardType} card component. Description: "${description}".`
    );
    return { component: content, language: 'typescript', status: 'success' };
  }

  // ── Design & Styling ─────────────────────────────────────────────────────────

  static async generateTheme(options = {}) {
    const { brandName = '', primaryColor = '', mood = 'professional' } = options;
    const content = await this.chat(
      'You are a professional UI/UX designer and CSS expert. Generate cohesive design systems with colour palettes, typography, and spacing scales.',
      `Generate a ${mood} design theme for "${brandName}". Primary colour hint: "${primaryColor}". Return CSS custom properties and Tailwind config.`
    );
    return { theme: content, status: 'success' };
  }

  static async generateResponsiveLayout(description) {
    const content = await this.chat(
      'You are an expert CSS Grid and Flexbox developer. Generate fully responsive layouts using modern CSS techniques.',
      `Generate a responsive CSS layout for: ${description}. Include mobile, tablet, and desktop breakpoints.`
    );
    return { layout: content, language: 'css', status: 'success' };
  }

  static async generateAnimations(description) {
    const content = await this.chat(
      'You are a CSS animation expert. Generate smooth, performant CSS animations and transitions.',
      `Generate CSS animations for: ${description}. Use @keyframes and/or CSS transitions.`
    );
    return { animations: content, language: 'css', status: 'success' };
  }

  static async suggestIcons(description) {
    const content = await this.chat(
      'You are a UI/UX design expert familiar with popular icon libraries (Heroicons, Lucide, Font Awesome, Material Icons). Suggest appropriate icons for each context.',
      `Suggest icons for the following UI context: ${description}. Include icon names from Heroicons, Lucide, and Font Awesome.`
    );
    return { suggestions: content, status: 'success' };
  }

  // ── Content & Copy ───────────────────────────────────────────────────────────

  static async generateContent(options = {}) {
    const { pageType = 'homepage', brand = '', audience = '', tone = 'professional' } = options;
    const content = await this.chat(
      'You are an expert copywriter and content strategist. Write engaging, conversion-focused website copy.',
      `Write ${tone} ${pageType} content for brand "${brand}" targeting "${audience}".`
    );
    return { content, status: 'success' };
  }

  static async generateSeoMetadata(options = {}) {
    const { pageTitle = '', description = '', keywords = [] } = options;
    const content = await this.chat(
      'You are an SEO expert. Generate optimised meta tags, structured data, and Open Graph tags.',
      `Generate complete SEO metadata for page titled "${pageTitle}". Description: "${description}". Keywords: ${JSON.stringify(keywords)}.`
    );
    return { metadata: content, status: 'success' };
  }

  static async generateBlogPost(options = {}) {
    const { topic = '', audience = '', tone = 'informative', wordCount = 800 } = options;
    const content = await this.chat(
      'You are a professional content writer and blogger. Write well-structured, engaging blog posts with proper headings, subheadings, and calls-to-action.',
      `Write a ${tone} blog post about "${topic}" for "${audience}". Target word count: ~${wordCount} words.`,
      3000
    );
    return { post: content, status: 'success' };
  }

  static async generateProductDescription(options = {}) {
    const { productName = '', features = [], audience = '', tone = 'persuasive' } = options;
    const content = await this.chat(
      'You are a professional e-commerce copywriter. Write compelling product descriptions that highlight benefits and drive conversions.',
      `Write a ${tone} product description for "${productName}". Features: ${JSON.stringify(features)}. Target audience: "${audience}".`
    );
    return { description: content, status: 'success' };
  }

  static async generateTagline(options = {}) {
    const { brand = '', industry = '', tone = 'professional', count = 5 } = options;
    const content = await this.chat(
      'You are a creative brand strategist and copywriter. Generate memorable, impactful taglines.',
      `Generate ${count} tagline options for brand "${brand}" in the "${industry}" industry. Tone: ${tone}.`
    );
    return { taglines: content, status: 'success' };
  }

  // ── Architecture & Structure ─────────────────────────────────────────────────

  static async generateDatabaseSchema(options = {}) {
    const { appDescription = '', entities = [], dbType = 'postgresql' } = options;
    const content = await this.chat(
      'You are a database architect. Generate well-normalised database schemas with proper relationships, indexes, and constraints.',
      `Generate a ${dbType} schema for: "${appDescription}". Core entities: ${JSON.stringify(entities)}.`
    );
    return { schema: content, dbType, status: 'success' };
  }

  static async generateRestApiSpec(options = {}) {
    const { appDescription = '', resources = [] } = options;
    const content = await this.chat(
      'You are a senior API architect. Generate RESTful API specifications following OpenAPI 3.0 best practices.',
      `Generate a REST API specification for: "${appDescription}". Resources: ${JSON.stringify(resources)}.`
    );
    return { spec: content, status: 'success' };
  }

  static async generateProjectStructure(options = {}) {
    const { projectType = 'fullstack', framework = 'react', features = [] } = options;
    const content = await this.chat(
      'You are a software architect. Generate clean, scalable project directory structures with brief explanations of each folder/file.',
      `Generate a ${projectType} project structure using ${framework}. Features: ${JSON.stringify(features)}.`
    );
    return { structure: content, status: 'success' };
  }

  static async generateReadme(options = {}) {
    const { projectName = '', description = '', techStack = [], setupSteps = [] } = options;
    const content = await this.chat(
      'You are a technical writer. Generate comprehensive, well-formatted README.md files that follow best practices.',
      `Generate a README.md for project "${projectName}". Description: "${description}". Tech stack: ${JSON.stringify(techStack)}. Setup steps: ${JSON.stringify(setupSteps)}.`
    );
    return { readme: content, status: 'success' };
  }

  // ── Analysis & Review ────────────────────────────────────────────────────────

  static async analyzePerformance(code, language = 'javascript') {
    const content = await this.chat(
      'You are a performance engineering expert. Identify performance bottlenecks, anti-patterns, and provide actionable optimisation recommendations.',
      `Analyse the following ${language} code for performance issues:\n\`\`\`${language}\n${code}\n\`\`\``
    );
    return { analysis: content, language, status: 'success' };
  }

  static async analyzeAccessibility(html) {
    const content = await this.chat(
      'You are a web accessibility expert (WCAG 2.1 AA). Identify accessibility issues and provide specific, actionable fixes.',
      `Analyse the following HTML for accessibility issues:\n\`\`\`html\n${html}\n\`\`\``
    );
    return { analysis: content, status: 'success' };
  }

  static async analyzeSecurity(code, language = 'javascript') {
    const content = await this.chat(
      'You are a web application security expert (OWASP Top 10). Identify security vulnerabilities and provide remediation guidance.',
      `Analyse the following ${language} code for security vulnerabilities:\n\`\`\`${language}\n${code}\n\`\`\``
    );
    return { analysis: content, language, status: 'success' };
  }
}

module.exports = DeepseekService;
