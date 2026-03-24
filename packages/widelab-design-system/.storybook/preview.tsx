import React from 'react';
import type { Preview } from '@storybook/react-vite';

import '../src/styles/index.css';

const globalTypesDecorator = (Story, context) => {
  const theme = context.globals.theme;
  return <div className={theme}>{Story()}</div>;
};

const preview: Preview = {
  decorators: [globalTypesDecorator],

  globalTypes: {
    theme: {
      description: 'Toggle theme',
      defaultValue: '',
      toolbar: {
        title: 'Theme',
        icon: 'user',
        items: [
          { value: '', right: 'WDS Light theme', title: 'Light' },
          { value: 'dark', right: 'WDS Dark theme', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Dev Guide',
          'Typography',
          'Components',
          'Helper Components',
          '*',
          'Components (Deprecated)',
        ],
        method: 'alphabetical',
      },
    },
  },
};

export default preview;
