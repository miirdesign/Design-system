---
name: write-story
description: Conventions for writing Storybook stories and docs for components in this design system. Use when creating or editing *.stories.tsx or *.mdx files.
---

# Write stories

## Conventions

- Format: CSF3, TypeScript, `satisfies Meta<typeof Component>`.
- `title: 'Components/<Name>'`, `tags: ['autodocs']`.
- `argTypes` documents every prop with description and control type.
- One story per variant and state: Default, each variant, each size, Disabled, Loading/Error when applicable, long text.
- Interactive behavior gets a `play` function using `storybook/test` (`userEvent`, `expect`, `within`).

## Template

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Button } from './Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Button', onClick: fn() },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = { args: { variant: 'primary' } }
export const Disabled: Story = { args: { disabled: true } }

export const Clickable: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button'))
    await expect(args.onClick).toHaveBeenCalled()
  },
}
```

## Docs (MDX): guías de diseño, en español e inglés

Cada componente tiene dos páginas de guía en Storybook, junto al componente. La referencia es Button: copia su estructura.

- `src/components/<Name>/<Name>.mdx`: **español** (idioma principal). Empieza con `<Meta of={<Name>Stories} />` y sale como "Docs".
- `src/components/<Name>/<Name>.en.mdx`: **inglés**. Empieza con `<Meta of={<Name>Stories} name="Docs (EN)" />`.
- Las dos dicen lo mismo con los mismos ejemplos; si cambias una, cambia la otra en el mismo commit. Los textos de los ejemplos (etiquetas de botones, etc.) van en el idioma de la página.
- Quita `'autodocs'` de los `tags` de las stories; si no, Storybook genera una tercera página Docs.
- Secciones, en este orden: descripción (`<Subtitle>`) con la story principal y `<Controls />`; Cuándo usarlo / Cuándo no (nombra el componente alternativo); Anatomía; Variantes; Tamaños; Estados; Sí y no; Contenido; Accesibilidad.
- **No uses tablas Markdown** (`| a | b |`): el MDX de Storybook no tiene GFM y salen como texto. Para variantes usa `<VariantTable>` de `src/docs/VariantTable.tsx`; para otras tablas, JSX `<table>`.
- Ejemplos siempre vivos, nunca capturas: `<Canvas of={Stories.X} />` para stories existentes, y el componente dentro de `<Do>` / `<Dont>` de `src/docs/DoDont.tsx`. En la página inglesa pasa `lang="en"` a `<Do>`, `<Dont>` y `<VariantTable>`.
- Cada leyenda de Sí / No dice el porqué en una frase corta, empezando en mayúscula.
- Solo describe comportamiento que el código tiene (revisa el componente y su CSS); una guía que contradice al componente es un bug.
