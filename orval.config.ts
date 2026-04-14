import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    input: 'http://localhost:3000/docs/json',
    output: {
      target: './src/api/generated.ts', // generated file
      client: 'axios',
      clean: false,
    },
  },
});