#!/usr/bin/env node
/**
 * Script to remove .defaultProps assignments and move default values
 * into function parameter destructuring.
 *
 * Handles:
 * 1. Functional components: ComponentName.defaultProps = { key: value, ... };
 *    → moves defaults into the destructuring or adds them
 * 2. Empty defaultProps: ComponentName.defaultProps = {};
 *    → simply removes the line
 * 3. Class components with static defaultProps (skipped - requires manual)
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');

// Get all files with defaultProps in src/
const files = execSync(
  `grep -rl 'defaultProps' src/ --include='*.js' --include='*.jsx' --include='*.tsx' --include='*.ts'`,
  { cwd: ROOT, encoding: 'utf-8' }
).trim().split('\n').filter(Boolean);

let totalFixed = 0;
let skippedClassComponents = [];
let skippedComplex = [];
let errors = [];

for (const relFile of files) {
  const filePath = path.join(ROOT, relFile);
  let content;
  try {
    content = fs.readFileSync(filePath, 'utf-8');
  } catch (e) {
    errors.push(`Cannot read: ${relFile}`);
    continue;
  }

  // Skip already-commented defaultProps
  // Match: ComponentName.defaultProps = { ... };
  // We need to handle multiline blocks
  const defaultPropsRegex = /^(\w+)\.defaultProps\s*=\s*(\{[\s\S]*?\});?\s*$/gm;
  
  let match;
  let newContent = content;
  let fileModified = false;
  
  // Collect all defaultProps assignments in this file
  const assignments = [];
  const tempContent = content;
  const dpRegex = /(\w+)\.defaultProps\s*=\s*\{([\s\S]*?)\};/g;
  
  while ((match = dpRegex.exec(tempContent)) !== null) {
    const fullMatch = match[0];
    const componentName = match[1];
    const propsBody = match[2].trim();
    
    // Check if this is inside a comment
    const lineStart = tempContent.lastIndexOf('\n', match.index) + 1;
    const lineText = tempContent.substring(lineStart, match.index + fullMatch.length);
    if (lineText.trimStart().startsWith('//') || lineText.trimStart().startsWith('/*')) {
      continue;
    }
    
    assignments.push({
      fullMatch,
      componentName,
      propsBody,
      index: match.index,
    });
  }
  
  if (assignments.length === 0) continue;
  
  for (const assignment of assignments) {
    const { fullMatch, componentName, propsBody } = assignment;
    
    // Parse the default props key-value pairs
    const defaults = parseDefaultProps(propsBody);
    
    // If empty defaultProps, just remove
    if (Object.keys(defaults).length === 0) {
      // Remove the entire defaultProps line (and preceding newline if present)
      newContent = newContent.replace('\n' + fullMatch, '');
      if (newContent === content) {
        newContent = newContent.replace(fullMatch, '');
      }
      fileModified = true;
      continue;
    }
    
    // Check if this is a class component (static defaultProps inside class)
    const staticRegex = new RegExp(`static\\s+defaultProps`);
    if (staticRegex.test(fullMatch) || content.includes(`static defaultProps`)) {
      // For class components, we convert static defaultProps to constructor defaults
      // Actually, let's handle them: just find the static defaultProps block and
      // move defaults to where props are used. This is complex, so we'll just
      // remove the static defaultProps and add defaults in render/constructor.
      // For now, skip class components that use `static defaultProps`
      if (fullMatch.includes('static')) {
        skippedClassComponents.push(relFile);
        continue;
      }
    }
    
    // Check for class component pattern: the component extends React.Component
    const classPattern = new RegExp(
      `class\\s+${componentName}\\s+extends`,
    );
    if (classPattern.test(content)) {
      skippedClassComponents.push(`${relFile} (${componentName})`);
      continue;
    }
    
    // For functional components, find the function signature and add defaults
    // Patterns to match:
    // 1. const ComponentName = (props) => {
    // 2. const ComponentName = ({...}) => {
    // 3. const ComponentName = (props: Type) => {
    // 4. const ComponentName = ({...}: Type) => {
    // 5. function ComponentName(props) {
    // 6. export const ComponentName = (props) => {
    // 7. const ComponentName = (props): ReturnType => {
    
    // First, check if already using destructuring with some defaults
    // Pattern: const Component = ({ key1, key2 = default, ... }: Type) =>
    const destructurePatterns = [
      // Arrow function with destructured props and type annotation
      new RegExp(
        `((?:export\\s+)?(?:const|let|var)\\s+${componentName}\\s*=\\s*\\()\\s*\\{([^}]*)\\}\\s*(?::\\s*[^)]+)?\\s*\\)\\s*(?::\\s*[^=]+)?\\s*=>`,
        's'
      ),
      // Arrow function with props param (not destructured)
      new RegExp(
        `((?:export\\s+)?(?:const|let|var)\\s+${componentName}\\s*=\\s*\\()\\s*(props)\\s*(?::\\s*[^)]+)?\\s*\\)\\s*(?::\\s*[^=]+)?\\s*=>`,
        's'
      ),
      // Regular function with destructured props
      new RegExp(
        `((?:export\\s+)?function\\s+${componentName}\\s*\\()\\s*\\{([^}]*)\\}\\s*(?::\\s*[^)]+)?\\s*\\)`,
        's'
      ),
      // Regular function with props param
      new RegExp(
        `((?:export\\s+)?function\\s+${componentName}\\s*\\()\\s*(props)\\s*(?::\\s*[^)]+)?\\s*\\)`,
        's'
      ),
    ];
    
    let found = false;
    
    for (const pattern of destructurePatterns) {
      const funcMatch = pattern.exec(newContent);
      if (!funcMatch) continue;
      
      const paramContent = funcMatch[2];
      
      if (paramContent === 'props') {
        // Component uses `props` parameter, not destructuring
        // We need to find where props are destructured inside the function body
        // Or add defaults via destructuring
        
        // Check if there's a destructuring of props inside function body
        const bodyDestructurePattern = new RegExp(
          `const\\s*\\{([^}]*)\\}\\s*=\\s*(?:props|${componentName}\\.props)\\s*(?:\\|\\|\\s*\\{\\})?;`,
          's'
        );
        const bodyMatch = bodyDestructurePattern.exec(newContent);
        
        if (bodyMatch) {
          // Add defaults to the body destructuring
          const existingDestructure = bodyMatch[1];
          const updatedDestructure = addDefaultsToDestructure(existingDestructure, defaults);
          newContent = newContent.replace(bodyMatch[0], bodyMatch[0].replace(bodyMatch[1], updatedDestructure));
          found = true;
        } else {
          // props used directly, not destructured. Just remove defaultProps.
          // The defaults will not be applied but at least we remove the deprecated pattern.
          // Actually, let's skip these for manual review
          skippedComplex.push(`${relFile} (${componentName} - uses props directly)`);
          found = true; // mark as found to avoid double-logging
        }
      } else {
        // Already destructured in params
        const existingDestructure = paramContent;
        const updatedDestructure = addDefaultsToDestructure(existingDestructure, defaults);
        newContent = newContent.replace(funcMatch[0], funcMatch[0].replace(paramContent, updatedDestructure));
        found = true;
      }
      
      if (found) break;
    }
    
    if (!found) {
      // Try a more lenient search - maybe the component is defined differently
      // e.g., forwardRef, memo, etc.
      skippedComplex.push(`${relFile} (${componentName} - could not find function signature)`);
    }
    
    // Remove the defaultProps assignment (and surrounding newlines)
    const beforeLen = newContent.length;
    newContent = newContent.replace('\n\n' + fullMatch, '');
    if (newContent.length === beforeLen) {
      newContent = newContent.replace('\n' + fullMatch, '');
    }
    if (newContent.length === beforeLen) {
      newContent = newContent.replace(fullMatch, '');
    }
    fileModified = true;
  }
  
  if (fileModified && newContent !== content) {
    fs.writeFileSync(filePath, newContent, 'utf-8');
    totalFixed++;
    console.log(`✅ Fixed: ${relFile}`);
  }
}

console.log(`\n========== SUMMARY ==========`);
console.log(`Total files fixed: ${totalFixed}`);
console.log(`Skipped (class components): ${skippedClassComponents.length}`);
if (skippedClassComponents.length > 0) {
  skippedClassComponents.forEach(f => console.log(`  ⚠️  ${f}`));
}
console.log(`Skipped (complex/manual): ${skippedComplex.length}`);
if (skippedComplex.length > 0) {
  skippedComplex.forEach(f => console.log(`  ⚠️  ${f}`));
}
if (errors.length > 0) {
  console.log(`Errors: ${errors.length}`);
  errors.forEach(e => console.log(`  ❌ ${e}`));
}

// ============ HELPER FUNCTIONS ============

function parseDefaultProps(propsBody) {
  const defaults = {};
  if (!propsBody.trim()) return defaults;
  
  // Split by commas, handling nested objects/arrays/functions
  const pairs = smartSplit(propsBody);
  
  for (const pair of pairs) {
    const trimmed = pair.trim();
    if (!trimmed) continue;
    
    // Match key: value
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) {
      // Could be shorthand { key }
      defaults[trimmed] = trimmed;
      continue;
    }
    
    const key = trimmed.substring(0, colonIdx).trim();
    const value = trimmed.substring(colonIdx + 1).trim();
    
    // Remove trailing comma if present
    defaults[key] = value.replace(/,\s*$/, '');
  }
  
  return defaults;
}

function smartSplit(str) {
  const result = [];
  let depth = 0; // tracks {}, [], ()
  let current = '';
  let inString = false;
  let stringChar = '';
  let inTemplate = false;
  
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const prev = i > 0 ? str[i - 1] : '';
    
    if (inString) {
      current += ch;
      if (ch === stringChar && prev !== '\\') {
        inString = false;
      }
      continue;
    }
    
    if (ch === "'" || ch === '"') {
      inString = true;
      stringChar = ch;
      current += ch;
      continue;
    }
    
    if (ch === '`') {
      inTemplate = !inTemplate;
      current += ch;
      continue;
    }
    
    if (inTemplate) {
      current += ch;
      continue;
    }
    
    if (ch === '{' || ch === '[' || ch === '(') {
      depth++;
      current += ch;
      continue;
    }
    
    if (ch === '}' || ch === ']' || ch === ')') {
      depth--;
      current += ch;
      continue;
    }
    
    if (ch === ',' && depth === 0) {
      result.push(current.trim());
      current = '';
      continue;
    }
    
    current += ch;
  }
  
  if (current.trim()) {
    result.push(current.trim());
  }
  
  return result;
}

function addDefaultsToDestructure(existingDestructure, defaults) {
  // Parse existing params
  const lines = existingDestructure.split('\n').map(l => l.trim()).filter(Boolean);
  const params = [];
  
  // Re-join and smart-split by comma
  const joined = lines.join(' ');
  const existingParams = smartSplit(joined);
  
  for (const param of existingParams) {
    const trimmed = param.trim().replace(/,\s*$/, '');
    if (!trimmed) continue;
    
    // Check if param already has a default
    // e.g.: "loading = false" or "loading=false"
    const eqIdx = trimmed.indexOf('=');
    let paramName;
    
    if (eqIdx !== -1) {
      // Has existing default - check if it's a type annotation with =
      // e.g., could be "key: Type = default" but in Flow/TS destructuring it's just "key = default"
      paramName = trimmed.substring(0, eqIdx).trim();
    } else {
      paramName = trimmed;
    }
    
    // Remove trailing comma
    paramName = paramName.replace(/,\s*$/, '');
    
    params.push({ name: paramName, full: trimmed, hasDefault: eqIdx !== -1 });
  }
  
  // For each default, either add it to existing param or append new param
  const updatedParams = [];
  const handledDefaults = new Set();
  
  for (const param of params) {
    const cleanName = param.name.replace(/,\s*$/, '').trim();
    
    if (defaults[cleanName] !== undefined && !param.hasDefault) {
      // Add default value
      updatedParams.push(`${cleanName} = ${defaults[cleanName]}`);
      handledDefaults.add(cleanName);
    } else {
      updatedParams.push(param.full);
    }
  }
  
  // Add any defaults that weren't in the existing destructure
  for (const [key, value] of Object.entries(defaults)) {
    if (!handledDefaults.has(key) && !params.some(p => p.name.trim() === key)) {
      updatedParams.push(`${key} = ${value}`);
    }
  }
  
  // Format: if original was multiline, keep multiline
  if (existingDestructure.includes('\n')) {
    // Detect indentation
    const firstLine = existingDestructure.split('\n').find(l => l.trim());
    const indent = firstLine ? firstLine.match(/^(\s*)/)?.[1] || '    ' : '    ';
    return '\n' + updatedParams.map(p => `${indent}${p},`).join('\n') + '\n  ';
  } else {
    return updatedParams.join(', ');
  }
}
