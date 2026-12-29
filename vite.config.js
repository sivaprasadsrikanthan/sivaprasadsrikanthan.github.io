import {defineConfig} from 'vite';
import {resolve} from 'node:path';
export default defineConfig({build:{rollupOptions:{input:{main:resolve('index.html'),medical:resolve('case-studies/med-q-dpo.html'),routing:resolve('case-studies/llm-routing.html'),planner:resolve('case-studies/study-planner.html'),marketplace:resolve('case-studies/distributed-resource-marketplace.html'),summarizer:resolve('case-studies/research-paper-summarizer.html'),student:resolve('case-studies/student-management-system.html')}}}});
