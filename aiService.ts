const fallbackReplies = [
  "That's interesting! Tell me more about it.",
  'Got it. What would you like to do next?',
  'Thanks for sharing that. How are you feeling about it?',
  'Good thinking. Starting small and building from there usually works well.',
];

/**
 * Stand-in for a real AI call. Replace the body with a request to YOUR backend,
 * which then calls the AI provider. Never put an API key inside the app itself.
 */
export async function getAiReply(userMessage: string): Promise<string> {
  // Simulate network latency so the "AI is typing…" state is visible.
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));

  const text = userMessage.toLowerCase();
  if (/\b(hi|hello|hey)\b/.test(text)) {
    return "Hi there! Nice to meet you. What's on your mind?";
  }
  if (text.includes('?')) {
    return "Great question. I'm a demo bot for now, but a real model would answer this properly.";
  }
  return fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
}
