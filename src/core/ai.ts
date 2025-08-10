import OpenAI from 'openai';
import { ChatParams } from '@/types/ai';

// 单例模式
export class OpenAIService {
    private static instance: OpenAIService;
    private openai: OpenAI;

    private constructor() {
        this.openai = new OpenAI({
            apiKey: process.env.API_KEY || '',
            baseURL: process.env.API_BASE_URL || 'https://ark.cn-beijing.volces.com/api/v3',
        });
    }

    public static getInstance(): OpenAIService {
        if (!OpenAIService.instance) {
            OpenAIService.instance = new OpenAIService();
        }
        return OpenAIService.instance;
    }

    public async chat(params: ChatParams) {
        const { model = "doubao-seed-1-6-flash-250715", prompt, thinking = false, ...otherParams } = params

        const response = await this.openai.chat.completions.create({
            messages: [
                {
                    role: 'user',
                    content: prompt,
                },
            ],
            model,
            // @ts-expect-error
            thinking: {
                type: thinking ? "enabled" : "disabled"
            },
            ...otherParams
        });

        return response.choices[0].message;
    }
}
