import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const directoryPath = path.join(__dirname, 'src', 'components', 'ui');
const pagesPath = path.join(__dirname, 'src', 'pages');
const layoutsPath = path.join(__dirname, 'src', 'components', 'layout');
const projectModulesPath = path.join(__dirname, 'src', 'components');

const replacements = [
  // Backgrounds
  { regex: /bg-obsidian-surface(\/\d+)?/g, replace: 'bg-surface$1' },
  { regex: /bg-obsidian-elevated(\/\d+)?/g, replace: 'bg-surface-elevated$1' },
  { regex: /bg-obsidian/g, replace: 'bg-app' },
  { regex: /bg-slate-950(\/\d+)?/g, replace: 'bg-surface$1' },
  { regex: /bg-slate-900(\/\d+)?/g, replace: 'bg-surface-elevated$1' },
  { regex: /bg-slate-800(\/\d+)?/g, replace: 'bg-surface-hover$1' },
  { regex: /bg-slate-700(\/\d+)?/g, replace: 'bg-surface-active$1' },
  
  // Borders
  { regex: /border-slate-800(\/\d+)?/g, replace: 'border-subtle' },
  { regex: /border-slate-700(\/\d+)?/g, replace: 'border-medium' },
  
  // Text
  { regex: /text-slate-100/g, replace: 'text-primary' },
  { regex: /text-slate-200/g, replace: 'text-primary' },
  { regex: /text-slate-300/g, replace: 'text-secondary' },
  { regex: /text-slate-400/g, replace: 'text-muted' },
  { regex: /text-slate-500/g, replace: 'text-muted' },
];

function processDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
      let content = fs.readFileSync(filePath, 'utf8');
      let modified = false;

      replacements.forEach(({ regex, replace }) => {
        if (regex.test(content)) {
          content = content.replace(regex, replace);
          modified = true;
        }
      });

      if (modified) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${filePath}`);
      }
    }
  });
}

processDirectory(directoryPath);
processDirectory(pagesPath);
processDirectory(layoutsPath);
processDirectory(projectModulesPath);
console.log('Refactor complete!');
