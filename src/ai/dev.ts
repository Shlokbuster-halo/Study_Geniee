import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-document.ts';
import '@/ai/flows/generate-quiz.ts';
import '@/ai/flows/personalized-study-plan.ts';
import '@/ai/flows/ai-tutor.ts';