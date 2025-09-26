import { config } from 'dotenv';
config();

import '@/ai/flows/generate-mitigation-steps.ts';
import '@/ai/flows/prioritize-incident.ts';
import '@/ai/flows/summarize-complaint.ts';