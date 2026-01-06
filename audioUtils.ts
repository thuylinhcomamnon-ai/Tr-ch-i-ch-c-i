
import { GoogleGenAI, Modality } from "@google/genai";

function decodeBase64(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

let audioContext: AudioContext | null = null;

export async function speakVietnamese(text: string): Promise<void> {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }

    if (audioContext.state === 'suspended') {
      await audioContext.resume();
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Tối ưu hóa prompt để AI hiểu ngữ cảnh là dạy trẻ em tập nói
    const prompt = text.length === 1 
      ? `Bạn là một cô giáo mầm non Việt Nam có giọng nói cực kỳ ngọt ngào, dịu dàng và truyền cảm. Hãy phát âm chữ cái "${text}" một cách trìu mến, chậm rãi để bé bắt chước theo.`
      : `Bạn là cô giáo mầm non với giọng nữ Việt Nam ấm áp. Hãy đọc từ "${text}" thật rõ ràng, đầy yêu thương cho bé nghe nhé.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ 
        parts: [{ text: prompt }] 
      }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            // 'Kore' là giọng nữ tiêu chuẩn, kết hợp với prompt sẽ tạo ra sắc thái ngọt ngào
            prebuiltVoiceConfig: { voiceName: 'Kore' }, 
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    
    if (base64Audio) {
      const audioData = decodeBase64(base64Audio);
      const audioBuffer = await decodeAudioData(audioData, audioContext, 24000, 1);
      
      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);
      source.start();
    }
  } catch (error) {
    console.error("Lỗi phát âm tiếng Việt:", error);
    // Fallback nếu API có vấn đề
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.pitch = 1.2; // Tăng cao độ một chút để giống giọng nữ ngọt ngào hơn
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  }
}
