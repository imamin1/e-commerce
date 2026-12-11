export type AssistantRole = "user" | "assistant";

export interface AssistantMessage {
  id: string;
  role: AssistantRole;
  content: string;
  createdAt: string;
}

/**
 * Register the Kompyar backend adapter here once its endpoint and payload
 * contract are available. No endpoint or response format is assumed here.
 */
export interface AssistantService {
  sendMessage(
    conversation: readonly AssistantMessage[],
    signal: AbortSignal,
  ): Promise<string>;
}

let configuredService: AssistantService | null = null;

export function configureAssistantService(
  service: AssistantService,
): () => void {
  configuredService = service;
  return () => {
    if (configuredService === service) configuredService = null;
  };
}

export async function sendAssistantMessage(
  conversation: readonly AssistantMessage[],
  signal: AbortSignal,
): Promise<string> {
  if (!configuredService) {
    throw new Error(
      "دستیار هنوز به سرویس گفت‌وگوی campyar متصل نشده است.",
    );
  }

  const response = await configuredService.sendMessage(conversation, signal);
  const normalizedResponse = response.trim();
  if (!normalizedResponse) {
    throw new Error("پاسخ دستیار خالی بود. دوباره تلاش کنید.");
  }

  return normalizedResponse;
}
