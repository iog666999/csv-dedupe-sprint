import { mkdirSync, writeFileSync } from 'node:fs';
// The judged text (must be 1-1000 characters): a complete main.mjs
// dedupe program. It compares rows as whole lines (so quoted commas
// need no CSV parsing), keeps the first occurrence of each exact data
// row in original order, prints the header once unchanged, ignores a
// single trailing empty line, and ends every output line with a
// newline. Speed: one split, one Set pass (the size check is a single
// lookup per row, not has+add), one join, one write.
const entry = `// CSV dedupe: header once; exact duplicate data rows dropped, first
// occurrence and order kept. Rows compare as whole lines, so quoted
// commas need no parsing. One split, one Set pass, one join/write.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
const inDir=process.env.MAKEFUN_INPUT_DIR||'/input';
const outDir=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const name=readdirSync(inDir).find(f=>f.endsWith('.in'));
const text=readFileSync(inDir+'/'+name,'utf8');
const outPath=outDir+'/'+name.slice(0,-3)+'.out';
if(!text)writeFileSync(outPath,'');
else{
 const lines=text.split('\\n');
 if(lines.at(-1)==='')lines.pop(); // ignore one trailing empty line
 const seen=new Set(),out=[lines[0]]; // header unchanged, not deduped
 for(let i=1;i<lines.length;i++){
  const row=lines[i],size=seen.size;
  seen.add(row);
  if(seen.size!==size)out.push(row); // first occurrence only
 }
 writeFileSync(outPath,out.join('\\n')+'\\n'); // newline ends every line
}
`;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry);
