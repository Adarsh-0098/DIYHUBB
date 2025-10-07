'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-uploaded-furniture.ts';
import '@/ai/flows/chatbot.ts';
