'use client';

import { useState } from 'react';
import { marked } from 'marked';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
});

export default function Home() {
  const [markdownInput, setMarkdownInput] = useState('');
  const [htmlOutput, setHtmlOutput] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [translatedLanguage, setTranslatedLanguage] = useState<'pt' | 'en' | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);

  const convertToHtml = async () => {
    try {
      const html = await marked(markdownInput);
      setHtmlOutput(html);
    } catch (error) {
      setHtmlOutput('Error converting markdown to HTML');
    }
  };

  const translateText = async (targetLanguage: 'pt' | 'en') => {
    if (!htmlOutput.trim()) return;
    
    setIsTranslating(true);
    try {
      const prompt = targetLanguage === 'pt' 
        ? 'Translate the following HTML content to Portuguese (Portugal). Keep all HTML tags exactly as they are, only translate the text content between the tags:'
        : 'Translate the following HTML content to English. Keep all HTML tags exactly as they are, only translate the text content between the tags:';

      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a professional translator. Translate only the text content within HTML tags while preserving all HTML structure, attributes, and formatting exactly as they are. Do not modify any HTML tags, attributes, or code blocks.'
          },
          {
            role: 'user',
            content: `${prompt}\n\n${htmlOutput}`
          }
        ],
        max_tokens: 2000,
        temperature: 0.3
      });

      const translated = response.choices[0]?.message?.content || 'Translation failed';
      setTranslatedText(translated);
      setTranslatedLanguage(targetLanguage);
    } catch (error) {
      setTranslatedText('Error: Translation failed. Please check your OpenAI API key.');
      setTranslatedLanguage(targetLanguage);
    } finally {
      setIsTranslating(false);
    }
  };

  const getFlagEmoji = (lang: 'pt' | 'en') => {
    return lang === 'pt' ? '🇵🇹' : '🇺🇸';
  };

  const getLanguageName = (lang: 'pt' | 'en') => {
    return lang === 'pt' ? 'Portuguese' : 'English';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Markdown to HTML Converter & Translator
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Markdown Input Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <label className="block text-lg font-medium text-gray-700 mb-3">
              Markdown Input
            </label>
            <textarea
              className="w-full h-80 p-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm text-gray-900"
              placeholder="Enter your Markdown text here..."
              value={markdownInput}
              onChange={(e) => setMarkdownInput(e.target.value)}
            />
            <div className="mt-4 space-y-2">
              <div className="text-center">
                <button
                  onClick={convertToHtml}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition-colors duration-200 mr-2"
                >
                  Convert to HTML
                </button>
              </div>
            </div>
          </div>

          {/* HTML Output Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <label className="block text-lg font-medium text-gray-700 mb-3">
              HTML Output
            </label>
            <textarea
              className="w-full h-80 p-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm text-gray-900"
              placeholder="HTML output will appear here..."
              value={htmlOutput}
              readOnly
            />
            <div className="mt-4 space-y-2">
              <div className="text-center">
                <button
                  onClick={() => navigator.clipboard.writeText(htmlOutput)}
                  disabled={!htmlOutput}
                  className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium py-2 px-6 rounded-md transition-colors duration-200"
                >
                  Copy HTML
                </button>
              </div>
              <div className="flex justify-center space-x-2">
                <button
                  onClick={() => translateText('pt')}
                  disabled={isTranslating || !htmlOutput.trim()}
                  className="bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 text-sm"
                >
                  {isTranslating ? 'Translating...' : '🇵🇹 Translate to Portuguese'}
                </button>
                <button
                  onClick={() => translateText('en')}
                  disabled={isTranslating || !htmlOutput.trim()}
                  className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 text-sm"
                >
                  {isTranslating ? 'Translating...' : '🇺🇸 Translate to English'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Translation Output Section */}
        {translatedText && (
          <div className="mt-6 bg-white rounded-lg shadow-md p-6">
            <label className="block text-lg font-medium text-gray-700 mb-3">
              {translatedLanguage && `${getFlagEmoji(translatedLanguage)} Translated HTML (${getLanguageName(translatedLanguage)})`}
            </label>
            <textarea
              className="w-full h-60 p-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm text-gray-900"
              placeholder="Translated HTML will appear here..."
              value={translatedText}
              readOnly
            />
            <div className="mt-4 flex justify-center space-x-4">
              <button
                onClick={() => navigator.clipboard.writeText(translatedText)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-md transition-colors duration-200"
              >
                Copy Translated HTML
              </button>
            </div>
          </div>
        )}

        {/* Preview Section */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-medium text-gray-700 mb-3">Live Preview</h2>
          <div 
            className="border border-gray-300 rounded-md p-4 min-h-32 prose max-w-none"
            dangerouslySetInnerHTML={{ __html: htmlOutput }}
          />
        </div>

        {/* Sample Markdown */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-700 mb-3">Sample Markdown</h3>
          <button
            onClick={() => setMarkdownInput(`# Sample Markdown

## Features
- **Bold text**
- *Italic text*
- \`inline code\`
- [Links](https://example.com)

### Code Block
\`\`\`javascript
function hello() {
  console.log("Hello, World!");
}
\`\`\`

> This is a blockquote

1. Numbered list item 1
2. Numbered list item 2

---

**Happy converting!**`)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
          >
            Load Sample Markdown
          </button>
        </div>

        {/* API Key Notice */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                OpenAI API Key Required
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  To use the translation feature, add your OpenAI API key as an environment variable:
                  <code className="bg-yellow-100 px-1 rounded ml-1">NEXT_PUBLIC_OPENAI_API_KEY</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}