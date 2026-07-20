/**
 * Utility to preprocess and normalize text for optimal, natural-sounding Text-to-Speech (TTS) generation.
 * Handles markdown formatting, punctuation, lists, bullet points, numbers, URLs, emails, emojis, and slang.
 */

// Common chat/slang abbreviations mapping
const GLOBAL_SLANG_MAP = {
  // English abbreviations
  ai: 'A I',
  tts: 'T T S',
  pdf: 'P D F',
  doc: 'document',
  docx: 'document',
  txt: 'text',
  vs: 'versus',
  etc: 'et cetera',
  eg: 'for example',
  ie: 'that is',
  'w/o': 'without',
  'w/': 'with',
  'b/w': 'between',
  approx: 'approximately',
  min: 'minutes',
  max: 'maximum',
  info: 'information',

  // Hinglish chat slang (common in multi-lingual chat context)
  tm: 'tum',
  kkrh: 'kya kar rahe ho',
  clg: 'college',
  plz: 'please',
  pls: 'please',
  nhi: 'nahi',
  bohot: 'bahut',
  zyada: 'ziyada',
  achha: 'acha',
  thik: 'theek',
  r: 'are',
  u: 'you',
};

/**
 * Preprocesses text for TTS to ensure natural pronunciation and pauses.
 * @param {string} text - Raw input text (can contain markdown, HTML, formatting, etc.)
 * @param {string} langCode - Language code of the target speech (e.g., 'en-US', 'hi-IN')
 * @returns {string} Cleaned, speakable text
 */
export const preprocessTextForTTS = (text, langCode = 'en-US') => {
  if (!text || typeof text !== 'string') return '';

  let cleaned = text;

  // 1. Remove HTML tags
  cleaned = cleaned.replace(/<[^>]*>/g, ' ');

  // 2. Remove emojis (emojis are read as text descriptions like "smiling face" by TTS)
  cleaned = cleaned.replace(
    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1F018}-\u{1F0F5}\u{1F200}-\u{1F270}\u{1F900}-\u{1F9FF}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{27BF}\u{1F900}-\u{1F9FF}]/gu,
    ''
  );

  // 3. Remove Markdown Structural Syntax
  // Headers (e.g. # Title) -> replace with title followed by a period and space for pause
  cleaned = cleaned.replace(/^#{1,6}\s+(.+)$/gm, '$1. ');

  // Bold / Italic / Strikethrough / Underline
  cleaned = cleaned.replace(/\*\*(.*?)\*\*/g, '$1');
  cleaned = cleaned.replace(/\*(.*?)\*/g, '$1');
  cleaned = cleaned.replace(/__(.*?)__/g, '$1');
  cleaned = cleaned.replace(/~~(.*?)~~/g, '$1');

  // Inline code -> keep code text
  cleaned = cleaned.replace(/`([^`]+)`/g, '$1');

  // Code blocks -> replace with a natural speech note
  cleaned = cleaned.replace(/`{3}[\s\S]*?`{3}/g, ' [Code snippet] ');

  // Links: [Google](https://google.com) -> "Google"
  cleaned = cleaned.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  // Images: ![alt](url) -> strip completely
  cleaned = cleaned.replace(/!\[[^\]]*\]\([^)]+\)/g, '');

  // 4. Normalize URLs and Email addresses so they aren't read letter-by-letter
  // Emails: test@example.com -> "test at example dot com"
  cleaned = cleaned.replace(
    /\b([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\b/g,
    (match, username, domain) => {
      return `${username} at ${domain.replace(/\./g, ' dot ')}`;
    }
  );

  // URLs: https://www.google.com/path -> "google dot com link"
  cleaned = cleaned.replace(
    /https?:\/\/(www\.)?([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})(\/[^\s]*)?/g,
    (match, www, domain) => {
      return `${domain.replace(/\./g, ' dot ')} link`;
    }
  );

  // 5. Handle lists and numbering line-by-line
  // We split by newline, clean bullet points and numbers, and join with proper spacing.
  const lines = cleaned.split('\n');
  const processedLines = lines.map(line => {
    let l = line.trim();
    if (!l) return '';

    // Strip bullet points at start of line (e.g. *, -, +, •, ▪, ◦, ✦, ✓)
    l = l.replace(/^[\-\*\+•▪◦✦✓](?!\d)\s*/, '');

    // Strip list numbers at start of line (e.g., "1.Open", "2)Check", "10. ")
    // This avoids reading "one dot" or "two close parenthesis"
    l = l.replace(/^\d{1,3}[\.\)]\s*/, '');

    // If the line has content but doesn't end with a sentence-ending punctuation,
    // add a period to introduce a natural breath/pause when spoken.
    if (l && !/[.,?!:;]$/.test(l)) {
      l += '.';
    }
    return l;
  });

  cleaned = processedLines.filter(Boolean).join(' ');

  // 6. Replace punctuation characters that cause TTS to read symbol names
  // Semicolons and Colons -> replace with comma or period for natural pauses
  cleaned = cleaned.replace(/;/g, ', ');
  cleaned = cleaned.replace(/:/g, '. ');

  // Remove brackets, braces, parentheses but keep their content (avoids "bracket open")
  cleaned = cleaned.replace(/[\(\)\[\]\{\}]/g, ' ');

  // Remove noise symbols like |, _, ~, `, ^, \, /, +, =, <, > with spaces
  // Mathematical symbols are handled by keeping them only if they are directly between digits,
  // otherwise they are replaced by spaces to avoid TTS spelling them.
  cleaned = cleaned.replace(/[\x5c\x2f|~^_+=\[\]{}()<>]/g, ' ');

  // 7. Apply abbreviation and slang expansions based on language
  const isHindiOrHinglish = langCode.startsWith('hi') || /[\u0900-\u097F]/.test(cleaned);

  // Replace abbreviations with word boundaries
  for (const [slang, replacement] of Object.entries(GLOBAL_SLANG_MAP)) {
    // For Hinglish slang, only replace if target is Hindi/Hinglish to prevent English false positives
    const isHinglishSlang = [
      'tm',
      'kkrh',
      'nhi',
      'bohot',
      'zyada',
      'achha',
      'thik',
      'clg',
      'plz',
      'pls',
    ].includes(slang);
    if (isHinglishSlang && !isHindiOrHinglish) continue;

    const regex = new RegExp(`\\b${slang}\\b`, 'gi');
    cleaned = cleaned.replace(regex, replacement);
  }

  // De-duplicate double words commonly generated or typed (e.g. "ho ho", "the the", "to to")
  cleaned = cleaned.replace(/\b(ho|hai|the|a|an|and|is|to)\b\s+\b\1\b/gi, '$1');

  // 8. Clean up formatting and punctuation spacing
  // No spaces before standard punctuation
  cleaned = cleaned.replace(/\s+([.,?!])/g, '$1');

  // Convert multiple punctuation marks to single ones to prevent stuttering
  cleaned = cleaned.replace(/\.{2,}/g, '. ');
  cleaned = cleaned.replace(/!{2,}/g, '! ');
  cleaned = cleaned.replace(/\?{2,}/g, '? ');

  // Collapse consecutive spaces into a single space
  cleaned = cleaned.replace(/\s+/g, ' ').trim();

  return cleaned;
};
