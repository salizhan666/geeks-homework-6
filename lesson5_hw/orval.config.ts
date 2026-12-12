import { defineConfig } from 'orval';

export default defineConfig({
    petstore: {
        input: './api.yml',
        output: {
            target: './src/shared/api/generated',
            schemas: './src/shared/api/model',
            client: 'react-query',
            formatter: 'prettier',
            baseUrl: { getBaseUrlFromSpecification: true, index: 0 },
        },
    },
});
