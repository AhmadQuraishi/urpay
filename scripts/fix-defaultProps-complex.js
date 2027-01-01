#!/usr/bin/env node
/**
 * Comprehensive script to remove .defaultProps and inject defaults into function params.
 * Handles: arrow funcs, forwardRef, React.memo, return type annotations, props.xxx refs.
 * Skips class components (static defaultProps).
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');

// Find all files with .defaultProps
function findFiles() {
  return execSync("grep -rl '\\.defaultProps\\s*=' src/", { cwd: ROOT })
    .toString()
    .trim()
    .split('\n')
    .filter(Boolean);
}

// Parse a defaultProps block string into {key: value} pairs
function parseDefaultProps(block) {
  const defaults = {};
  // Remove outer braces
  let inner = block
    .replace(/^\{/, '')
    .replace(/\};?\s*$/, '')
    .trim();
  if (!inner) return defaults;

  // Split by top-level commas, respecting nesting
  const entries = [];
  let depth = 0,
    current = '',
    inStr = false,
    strCh = '';

  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (inStr) {
      current += ch;
      if (ch === strCh && inner[i - 1] !== '\\') inStr = false;
    } else {
      if (ch === "'" || ch === '"' || ch === '`') {
        inStr = true;
        strCh = ch;
        current += ch;
      } else if (ch === '{' || ch === '[' || ch === '(') {
        depth++;
        current += ch;
      } else if (ch === '}' || ch === ']' || ch === ')') {
        depth--;
        current += ch;
      } else if (ch === ',' && depth === 0) {
        entries.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
  }
  if (current.trim()) entries.push(current.trim());

  for (const entry of entries) {
    // Skip comments
    if (entry.startsWith('//') || entry.startsWith('/*')) continue;
    // Remove inline comments
    const cleaned = entry.replace(/\/\/.*$/, '').trim();
    const m = cleaned.match(/^(\w+)\s*:\s*([\s\S]+)$/);
    if (m) {
      defaults[m[1]] = m[2].trim().replace(/,\s*$/, '');
    }
  }
  return defaults;
}

// Extract the defaultProps block from file content (handles multiline, nested braces)
function extractDefaultPropsBlock(content) {
  const startRe = /(\w+)\.defaultProps\s*=\s*\{/;
  const startMatch = content.match(startRe);
  if (!startMatch) return null;

  const componentName = startMatch[1];
  const startIdx = startMatch.index;
  const blockStart = content.indexOf('{', startIdx + startMatch[1].length);

  // Find matching closing brace
  let depth = 0;
  let i = blockStart;
  for (; i < content.length; i++) {
    if (content[i] === '{') depth++;
    else if (content[i] === '}') {
      depth--;
      if (depth === 0) break;
    }
  }

  const block = content.substring(blockStart, i + 1);
  // Include trailing semicolon and newlines
  let endIdx = i + 1;
  if (content[endIdx] === ';') endIdx++;
  while (content[endIdx] === '\n' || content[endIdx] === '\r') endIdx++;

  // Also consume leading newline
  let removeStart = startIdx;
  if (removeStart > 0 && content[removeStart - 1] === '\n') removeStart--;

  return {
    componentName,
    block,
    removeStart,
    removeEnd: endIdx,
    fullMatch: content.substring(removeStart, endIdx),
  };
}

// Find and modify the function signature to use destructured defaults
function modifySignature(content, defaults) {
  const keys = Object.keys(defaults);
  if (keys.length === 0) return { content, modified: false };

  const defaultEntries = keys.map((k) => `${k} = ${defaults[k]}`).join(', ');

  // Signature patterns with named capture semantics:
  // Each pattern captures: prefix, [type], [ref], [returnType], terminator(=> or {)
  const sigPatterns = [
    {
      name: 'forwardRef+type',
      re: /((?:React\.)?forwardRef\s*(?:<[^>]+>)?\s*\(\s*\n?\s*)\(props\s*:\s*([^,)]+)\s*,\s*(ref(?:\s*:\s*[^)]+)?)\s*\)(:\s*[^=>{]+?)?\s*(=>)/,
      build: (m, de) =>
        `${m[1]}({${de}, ...props}: ${m[2]}, ${m[3]})${m[4] || ''} ${m[5]}`,
    },
    {
      name: 'forwardRef',
      re: /((?:React\.)?forwardRef\s*(?:<[^>]+>)?\s*\(\s*\n?\s*)\(props\s*,\s*(ref)\s*\)(:\s*[^=>{]+?)?\s*(=>)/,
      build: (m, de) =>
        `${m[1]}({${de}, ...props}, ${m[2]})${m[3] || ''} ${m[4]}`,
    },
    {
      name: 'memo+type',
      re: /((?:React\.)?memo\s*(?:<[^>]+>)?\s*\(\s*\n?\s*)\(props\s*:\s*([^)]+)\)(:\s*[^=>{]+?)?\s*(=>)/,
      build: (m, de) =>
        `${m[1]}({${de}, ...props}: ${m[2]})${m[3] || ''} ${m[4]}`,
    },
    {
      name: 'memo',
      re: /((?:React\.)?memo\s*(?:<[^>]+>)?\s*\(\s*\n?\s*)\(props\)(:\s*[^=>{]+?)?\s*(=>)/,
      build: (m, de) => `${m[1]}({${de}, ...props})${m[2] || ''} ${m[3]}`,
    },
    {
      name: 'arrow+type',
      re: /((?:export\s+)?(?:const|let|var)\s+\w+\s*(?::\s*[^=]+?)?\s*=\s*\n?\s*)\(props\s*:\s*([^)]+)\)(:\s*[^=>{]+?)?\s*(=>)/,
      build: (m, de) =>
        `${m[1]}({${de}, ...props}: ${m[2]})${m[3] || ''} ${m[4]}`,
    },
    {
      name: 'arrow',
      re: /((?:export\s+)?(?:const|let|var)\s+\w+\s*=\s*\n?\s*)\(props\)(:\s*[^=>{]+?)?\s*(=>)/,
      build: (m, de) => `${m[1]}({${de}, ...props})${m[2] || ''} ${m[3]}`,
    },
    {
      name: 'function+type',
      re: /((?:export\s+(?:default\s+)?)?function\s+\w+\s*)\(props\s*:\s*([^)]+)\)(:\s*[^{]+?)?\s*(\{)/,
      build: (m, de) =>
        `${m[1]}({${de}, ...props}: ${m[2]})${m[3] || ''} ${m[4]}`,
    },
    {
      name: 'function',
      re: /((?:export\s+(?:default\s+)?)?function\s+\w+\s*)\(props\)(:\s*[^{]+?)?\s*(\{)/,
      build: (m, de) => `${m[1]}({${de}, ...props})${m[2] || ''} ${m[3]}`,
    },
  ];

  for (const { name, re, build } of sigPatterns) {
    const match = content.match(re);
    if (match) {
      const replacement = build(match, defaultEntries);
      content = content.replace(match[0], replacement);

      // Replace props.key and props?.key with just key for defaulted props
      for (const key of keys) {
        content = content.replace(
          new RegExp(`props\\.\\??${key}\\b`, 'g'),
          key
        );
      }

      return { content, modified: true, sigType: name };
    }
  }

  return { content, modified: false };
}

// Main
const files = findFiles();
console.log(`Found ${files.length} files with .defaultProps\n`);

let fixed = 0,
  skipped = 0,
  failed = 0;
const failedFiles = [];
const fixedFiles = [];

for (const relPath of files) {
  const fullPath = path.join(ROOT, relPath);
  let content = fs.readFileSync(fullPath, 'utf8');

  const extracted = extractDefaultPropsBlock(content);
  if (!extracted) {
    skipped++;
    console.log(`  ⏭️  ${relPath} (could not extract defaultProps block)`);
    continue;
  }

  // Check if class component
  const classRe = new RegExp(`class\\s+${extracted.componentName}\\s+extends`);
  if (classRe.test(content)) {
    skipped++;
    console.log(
      `  ⏭️  ${relPath} (class component - ${extracted.componentName})`
    );
    continue;
  }

  // Parse the defaults
  const defaults = parseDefaultProps(extracted.block);
  const keys = Object.keys(defaults);

  if (keys.length === 0) {
    // Empty or unparseable - just remove the block
    content = content.replace(extracted.fullMatch, '');
    content = content.replace(/\n{3,}/g, '\n\n');
    fs.writeFileSync(fullPath, content, 'utf8');
    fixed++;
    fixedFiles.push({ file: relPath, keys: [], note: 'empty/removed' });
    continue;
  }

  // Remove the defaultProps block
  content = content.replace(extracted.fullMatch, '');
  content = content.replace(/\n{3,}/g, '\n\n');

  // Modify the function signature
  const result = modifySignature(content, defaults);

  if (result.modified) {
    fs.writeFileSync(fullPath, result.content, 'utf8');
    fixed++;
    fixedFiles.push({ file: relPath, keys, sigType: result.sigType });
  } else {
    // Still write (defaultProps removed) but report failure
    fs.writeFileSync(fullPath, content, 'utf8');
    failed++;
    failedFiles.push({ file: relPath, keys, defaults });
  }
}

console.log(`\n=== Results ===`);
console.log(`Fixed: ${fixed}`);
console.log(`Skipped (class): ${skipped}`);
console.log(`Failed (need manual): ${failed}`);

if (fixedFiles.length > 0) {
  console.log(`\n--- Fixed ---`);
  for (const f of fixedFiles) {
    console.log(
      `  ✅ ${f.file} [${f.keys.join(', ')}] ${f.note || f.sigType || ''}`
    );
  }
}

if (failedFiles.length > 0) {
  console.log(
    `\n--- Failed (defaultProps removed, but signature NOT updated) ---`
  );
  for (const f of failedFiles) {
    console.log(`  ❌ ${f.file} [${f.keys.join(', ')}]`);
  }
}

console.log('\nDone!');
