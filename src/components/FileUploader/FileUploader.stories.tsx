import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { FileUploader, FileUploaderItem } from './FileUploader'

const meta = {
  title: 'Components/FileUploader',
  component: FileUploader,
  // Docs: FileUploader.mdx (español) y FileUploader.en.mdx (inglés); autodocs duplicaría la página.
  args: {
    label: 'Fotos del producto',
    hint: 'PNG o JPG, hasta 5 MB',
    dropText: 'Arrastra archivos aquí o',
    browseText: 'examina',
    accept: 'image/png,image/jpeg',
    multiple: true,
    onFilesChange: fn(),
  },
  argTypes: {
    label: { control: 'text', description: 'Visible label; names the file input.' },
    hint: { control: 'text', description: 'Accepted formats and size limit.' },
    dropText: { control: 'text', description: 'Text before the "browse" word.' },
    browseText: { control: 'text', description: 'The "browse" word, styled as a link.' },
    accept: { control: 'text', description: 'Native accept attribute.' },
    multiple: { control: 'boolean', description: 'Allows choosing several files.' },
    disabled: { control: 'boolean', description: 'Disables the zone.' },
    onFilesChange: { action: 'files', description: 'Called with the chosen or dropped files.' },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 400 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FileUploader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Disabled: Story = { args: { disabled: true } }

export const WithFiles: Story = {
  render: (args) => (
    <FileUploader {...args}>
      <FileUploaderItem name="rutina-manana.jpg" status="uploading" progress={60} uploadingLabel="Subiendo…" onRemove={fn()} removeLabel="Quitar" />
      <FileUploaderItem name="crema-noche.png" status="complete" size={1258291} onRemove={fn()} removeLabel="Quitar" />
      <FileUploaderItem name="foto-grande.jpg" status="error" error="El archivo supera los 5 MB" onRemove={fn()} removeLabel="Quitar" />
    </FileUploader>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('progressbar', { name: 'Subiendo… 60%' })).toHaveAttribute('aria-valuenow', '60')
    await expect(canvas.getByText('1.2 MB')).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: 'Quitar foto-grande.jpg' })).toBeInTheDocument()
  },
}

function UploaderDemo(props: Partial<React.ComponentProps<typeof FileUploader>>) {
  const [files, setFiles] = useState<File[]>([])
  return (
    <FileUploader
      label="Fotos del producto"
      hint="PNG o JPG, hasta 5 MB"
      dropText="Arrastra archivos aquí o"
      browseText="examina"
      multiple
      {...props}
      onFilesChange={(added) => setFiles((prev) => [...prev, ...added])}
    >
      {files.map((file) => (
        <FileUploaderItem
          key={file.name}
          name={file.name}
          size={file.size}
          status="complete"
          removeLabel="Quitar"
          onRemove={() => setFiles((prev) => prev.filter((f) => f !== file))}
        />
      ))}
    </FileUploader>
  )
}

export const ChooseAndRemove: Story = {
  render: () => <UploaderDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText('Fotos del producto')
    await expect(input).toHaveAccessibleDescription('PNG o JPG, hasta 5 MB')
    await userEvent.upload(input, new File(['x'.repeat(2048)], 'serum.png', { type: 'image/png' }))
    await expect(canvas.getByText('serum.png')).toBeInTheDocument()
    await expect(canvas.getByText('2.0 KB')).toBeInTheDocument()
    await userEvent.click(canvas.getByRole('button', { name: 'Quitar serum.png' }))
    await expect(canvas.queryByText('serum.png')).not.toBeInTheDocument()
  },
}
