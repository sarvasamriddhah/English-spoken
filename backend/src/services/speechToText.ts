import axios, { AxiosInstance } from 'axios';

export class SpeechToTextService {
  private client: AxiosInstance;
  private apiKey: string;
  private projectId: string;

  constructor() {
    this.apiKey = process.env.GOOGLE_CLOUD_API_KEY || '';
    this.projectId = process.env.GOOGLE_CLOUD_PROJECT_ID || '';
    this.client = axios.create({
      baseURL: 'https://speech.googleapis.com/v1',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async transcribeAudio(audioContent: Buffer): Promise<any> {
    try {
      const response = await this.client.post(
        `/speech:recognize?key=${this.apiKey}`,
        {
          config: {
            encoding: 'LINEAR16',
            sampleRateHertz: 16000,
            languageCode: 'en-US',
            enableAutomaticPunctuation: true,
          },
          audio: {
            content: audioContent.toString('base64'),
          },
        }
      );

      return {
        transcript:
          response.data.results?.[0]?.alternatives?.[0]?.transcript || '',
        confidence:
          response.data.results?.[0]?.alternatives?.[0]?.confidence || 0,
      };
    } catch (error) {
      console.error('Speech-to-text error:', error);
      throw error;
    }
  }

  async analyzePromeunciation(audioContent: Buffer, expectedText: string): Promise<any> {
    try {
      const transcription = await this.transcribeAudio(audioContent);

      // Basic pronunciation analysis
      return {
        transcript: transcription.transcript,
        confidence: transcription.confidence,
        accuracy: this.calculateAccuracy(transcription.transcript, expectedText),
        suggestions: this.generateSuggestions(transcription.confidence),
      };
    } catch (error) {
      console.error('Pronunciation analysis error:', error);
      throw error;
    }
  }

  private calculateAccuracy(transcript: string, expected: string): number {
    const transWords = transcript.toLowerCase().split(' ');
    const expectedWords = expected.toLowerCase().split(' ');

    let matches = 0;
    for (let i = 0; i < Math.min(transWords.length, expectedWords.length); i++) {
      if (transWords[i] === expectedWords[i]) matches++;
    }

    return (matches / expectedWords.length) * 100;
  }

  private generateSuggestions(confidence: number): string[] {
    const suggestions: string[] = [];

    if (confidence < 0.7) {
      suggestions.push('Try speaking more clearly and slowly');
      suggestions.push('Ensure good pronunciation of each word');
    } else if (confidence < 0.85) {
      suggestions.push('Good! Try to speak a bit louder');
      suggestions.push('Focus on word stress and intonation');
    } else {
      suggestions.push('Excellent pronunciation!');
    }

    return suggestions;
  }
}

export const speechToTextService = new SpeechToTextService();
