import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { expectNoHorizontalOverflow, NARROW } from '../test-utils/responsive'
import { Accordion, AccordionItem, Breadcrumb, Calendar, Card, Pagination, Stepper, Table, Divider, EmptyState, FormField, Loader, SkeletonCard, Alert, Avatar, AvatarGroup, Badge, Banner, BottomNavigation, BottomNavigationItem, Button, Checkbox, Chip, FileUploader, FileUploaderItem, IconButton, Input, List, ListItem, ProgressBar, Radio, RadioGroup, RangeSlider, Search, SegmentedControl, Select, Slider, Tab, TabList, TabPanel, Tabs, TextLink, Textarea, Toast, Toggle, Tooltip, TopAppBar } from '.'

const LONG = 'Una etiqueta bastante larga que no cabe en una sola línea en pantallas estrechas'
const WORD = 'Supercalifragilisticoespialidosoextraordinariamentelargo'

/** Every story renders in a deliberately narrow box so overflow shows up. */
const narrow: Decorator = (Story) => (
  <div data-testid="narrow" style={{ width: NARROW, padding: 0, boxSizing: 'border-box', display: 'grid', gap: 16 }}>
    <Story />
  </div>
)

const Plus = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
)

const meta = {
  title: 'Foundations/Responsive',
  decorators: [narrow],
  parameters: { layout: 'padded' },
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const check: Story['play'] = async ({ canvasElement }) => {
  expectNoHorizontalOverflow(within(canvasElement).getByTestId('narrow'))
}

export const Buttons: Story = {
  render: () => (
    <>
      <Button fullWidth>{LONG}</Button>
      <Button size="sm">{LONG}</Button>
      <Button size="lg" leftIcon={Plus} rightIcon={Plus}>{LONG}</Button>
      <Button variant="secondary" loading>{LONG}</Button>
      <Button variant="danger" fullWidth>{WORD}</Button>
    </>
  ),
  play: check,
}

export const IconButtons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {Array.from({ length: 8 }, (_, i) => <IconButton key={i} aria-label={`Acción ${i}`} icon={Plus} variant="secondary" />)}
    </div>
  ),
  play: check,
}

export const Badges: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Badge status="success">{LONG}</Badge>
      <Badge status="danger" showIcon>{WORD}</Badge>
    </div>
  ),
  play: check,
}

export const Alerts: Story = {
  render: () => (
    <>
      <Alert status="info" title={LONG} dismissible>{LONG}</Alert>
      <Alert status="danger">{WORD}</Alert>
    </>
  ),
  play: check,
}

export const Inputs: Story = {
  render: () => (
    <>
      <Input label={LONG} helper={LONG} defaultValue={WORD} />
      <Input label="Contraseña" type="password" defaultValue="secret" invalid helper={LONG} />
      <Input label="Cantidad" type="number" stepper defaultValue="3" />
      <Input label="Teléfono" type="tel" prefix="+34" defaultValue="600000000" />
      <Input label="Importe" suffix="EUR" defaultValue="100" helper={LONG} />
    </>
  ),
  play: check,
}

export const Selects: Story = {
  render: () => (
    <>
      <Select label={LONG} helper={LONG} defaultValue="b">
        <option value="a">A</option>
        <option value="b">{LONG}</option>
      </Select>
      <Select label="Error" invalid helper={LONG} defaultValue="a"><option value="a">{WORD}</option></Select>
      <Select label="Deshabilitado" disabled helper={LONG}><option>{LONG}</option></Select>
    </>
  ),
  play: check,
}

export const Textareas: Story = {
  render: () => (
    <>
      <Textarea label={LONG} helper={LONG} counter maxLength={200} defaultValue={WORD} />
      <Textarea label="Error" invalid helper={LONG} />
    </>
  ),
  play: check,
}

