// Copies the subject PDFs from the repository into public/subjects/ under URL-safe names.
// Runs before `dev` and `build`. The output folder is gitignored so the PDFs are not duplicated in git.
import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
const outDir = fileURLToPath(new URL('../public/subjects/', import.meta.url));

/** Source path (relative to the repository root) → public file name. */
const subjects: Record<string, string> = {
	'TD Exercices/ASD-3-Serie-0/Series 0_revision-2027.pdf': 'td-series-0.pdf',
	'TD Exercices/Complexity/Series 1_Complexity-2027.pdf': 'td-series-1-complexity.pdf',
	'TD Exercices/Linked Lists/Series 2 DynamicStructures-2027.pdf': 'td-series-2.pdf',
	'TD Exercices/Stack And Queues Algorithm/Series 3 Stacks-and-Queues2027.pdf': 'td-series-3.pdf',
	'TD Exercices/Recursion/Series 4 Recursion-2027.pdf': 'td-series-4.pdf',
	'TP Exercices/TP Lab 2/Lab-2.pdf': 'tp-lab-2.pdf',
	'TP Exercices/TP Lab 3/Lab-3.pdf': 'tp-lab-3.pdf',
	'TP Exercices/TP Lab 4/Lab-4.pdf': 'tp-lab-4.pdf',
};

await mkdir(outDir, { recursive: true });
for (const [source, name] of Object.entries(subjects)) {
	await copyFile(join(repoRoot, source), join(outDir, name));
}
console.log(`Copied ${Object.keys(subjects).length} subject PDFs to public/subjects/`);
