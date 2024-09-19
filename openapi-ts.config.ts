import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  client: '@hey-api/client-fetch',
  input: 'schema.yml',
  output: {
    path: './utils/api',
  },
  types: {
    dates: 'types+transform',
    enums: 'javascript',
  },
});