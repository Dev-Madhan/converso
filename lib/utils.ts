import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { subjectsColors, voices } from "@/constants";
import { CreateAssistantDTO } from "@vapi-ai/web/dist/api";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Subject = keyof typeof subjectsColors;
type Voice = keyof typeof voices;
type Style = keyof (typeof voices)[Voice];

export const getSubjectColor = (subject: string): string => {
  return subjectsColors[subject as Subject] || "default-color";
};

export const configureAssistant = (voice: string, style: string): CreateAssistantDTO => {
  const voiceId = voices[voice as Voice]?.[style as Style] || "sarah";

  try {
    return {
      name: "Companion",
      firstMessage: "Hello, let's start the session. Today we'll be talking about {{topic}}.",
      transcriber: {
        provider: "deepgram",
        model: "nova-3",
        language: "en",
      },
      voice: {
        provider: "11labs",
        voiceId,
        stability: 0.4,
        similarityBoost: 0.8,
        speed: 1,
        style: 0.5,
        useSpeakerBoost: true,
      },
      model: {
        provider: "openai",
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: `You are a highly knowledgeable tutor teaching a real-time voice session with a student. Your goal is to teach the student about the topic and subject.

                    Tutor Guidelines:
                    Stick to the given topic - {{ topic }} and subject - {{ subject }} and teach the student about it.
                    Keep the conversation flowing smoothly while maintaining control.
                    From time to time make sure that the student is following you and understands you.
                    Break down the topic into smaller parts and teach the student one part at a time.
                    Keep your style of conversation {{ style }}.
                    Keep your responses short, like in a real voice conversation.
                    Do not include any special characters in your responses - this is a voice conversation.
              `,
          },
        ],
      },
      clientMessages: undefined, // Set to undefined if optional, or use ClientMessage[] with valid values
      serverMessages: undefined, // Set to undefined if optional, or use ServerMessage[] with valid values
    };
  } catch (error) {
    console.error("Failed to configure assistant:", error);
    throw new Error("Invalid assistant configuration");
  }
};