import {defineConfig} from 'vite';
import {resolve} from 'node:path';
export default defineConfig({build:{rollupOptions:{input:{main:resolve('index.html'),medical:resolve('case-studies/med-q-dpo.html'),routing:resolve('case-studies/llm-routing.html'),planner:resolve('case-studies/study-planner.html')}}}});
