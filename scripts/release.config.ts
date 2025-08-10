import { defineConfig } from '@rslib/core';

export default defineConfig({
  lib: [
    {
      format: 'cjs',
      syntax: ['node 18'],
      bundle: true,
      autoExternal: {
        dependencies: false
      },
    },
  ],
  output: {
    target: 'node',
  }
});