export const Choices: Story = {
  render: () => (
    <>
      <Checkbox label={LONG} />
      <Checkbox label={WORD} error />
      <Toggle label={LONG} />
      <RadioGroup legend={LONG} name="r" defaultValue="a" error={LONG}>
        <Radio value="a" label={LONG} />
        <Radio value="b" label={WORD} />
      </RadioGroup>
      <RadioGroup legend="Horizontal" name="h" orientation="horizontal" defaultValue="a">
        <Radio value="a" label={LONG} />
        <Radio value="b" label={LONG} />
      </RadioGroup>
    </>
  ),
  play: check,
}

export const Links: Story = {
  render: () => (
    <>
      <TextLink href="#">{LONG}</TextLink>
      <TextLink href="#" leftIcon={Plus} rightIcon={Plus}>{WORD}</TextLink>
      <p style={{ margin: 0 }}>Texto con <TextLink href="#" inline>{LONG}</TextLink> dentro.</p>
    </>
  ),
  play: check,
}

export const Avatars: Story = {
  render: () => (
    <>
      <AvatarGroup
        max={6}
        avatars={Array.from({ length: 10 }, (_, i) => ({ id: String(i), name: `Persona ${i}` }))}
      />
      <Avatar name="Ana García" size="lg" status="online" />
    </>
  ),
  play: check,
}

export const Tooltips: Story = {
  render: () => (
    <div style={{ paddingTop: 80 }}>
      <Tooltip content={LONG + ' ' + LONG}>
        <Button variant="secondary">Ayuda</Button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('button', { name: 'Ayuda' }))
    const tip = await within(document.body).findByRole('tooltip')
    const r = tip.getBoundingClientRect()
    // The tooltip must never be wider than the viewport.
    await expect(r.width).toBeLessThanOrEqual(window.innerWidth)
  },
}

export const SearchFields: Story = {
  render: () => (
    <>
      <Search label={LONG} defaultValue={WORD} clearLabel="Borrar búsqueda" />
      <Search aria-label="Buscar" placeholder={LONG} />
    </>
  ),
  play: check,
}

export const Banners: Story = {
  render: () => (
    <>
      <Banner status="warning" action={<TextLink size="S" href="#">{LONG}</TextLink>}>{LONG}</Banner>
      <Banner status="brand">{WORD}</Banner>
    </>
  ),
  play: check,
}

export const FileUploaders: Story = {
  render: () => (
    <FileUploader label={LONG} hint={LONG} dropText={LONG} browseText={WORD}>
      <FileUploaderItem name={`${WORD}.jpg`} status="uploading" progress={40} onRemove={() => {}} />
      <FileUploaderItem name={`${WORD}.png`} status="error" error={LONG} onRemove={() => {}} />
    </FileUploader>
  ),
  play: check,
}

/** Block components keep 328px (--layout-content-min) when a flex row squeezes them, and fill a wider container. */
export const BlockMinWidth: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, width: 600 }}>
      <div data-testid="squeezed" style={{ display: 'flex', width: 600 }}>
        <Input label="Campo" />
        <div style={{ flex: '0 0 400px' }} />
      </div>
      <div data-testid="wide" style={{ width: 600 }}>
        <Alert status="info" title="Título">Descripción</Alert>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect((c.getByTestId('squeezed').firstElementChild as HTMLElement).getBoundingClientRect().width).toBe(328)
    await expect((c.getByTestId('wide').firstElementChild as HTMLElement).getBoundingClientRect().width).toBe(600)
  },
}

export const Chips: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, minWidth: 0 }}>
      <Chip defaultSelected>{LONG}</Chip>
      <Chip type="input" onRemove={() => {}}>{WORD}</Chip>
      <Chip type="assist" icon={Plus}>{LONG}</Chip>
    </div>
  ),
  play: check,
}

export const ListItems: Story = {
  render: () => (
    <List>
      <ListItem leading={Plus} supportingText={LONG} meta="99+" trailing={Plus} href="#">{WORD}</ListItem>
      <ListItem leading={Plus} trailing={<Toggle aria-label="Opción" />}>{LONG}</ListItem>
    </List>
  ),
  play: check,
}

