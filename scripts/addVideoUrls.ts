/**
 * Script to add YouTube video URLs to verse content
 * 
 * This allows you to map John Piper's "Look at the Book" videos to specific verses.
 * Videos that span multiple verses can be assigned to each verse individually.
 * 
 * Usage:
 *   1. Edit the VIDEO_MAPPINGS object below
 *   2. Run: npm run add-videos
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define your video mappings here
// Key: verse reference (e.g., "COL 1:1")
// Value: YouTube URL
const VIDEO_MAPPINGS: Record<string, string> = {
    // ========== COLOSSIANS 1 ==========
    // 1:1–2 (Part 1)
    "COL 1:1": "https://www.youtube.com/watch?v=YYmDHjiCndg",
    "COL 1:2": "https://www.youtube.com/watch?v=YYmDHjiCndg",
  
    // 1:3–8 (Part 1)
    "COL 1:3": "https://www.youtube.com/watch?v=pS8GalpNSGo",
    "COL 1:4": "https://www.youtube.com/watch?v=pS8GalpNSGo",
    "COL 1:5": "https://www.youtube.com/watch?v=pS8GalpNSGo",
    "COL 1:6": "https://www.youtube.com/watch?v=pS8GalpNSGo",
    "COL 1:7": "https://www.youtube.com/watch?v=pS8GalpNSGo",
    "COL 1:8": "https://www.youtube.com/watch?v=pS8GalpNSGo",
  
    // 1:9–12 (Part 1)
    "COL 1:9": "https://www.youtube.com/watch?v=vuO7B4z_lus",
    "COL 1:10": "https://www.youtube.com/watch?v=vuO7B4z_lus",
    "COL 1:11": "https://www.youtube.com/watch?v=vuO7B4z_lus",
    "COL 1:12": "https://www.youtube.com/watch?v=vuO7B4z_lus",
  
    // 1:13–14 (Part 1)
    "COL 1:13": "https://www.youtube.com/watch?v=Cm3M9hXWIiY",
    "COL 1:14": "https://www.youtube.com/watch?v=Cm3M9hXWIiY",
  
    // 1:15–18 (Part 1)
    "COL 1:15": "https://www.youtube.com/watch?v=ZsAB1eD8M3I",
    "COL 1:16": "https://www.youtube.com/watch?v=ZsAB1eD8M3I",
    "COL 1:17": "https://www.youtube.com/watch?v=ZsAB1eD8M3I",
    "COL 1:18": "https://www.youtube.com/watch?v=ZsAB1eD8M3I",
  
    // 1:19–20 (Part 1)
    "COL 1:19": "https://www.youtube.com/watch?v=BKcIwkVMhgQ",
    "COL 1:20": "https://www.youtube.com/watch?v=BKcIwkVMhgQ",
  
    // 1:21–23 (Part 1)
    "COL 1:21": "https://www.youtube.com/watch?v=qtHTUhNLSlQ",
    "COL 1:22": "https://www.youtube.com/watch?v=qtHTUhNLSlQ",
    "COL 1:23": "https://www.youtube.com/watch?v=qtHTUhNLSlQ",
  
    // 1:24–27 (Part 1)
    "COL 1:24": "https://www.youtube.com/watch?v=QEuRddUq1AA",
    "COL 1:25": "https://www.youtube.com/watch?v=QEuRddUq1AA",
    "COL 1:26": "https://www.youtube.com/watch?v=QEuRddUq1AA",
    "COL 1:27": "https://www.youtube.com/watch?v=QEuRddUq1AA",
  
    // 1:28–29 (Part 1)
    "COL 1:28": "https://www.youtube.com/watch?v=Yq4FSRenD7o",
    "COL 1:29": "https://www.youtube.com/watch?v=Yq4FSRenD7o",
  
    // ========== COLOSSIANS 2 ==========
    // 2:1–3 (Part 1)
    "COL 2:1": "https://www.youtube.com/watch?v=LmWBaP4YIYg",
    "COL 2:2": "https://www.youtube.com/watch?v=LmWBaP4YIYg",
    "COL 2:3": "https://www.youtube.com/watch?v=LmWBaP4YIYg",
  
    // 2:4–5
    "COL 2:4": "https://www.youtube.com/watch?v=s9nbOTdX7Ko",
    "COL 2:5": "https://www.youtube.com/watch?v=s9nbOTdX7Ko",
  
    // 2:6–10 (Part 1)
    "COL 2:6": "https://www.youtube.com/watch?v=DFt8puw44r8",
    "COL 2:7": "https://www.youtube.com/watch?v=DFt8puw44r8",
    "COL 2:8": "https://www.youtube.com/watch?v=DFt8puw44r8",
    "COL 2:9": "https://www.youtube.com/watch?v=DFt8puw44r8",
    "COL 2:10": "https://www.youtube.com/watch?v=DFt8puw44r8",
  
    // 2:11–12 (Part 1)
    "COL 2:11": "https://www.youtube.com/watch?v=7dVy1yH6InU",
    "COL 2:12": "https://www.youtube.com/watch?v=7dVy1yH6InU",
  
    // 2:13–15 (Part 1)
    "COL 2:13": "https://www.youtube.com/watch?v=umRk_TUGILk",
    "COL 2:14": "https://www.youtube.com/watch?v=umRk_TUGILk",
    "COL 2:15": "https://www.youtube.com/watch?v=umRk_TUGILk",
  
    // 2:16–17
    "COL 2:16": "https://www.youtube.com/watch?v=Cts5EXupuhc",
    "COL 2:17": "https://www.youtube.com/watch?v=Cts5EXupuhc",
  
    // 2:18–19
    "COL 2:18": "https://www.youtube.com/watch?v=oirQlbenG08",
    "COL 2:19": "https://www.youtube.com/watch?v=oirQlbenG08",
  
    // 2:20–23
    "COL 2:20": "https://www.youtube.com/watch?v=o48Mq4XEnOk",
    "COL 2:21": "https://www.youtube.com/watch?v=o48Mq4XEnOk",
    "COL 2:22": "https://www.youtube.com/watch?v=o48Mq4XEnOk",
    "COL 2:23": "https://www.youtube.com/watch?v=o48Mq4XEnOk",
  
    // ========== COLOSSIANS 3 ==========
    // 3:1–4 (Part 1)
    "COL 3:1": "https://www.youtube.com/watch?v=uD376yL9gc0",
    "COL 3:2": "https://www.youtube.com/watch?v=uD376yL9gc0",
    "COL 3:3": "https://www.youtube.com/watch?v=uD376yL9gc0",
    "COL 3:4": "https://www.youtube.com/watch?v=uD376yL9gc0",
  
    // 3:5–10 (Part 1)
    "COL 3:5": "https://www.youtube.com/watch?v=3FauScRl9lI",
    "COL 3:6": "https://www.youtube.com/watch?v=3FauScRl9lI",
    "COL 3:7": "https://www.youtube.com/watch?v=3FauScRl9lI",
    "COL 3:8": "https://www.youtube.com/watch?v=3FauScRl9lI",
    "COL 3:9": "https://www.youtube.com/watch?v=3FauScRl9lI",
    "COL 3:10": "https://www.youtube.com/watch?v=3FauScRl9lI",
  
    // 3:11
    "COL 3:11": "https://www.youtube.com/watch?v=7ok3BPbpQC8",
  
    // 3:12–14 (Part 1)
    "COL 3:12": "https://www.youtube.com/watch?v=rO65Uv_3c2M",
    "COL 3:13": "https://www.youtube.com/watch?v=rO65Uv_3c2M",
    "COL 3:14": "https://www.youtube.com/watch?v=rO65Uv_3c2M",
  
    // 3:15–17 (Part 1)
    "COL 3:15": "https://www.youtube.com/watch?v=gZVp5lmJBH8",
    "COL 3:16": "https://www.youtube.com/watch?v=gZVp5lmJBH8",
    "COL 3:17": "https://www.youtube.com/watch?v=gZVp5lmJBH8",
  
    // 3:18–21 (Part 1)
    "COL 3:18": "https://www.youtube.com/watch?v=U7cOR1bNUOg",
    "COL 3:19": "https://www.youtube.com/watch?v=U7cOR1bNUOg",
    "COL 3:20": "https://www.youtube.com/watch?v=U7cOR1bNUOg",
    "COL 3:21": "https://www.youtube.com/watch?v=U7cOR1bNUOg",
  
    // 3:22–4:1 (Part 1)
    "COL 3:22": "https://www.youtube.com/watch?v=r0y-8YSROTE",
    "COL 3:23": "https://www.youtube.com/watch?v=r0y-8YSROTE",
    "COL 3:24": "https://www.youtube.com/watch?v=r0y-8YSROTE",
    "COL 3:25": "https://www.youtube.com/watch?v=r0y-8YSROTE",
  
    // ========== COLOSSIANS 4 ==========
    "COL 4:1": "https://www.youtube.com/watch?v=r0y-8YSROTE",
  
    // 4:2–4 (Part 1)
    "COL 4:2": "https://www.youtube.com/watch?v=qRiA6muF3mc",
    "COL 4:3": "https://www.youtube.com/watch?v=qRiA6muF3mc",
    "COL 4:4": "https://www.youtube.com/watch?v=qRiA6muF3mc",
  
    // 4:5–6
    "COL 4:5": "https://www.youtube.com/watch?v=sNdhY7WKONk",
    "COL 4:6": "https://www.youtube.com/watch?v=sNdhY7WKONk",
  
    // 4:7–9
    "COL 4:7": "https://www.youtube.com/watch?v=eXktjhnGQgE",
    "COL 4:8": "https://www.youtube.com/watch?v=eXktjhnGQgE",
    "COL 4:9": "https://www.youtube.com/watch?v=eXktjhnGQgE",
  
    // 4:10–14 (Part 1)
    "COL 4:10": "https://www.youtube.com/watch?v=ZvT_wTYiZd8",
    "COL 4:11": "https://www.youtube.com/watch?v=ZvT_wTYiZd8",
    "COL 4:12": "https://www.youtube.com/watch?v=ZvT_wTYiZd8",
    "COL 4:13": "https://www.youtube.com/watch?v=ZvT_wTYiZd8",
    "COL 4:14": "https://www.youtube.com/watch?v=ZvT_wTYiZd8",
  
    // 4:15–18
    "COL 4:15": "https://www.youtube.com/watch?v=fzhsuEaymA0",
    "COL 4:16": "https://www.youtube.com/watch?v=fzhsuEaymA0",
    "COL 4:17": "https://www.youtube.com/watch?v=fzhsuEaymA0",
    "COL 4:18": "https://www.youtube.com/watch?v=fzhsuEaymA0",
  };

interface VerseContent {
  reference: string;
  notes: string;
  action: string;
  reflections: string[];
  videoUrl?: string;
}

async function main() {
  console.log('\n📹 Adding YouTube URLs to verse content...\n');

  const contentPath = path.join(__dirname, '../src/data/verseContent.json');
  
  // Load existing content
  if (!fs.existsSync(contentPath)) {
    console.error('❌ Error: verseContent.json not found. Run generate-content first.');
    process.exit(1);
  }

  const content: Record<string, VerseContent> = JSON.parse(
    fs.readFileSync(contentPath, 'utf-8')
  );

  let updated = 0;
  let skipped = 0;
  let notFound = 0;

  // Process each mapping
  for (const [reference, videoUrl] of Object.entries(VIDEO_MAPPINGS)) {
    if (!content[reference]) {
      console.log(`⚠️  ${reference} - verse not found in content`);
      notFound++;
      continue;
    }

    if (content[reference].videoUrl === videoUrl) {
      console.log(`⏭️  ${reference} - already has this URL`);
      skipped++;
      continue;
    }

    content[reference].videoUrl = videoUrl;
    console.log(`✅ ${reference} - added video URL`);
    updated++;
  }

  // Save updated content
  fs.writeFileSync(contentPath, JSON.stringify(content, null, 2));

  console.log(`\n📊 Summary:`);
  console.log(`   Updated: ${updated}`);
  console.log(`   Skipped (unchanged): ${skipped}`);
  console.log(`   Not found: ${notFound}`);
  console.log(`\n✨ Content saved to: ${contentPath}\n`);
}

main().catch(console.error);
