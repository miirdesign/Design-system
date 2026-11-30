import type { Preview } from '@storybook/react-vite'
import '../src/tokens/index.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    a11y: { test: 'error' },
    // "Code" tab in each story's addon panel, showing the JSX for that story.
    // `dynamic` renders the component with its current args instead of the story object.
    docs: { codePanel: true, source: { type: 'dynamic' } },
  },
  globalTypes: {
    theme: {
      description: 'Color mode',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      document.documentElement.setAttribute('data-theme', context.globals.theme ?? 'light')
      return Story()
    },
  ],
}

export default preview