export const Bars: Story = {
  render: () => (
    <>
      <TopAppBar
        titleAs="p"
        title={LONG}
        navigation={<IconButton variant="ghost" size="md" aria-label="Volver" icon={Plus} />}
        actions={<><IconButton variant="ghost" size="md" aria-label="Acción 1" icon={Plus} /><IconButton variant="ghost" size="md" aria-label="Acción 2" icon={Plus} /></>}
      />
      {/* Inside a section the header is not a second banner landmark. */}
      <section aria-label="Grande"><TopAppBar titleAs="p" variant="large" title={WORD} /></section>
      <BottomNavigation aria-label="Principal">
        {['Inicio', 'Buscar', 'Avisos', 'Perfil', WORD].map((l, i) => <BottomNavigationItem key={l} label={l} icon={Plus} selected={i === 0} onClick={() => {}} />)}
      </BottomNavigation>
    </>
  ),
  play: check,
}

export const Sliders: Story = {
  render: () => (
    <>
      <Slider label={LONG} defaultValue={40} startIcon={Plus} endIcon={Plus} />
      <Slider aria-label="Discreto" step={10} ticks />
      <RangeSlider label={WORD} defaultValue={[10, 90]} />
    </>
  ),
  play: check,
}

export const Progress: Story = {
  render: () => (
    <>
      <ProgressBar label={LONG} value={40} showValue helperText={WORD} />
      <ProgressBar label="Cargando" />
    </>
  ),
  play: check,
}

export const SegmentedControls: Story = {
  render: () => (
    <SegmentedControl
      aria-label="Vista"
      options={[
        { value: 'a', label: 'Día' },
        { value: 'b', label: 'Semana' },
        { value: 'c', label: WORD },
      ]}
    />
  ),
  play: check,
}

export const TabBars: Story = {
  render: () => (
    <Tabs defaultValue="1">
      <TabList aria-label="Secciones">
        {['1', '2', '3', '4', '5'].map((v) => (
          <Tab key={v} value={v}>{`Sección ${v}`}</Tab>
        ))}
      </TabList>
      <TabPanel value="1">{LONG}</TabPanel>
    </Tabs>
  ),
  play: check,
}

export const Toasts: Story = {
  render: () => (
    <>
      <Toast closeLabel="Cerrar" onClose={() => {}} actionLabel="Deshacer" onAction={() => {}}>{LONG}</Toast>
      <Toast status="danger">{WORD}</Toast>
    </>
  ),
  play: check,
}

export const ContentAndStructure: Story = {
  render: () => (
    <>
      <Divider label={WORD} />
      <Loader label="Cargando" />
      <SkeletonCard label="Cargando" />
      <Card title={WORD} description={LONG} />
      <EmptyState title={WORD} description={LONG} />
      <Accordion>
        <AccordionItem title={WORD} defaultOpen>{LONG}</AccordionItem>
      </Accordion>
      <Breadcrumb aria-label="Ruta" items={[{ label: 'Inicio', href: '#' }, { label: WORD, href: '#' }, { label: LONG }]} />
      <FormField label={WORD} helper={LONG}>
        <input type="date" style={{ minWidth: 0, maxWidth: '100%' }} />
      </FormField>
    </>
  ),
  play: check,
}

export const DataAndNavigation: Story = {
  render: () => (
    <>
      <Pagination page={5} totalPages={10} onPageChange={() => {}} />
      <Stepper steps={['Datos', WORD, 'Confirmación']} current={1} />
      <Table
        caption={WORD}
        columns={[{ key: 'a', header: 'Columna A' }, { key: 'b', header: 'Columna B' }]}
        rows={[{ id: '1', a: LONG, b: WORD }]}
        getRowId={(r) => r.id}
      />
      <Calendar today={new Date(2026, 10, 22)} />
    </>
  ),
  play: check,
}
