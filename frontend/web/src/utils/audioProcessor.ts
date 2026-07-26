export class AudioProcessor {
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];
  private stream: MediaStream | null = null;

  async startRecording(stream: MediaStream): Promise<void> {
    this.stream = stream;
    this.audioChunks = [];

    this.mediaRecorder = new MediaRecorder(stream, {
      mimeType: 'audio/webm;codecs=opus',
    });

    this.mediaRecorder.ondataavailable = (event) => {
      this.audioChunks.push(event.data);
    };

    this.mediaRecorder.start();
  }

  stopRecording(): Promise<Blob> {
    return new Promise((resolve) => {
      if (!this.mediaRecorder) {
        resolve(new Blob());
        return;
      }

      this.mediaRecorder.onstop = () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
        resolve(audioBlob);
        this.audioChunks = [];
      };

      this.mediaRecorder.stop();
    });
  }

  async analyzeAudio(audioBlob: Blob): Promise<any> {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const arrayBuffer = await audioBlob.arrayBuffer();
    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

    const rawData = audioBuffer.getChannelData(0);
    const samples = rawData.length;
    let sum = 0;

    // Calculate RMS for volume level
    for (let i = 0; i < samples; i++) {
      sum += rawData[i] * rawData[i];
    }

    const rms = Math.sqrt(sum / samples);
    const db = 20 * Math.log10(Math.max(rms, 0.001));

    // Detect pauses (low energy frames)
    const frameSize = audioContext.sampleRate * 0.1; // 100ms frames
    const frames = Math.ceil(samples / frameSize);
    let pauseCount = 0;

    for (let i = 0; i < frames; i++) {
      const start = i * frameSize;
      const end = Math.min(start + frameSize, samples);
      let frameEnergy = 0;

      for (let j = start; j < end; j++) {
        frameEnergy += rawData[j] * rawData[j];
      }

      if (frameEnergy < 0.001) {
        pauseCount++;
      }
    }

    return {
      duration: audioBuffer.duration,
      volumeDb: db,
      pauseCount,
      averageVolume: rms,
    };
  }
}
