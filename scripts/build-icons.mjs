// Genera src/icons/icons.tsx e index.ts a partir de src/icons/svg/*.svg (24x24, currentColor).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'icons');
const files = readdirSync(join(dir, 'svg')).filter((f) => f.endsWith('.svg')).sort();
const pascal = (s) => s.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
const toJsx = (s) => s.replace(/stroke-width/g, 'strokeWidth').replace(/stroke-linecap/g, 'strokeLinecap')
  .replace(/stroke-linejoin/g, 'strokeLinejoin').replace(/ ?\/>/g, ' />');

const entries = files.map((f) => {
  const name = f.replace('.svg', '');
  const src = readFileSync(join(dir, 'svg', f), 'utf8').trim();
  if (!/width="24" height="24" viewBox="0 0 24 24"/.test(src)) throw new Error(`${f} no es 24x24`);
  const inner = src.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  return { name, comp: `${pascal(name)}Icon`, inner: toJsx(inner) };
});

let out = `// GENERADO por scripts/build-icons.mjs — no editar a mano.
import type { SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /** Tamaño en px. Por defecto 24 (token --size-icon-lg). */
  size?: number | string;
  /** Texto accesible. Sin título el icono es decorativo (aria-hidden). */
  title?: string;
}

function Svg({ size = 24, title, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
`;
for (const e of entries) {
  out += `\nexport const ${e.comp} = (props: IconProps) => (\n  <Svg {...props}>${e.inner}</Svg>\n);\n`;
}
writeFileSync(join(dir, 'icons.tsx'), out);
writeFileSync(join(dir, 'index.ts'), `export * from './icons';\nexport { iconNames } from './names';\n`);
writeFileSync(join(dir, 'names.ts'), `// GENERADO\nexport const iconNames = ${JSON.stringify(entries.map((e) => e.name), null, 2)} as const;\nexport type IconName = (typeof iconNames)[number];\n`);
console.log(entries.length, 'iconos');
