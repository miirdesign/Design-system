import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { ArrowLeftIcon, MoreVerticalIcon, SearchIcon } from '../../icons'
import { expectTouchTarget } from '../../test-utils/hit-area'
import { IconButton } from '../IconButton'
import { TopAppBar } from './TopAppBar'

const back = fn()
const Back = <IconButton variant="ghost" size="md" aria-label="Volver" icon={<ArrowLeftIcon />} onClick={back} />
const Actions = (
  <>
    <IconButton variant="ghost" size="md" aria-label="Buscar" icon={<SearchIcon />} />
    <IconButton variant="ghost" size="md" aria-label="Más opciones" icon={<MoreVerticalIcon />} />
  </>
)

const meta = {
  title: 'Components/TopAppBar',
  component: TopAppBar,
  // Docs: TopAppBar.mdx (español) y TopAppBar.en.mdx (inglés); autodocs duplicaría la página.
  parameters: { layout: 'fullscreen' },
  args: { title: 'Título', navigation: Back, actions: Actions, variant: 'default' },
  argTypes: {
    title: { control: 'text', description: 'Screen title.' },
    variant: { control: 'select', options: ['default', 'center', 'large'], description: 'Title position and size.' },
    navigation: { control: false, description: 'Leading IconButton (back or menu).' },
    actions: { control: false, description: 'Up to two IconButtons.' },
    titleAs: { control: 'select', options: ['h1', 'h2', 'h3', 'p'], description: 'Heading level of the title.' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof TopAppBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.getByRole('banner')).toBeInTheDocument()
    await expect(c.getByRole('heading', { level: 1, name: 'Título' })).toBeInTheDocument()
    const backButton = c.getByRole('button', { name: 'Volver' })
    expectTouchTarget(backButton)
    await userEvent.click(backButton)
    await expect(back).toHaveBeenCalled()
    await expect(c.getByRole('banner').getBoundingClientRect().height).toBe(57)
  },
}

export const Center: Story = { args: { variant: 'center' } }

export const Large: Story = {
  args: { variant: 'large' },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('heading', { name: 'Título' })).toHaveClass('text-heading-h3')
  },
}

export const TitleOnly: Story = { args: { navigation: undefined, actions: undefined } }

export const LongTitle: Story = {
  args: { title: 'Un título muy largo que no cabe en la barra superior' },
  play: async ({ canvasElement }) => {
    const h = within(canvasElement).getByRole('heading')
    await expect(h.scrollWidth).toBeGreaterThan(h.clientWidth)
  },
}
