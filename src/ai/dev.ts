import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-customer-feedback.ts';
import '@/ai/flows/generate-dish-descriptions.ts';
import '@/ai/flows/generate-menu-suggestions.ts';