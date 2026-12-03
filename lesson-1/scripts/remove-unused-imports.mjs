// Removes unused imports from every .ts file in src/ (or the folder you pass).
import ts from 'typescript';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const folder = resolve(process.argv[2] ?? 'src');
const files = readdirSync(folder, { recursive: true })
  .filter((name) => name.endsWith('.ts') && !name.endsWith('.d.ts'))
  .map((name) => resolve(folder, name));

const { config } = ts.readConfigFile('tsconfig.json', ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, process.cwd());

const service = ts.createLanguageService({
  getCompilationSettings: () => options,
  getScriptFileNames: () => files,
  getScriptVersion: () => '0',
  getScriptSnapshot: (name) =>
    ts.sys.fileExists(name)
      ? ts.ScriptSnapshot.fromString(readFileSync(name, 'utf8'))
      : undefined,
  getCurrentDirectory: () => process.cwd(),
  getDefaultLibFileName: ts.getDefaultLibFilePath,
  fileExists: ts.sys.fileExists,
  readFile: ts.sys.readFile,
  readDirectory: ts.sys.readDirectory,
});

for (const fileName of files) {
  const original = readFileSync(fileName, 'utf8');
  const newLineCharacter = original.includes('\r\n') ? '\r\n' : '\n';
  const changes = service
    .organizeImports(
      { type: 'file', fileName, mode: ts.OrganizeImportsMode.RemoveUnused },
      ts.getDefaultFormatCodeSettings(newLineCharacter),
      {},
    )
    .flatMap((change) => change.textChanges)
    .sort((a, b) => b.span.start - a.span.start);

  let text = original;
  for (const { span, newText } of changes) {
    text = text.slice(0, span.start) + newText + text.slice(span.start + span.length);
  }
  if (text !== original) {
    writeFileSync(fileName, text);
    console.log(`Cleaned: ${fileName}`);
  }
}
