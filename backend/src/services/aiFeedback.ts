import axios, { AxiosInstance } from 'axios';

export class AIFeedbackService {
  private client: AxiosInstance;
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY || '';
    this.client = axios.create({
      baseURL: 'https://api.openai.com/v1',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
    });
  }

  async generateFeedback(userText: string, scenario: string): Promise<any> {
    try {
      const response = await this.client.post('/chat/completions', {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are an English language teacher providing feedback on student responses in a ${scenario} scenario. Provide feedback in JSON format with keys: grammar (0-100), vocabulary (0-100), fluency (0-100), confidence (0-100), suggestions (array of strings), and a corrected_response (string).`,
          },
          {
            role: 'user',
            content: `Please analyze this response and provide feedback: "${userText}"`,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      const content = response.data.choices[0].message.content;
      const feedback = JSON.parse(content);

      return {
        grammar: feedback.grammar,
        vocabulary: feedback.vocabulary,
        fluency: feedback.fluency,
        confidence: feedback.confidence,
        suggestions: feedback.suggestions,
        correctedResponse: feedback.corrected_response,
        overallScore: Math.round(
          (feedback.grammar + feedback.vocabulary + feedback.fluency + feedback.confidence) / 4
        ),
      };
    } catch (error) {
      console.error('AI feedback error:', error);
      throw error;
    }
  }

  async generateAIResponse(userMessage: string, scenario: string, conversationHistory: any[]): Promise<string> {
    try {
      const systemPrompt = this.getSystemPrompt(scenario);
      const messages = [
        { role: 'system', content: systemPrompt },
        ...conversationHistory,
        { role: 'user', content: userMessage },
      ];

      const response = await this.client.post('/chat/completions', {
        model: 'gpt-3.5-turbo',
        messages,
        temperature: 0.7,
        max_tokens: 150,
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('AI response generation error:', error);
      throw error;
    }
  }

  private getSystemPrompt(scenario: string): string {
    const prompts: Record<string, string> = {
      job_interview: 'You are a hiring manager conducting a job interview for a software engineer position. Ask relevant questions and provide feedback on the candidate\'s responses.',
      restaurant: 'You are a restaurant waiter. The user is ordering food. Respond naturally and help them place their order.',
      hotel: 'You are a hotel receptionist. Help the user check in, answer questions about the hotel, and provide information about amenities.',
      customer_service: 'You are a customer service representative. Help resolve the customer\'s issues professionally and courteously.',
    };

    return prompts[scenario] || 'You are an English conversation partner. Engage in natural conversation to help the user practice English.';
  }

  async calculateFluencyScore(
    duration: number,
    wordsSpoken: number,
    pauseCount: number,
    vocabularyUniqueness: number,
    grammarScore: number
  ): Promise<number> {
    // Speech rate (words per minute)
    const speechRate = Math.min((wordsSpoken / (duration / 60)) / 150, 1); // 150 WPM is target

    // Pause frequency (lower is better)
    const pauseScore = Math.max(1 - pauseCount / (duration / 30), 0); // 1 pause per 30 seconds is target

    // Vocabulary diversity (0-1)
    const vocabScore = Math.min(vocabularyUniqueness / 100, 1);

    // Grammar score is already 0-100
    const grammar = grammarScore / 100;

    // Weighted average
    const fluencyScore =
      speechRate * 0.25 + pauseScore * 0.25 + vocabScore * 0.25 + grammar * 0.25;

    return Math.round(fluencyScore * 100);
  }
}

export const aiFeedbackService = new AIFeedbackService();
