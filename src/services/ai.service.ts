import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

export class AIService {
    private openai: OpenAI | null = null;

    constructor() {
        if (process.env.OPENAI_API_KEY) {
            this.openai = new OpenAI({
                apiKey: process.env.OPENAI_API_KEY,
            });
        }
    }

    async generateScript(prompt: string, trendData: any): Promise<string> {
        console.log('Generating script with LLM...');

        if (!this.openai) {
            console.warn('OPENAI_API_KEY not found, returning mock script');
            return `Mock script for: ${prompt}. Trends noticed: ${JSON.stringify(trendData)}`;
        }

        const response = await this.openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [
                {
                    role: 'system',
                    content: 'You are an expert video scriptwriter. Create viral scripts based on trends.',
                },
                {
                    role: 'user',
                    content: `Prompt: ${prompt}\nTrend Data: ${JSON.stringify(trendData)}`,
                },
            ],
        });

        return response.choices[0].message.content || 'Failed to generate script';
    }
}

export const aiService = new AIService();
