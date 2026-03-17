import type { StorybookConfig } from '@storybook/web-components-webpack5';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.ts'],

  framework: {
    name: '@storybook/web-components-webpack5',
    options: {},
  },

  docs: {
    autodocs: true,
  },
};

export default config;