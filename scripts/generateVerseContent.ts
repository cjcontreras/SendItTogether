/**
 * Script to generate verse-specific session content using OpenAI API
 * 
 * Usage:
 *   OPENAI_API_KEY=your_key npx tsx scripts/generateVerseContent.ts
 * 
 * Or create a .env file with OPENAI_API_KEY=your_key
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { config } from 'dotenv';

// Load .env file
config();

// ES module dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import verses from the data file
import { colossians } from '../src/data/verses';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
  console.error('Error: OPENAI_API_KEY environment variable is required');
  console.error('Usage: OPENAI_API_KEY=your_key npx tsx scripts/generateVerseContent.ts');
  process.exit(1);
}

interface VerseContent {
  reference: string;
  notes: string;
  action: string;
  reflections: string[];
}

interface GeneratedContent {
  [reference: string]: VerseContent;
}

const SYSTEM_PROMPT = `You are creating daily devotional content for people in the action sports community (skateboarding, BMX, surfing, snowboarding, etc.). Your tone is:
- Authentic and conversational, not preachy or overly religious
- Direct and thoughtful
- Connects faith to real life and the grind of pursuing your craft
- Respects the reader's intelligence - they could be 18 or 45

For each Bible verse, create content that connects the verse to everyday life. You can use action sports metaphors when natural, but don't force it - the content should resonate whether someone skates, rides, or just lives an active, intentional life.`;

const USER_PROMPT_TEMPLATE = (reference: string, text: string) => `
Create devotional content for this verse:

**${reference}**
"${text}"

Respond in this exact JSON format:
{
  "notes": "2-3 short paragraphs explaining what this verse means and how it applies to everyday life. Keep it conversational and grounded - not preachy. Around 100-150 words total.",
  "action": "One specific, actionable thing to do today based on this verse. Keep it to 1-2 sentences. Make it practical.",
  "reflections": [
    "First reflection question to journal or think about",
    "Second reflection question", 
    "Third reflection question"
  ]
}

Only respond with valid JSON, no other text.`;

async function callOpenAI(reference: string, text: string): Promise<VerseContent | null> {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini', // Cost-effective model
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: USER_PROMPT_TEMPLATE(reference, text) },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error(`API error for ${reference}:`, error);
      return null;
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      console.error(`No content returned for ${reference}`);
      return null;
    }

    // Parse JSON from response
    const parsed = JSON.parse(content);
    return {
      reference,
      notes: parsed.notes,
      action: parsed.action,
      reflections: parsed.reflections,
    };
  } catch (error) {
    console.error(`Error processing ${reference}:`, error);
    return null;
  }
}

async function main() {
  console.log(`\n🛹 Generating content for ${colossians.length} verses...\n`);

  const outputPath = path.join(__dirname, '../src/data/verseContent.json');
  
  // Load existing content if it exists (for resuming)
  let existingContent: GeneratedContent = {};
  if (fs.existsSync(outputPath)) {
    try {
      existingContent = JSON.parse(fs.readFileSync(outputPath, 'utf-8'));
      console.log(`📂 Found existing content with ${Object.keys(existingContent).length} verses\n`);
    } catch {
      console.log('📂 Starting fresh...\n');
    }
  }

  const content: GeneratedContent = { ...existingContent };
  let processed = 0;
  let skipped = 0;
  let failed = 0;

  for (const verse of colossians) {
    // Skip if already generated
    if (content[verse.reference]) {
      skipped++;
      continue;
    }

    console.log(`Processing ${verse.reference}...`);
    
    const result = await callOpenAI(verse.reference, verse.text);
    
    if (result) {
      content[verse.reference] = result;
      processed++;
      console.log(`  ✅ Done`);
      
      // Save after each successful generation (in case of interruption)
      fs.writeFileSync(outputPath, JSON.stringify(content, null, 2));
    } else {
      failed++;
      console.log(`  ❌ Failed`);
    }

    // Rate limiting - wait 500ms between requests
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  console.log(`\n📊 Summary:`);
  console.log(`   Generated: ${processed}`);
  console.log(`   Skipped (existing): ${skipped}`);
  console.log(`   Failed: ${failed}`);
  console.log(`\n✨ Content saved to: ${outputPath}\n`);
}

main().catch(console.error);
