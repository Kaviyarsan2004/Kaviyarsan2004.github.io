import { mkdir, readdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const source = fileURLToPath(new URL('../assets/images/', import.meta.url));
const target = fileURLToPath(new URL('../public/assets/images/', import.meta.url));
await mkdir(target, { recursive: true });
for (const file of await readdir(source)) {
  if (/\.(jpe?g|png|webp|svg|pdf)$/i.test(file)) {
    await copyFile(join(source, file), join(target, file));
  }
}
console.log('Portfolio images ready. Original video archives stay outside the published build.');

const presentationSource = fileURLToPath(new URL('../presention/', import.meta.url));
const presentationTarget = fileURLToPath(new URL('../public/presentations/', import.meta.url));
const presentations = [
  ['AFM_Depth_Presentation.pptx (1).pdf', 'afm-scratch-depth.pdf'],
  ['ECD517PreliminaryDesign.pdf', 'perovskite-preliminary-design.pdf'],
  ['Flywheel – Kinetic Energy Storage.pptx', 'flywheel-energy-storage.pptx'],
  ['informs_presentation.pptx', 'informs-preference-frontiers.pptx'],
  ['Thesis Presentaion.pptx', 'clean-energy-siting-thesis.pptx'],
];
await mkdir(presentationTarget, { recursive: true });
for (const [original, published] of presentations) {
  await copyFile(join(presentationSource, original), join(presentationTarget, published));
}
await copyFile(
  join(presentationSource, 'wiring_diagram-v1.png'),
  join(target, 'flywheel-wiring-diagram.png'),
);
console.log('Five owner-supplied presentations ready. Source decks are preserved unchanged.');
