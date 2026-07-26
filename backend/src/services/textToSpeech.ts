import axios, { AxiosInstance } from 'axios';

export class TextToSpeechService {
  private client: AxiosInstance;
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.GOOGLE_CLOUD_API_KEY || '';
    this.client = axios.create({
      baseURL: 'https://texttospeech.googleapis.com/v1',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async synthesizeText(text: string, language: string = 'en-US'): Promise<string> {
    try {
      const response = await this.client.post(
        `/text:synthesize?key=${this.apiKey}`,
        {
          input: { text },
          voice: {
            languageCode: language,
            name: `${language}-Neural2-A`,
            ssmlGender: 'NEUTRAL',
          },
          audioConfig: {
            audioEncoding: 'MP3',
            pitch: 0.0,
            speakingRate: 1.0,
          },
        }
      );

      return response.data.audioContent;
    } catch (error) {
      console.error('Text-to-speech error:', error);
      throw error;
    }
  }

  async synthesizeVocabulary(
    word: string,
    definition: string,
    example: string
  ): Promise<{ wordAudio: string; exampleAudio: string }> {
    try {
      const wordAudio = await this.synthesizeText(word);
      const exampleAudio = await this.synthesizeText(example);

      return { wordAudio, exampleAudio };
    } catch (error) {
      console.error('Error synthesizing vocabulary:', error);
      throw error;
    }
  }
}

export const textToSpeechService = new TextToSpeechService();
