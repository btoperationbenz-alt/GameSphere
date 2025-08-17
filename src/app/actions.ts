"use server";

import { z } from "zod";
import { personalizedGameRecommendations } from "@/ai/flows/personalized-game-recommendations";

const schema = z.object({
  preferences: z.string().min(10, { message: "Please describe your preferences in more detail (at least 10 characters)." }),
  browsingHistory: z.string().min(10, { message: "Please describe your browsing history in more detail (at least 10 characters)." }),
});

export type RecommendationState = {
  message?: string | null;
  recommendations?: string | null;
  errors?: {
    preferences?: string[];
    browsingHistory?: string[];
  };
}

export async function getRecommendations(
  prevState: RecommendationState, 
  formData: FormData
): Promise<RecommendationState> {
  const parsed = schema.safeParse({
    preferences: formData.get('preferences'),
    browsingHistory: formData.get('browsingHistory'),
  });

  if (!parsed.success) {
    return {
      message: "Invalid form data.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await personalizedGameRecommendations(parsed.data);
    return { 
      message: "Success",
      recommendations: result.recommendations,
    };
  } catch (e) {
    console.error(e);
    return { 
      message: "AI failed to generate recommendations. Please try again later.",
    };
  }
}
