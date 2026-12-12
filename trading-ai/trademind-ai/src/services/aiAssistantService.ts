import {APP_CONFIG} from '@/config';
import {AI_KNOWLEDGE_BASE} from '@/data/assistantData';
import type {ChatMessage} from '@/types';

const EDUCATIONAL_DISCLAIMER =
  'Educational Notice: This explanation is for learning purposes only and does not constitute personalized financial advice or a buy/sell recommendation.';

/**
 * Generates an educational AI response.
 * When `VITE_AI_API_ENDPOINT` is configured, this adapter forwards the prompt to a
 * secure server-side proxy endpoint (never exposing secret API keys in the browser).
 * Otherwise, it falls back cleanly to the labelled Demo Educational Engine.
 */
export async function askEducationalAssistant(prompt: string): Promise<ChatMessage> {
  const cleanPrompt = prompt.trim();

  if (APP_CONFIG.aiApiEndpoint) {
    try {
      const response = await fetch(APP_CONFIG.aiApiEndpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({prompt: cleanPrompt}),
      });

      if (response.ok) {
        const data = (await response.json()) as {
          answer?: string;
          topicTag?: string;
          keyPoints?: string[];
          formula?: string;
        };

        return {
          id: `msg-${Date.now()}`,
          sender: 'assistant',
          content: data.answer || 'No response received from server endpoint.',
          topicTag: data.topicTag || 'AI Education',
          keyPoints: data.keyPoints,
          formula: data.formula,
          timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
          isDemo: false,
        };
      }
    } catch {
      // Fall back gracefully to local educational demo response
    }
  }

  // Simulated latency for natural conversational pacing
  await new Promise((resolve) => setTimeout(resolve, 420));

  const lowered = cleanPrompt.toLowerCase();

  // Guardrail against requests asking for personalized financial advice or guaranteed picks
  if (
    lowered.includes('what stock should i buy') ||
    lowered.includes('which stock will go up') ||
    lowered.includes('guaranteed') ||
    lowered.includes('signal to buy')
  ) {
    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      topicTag: 'Educational Guardrail',
      content: `I cannot recommend specific stocks to buy or provide guaranteed trading signals. Instead, I can walk you through how traders evaluate market structure, volume confirmation, and position risk before making their own independent study decisions. ${EDUCATIONAL_DISCLAIMER}`,
      keyPoints: [
        'Check whether the stock is in a clear higher-timeframe trend.',
        'Define your invalidation stop-loss level before sizing shares.',
        'Verify at least a 1:2 risk-to-reward ratio in the Trading Simulator.',
      ],
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
      isDemo: true,
    };
  }

  let bestMatch = AI_KNOWLEDGE_BASE[0];
  let highestScore = 0;

  for (const topic of AI_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (lowered.includes(kw)) {
        score += kw.length > 5 ? 2 : 1;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = topic;
    }
  }

  if (highestScore === 0) {
    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      topicTag: 'Demo Study Guide',
      content: `Great question about "${cleanPrompt}". In share trading education, we break concepts down into three pillars: (1) Market Mechanics (how bids, asks, and liquidity work), (2) Chart & Fundamental Context, and (3) Risk Management (sizing trades so losses stay small). Ask about candlestick patterns, RSI/MACD, position sizing, or order types for a focused walkthrough.`,
      keyPoints: [
        'Start with clear market structure before layering indicators.',
        'Cap risk per simulated trade at 1%–2% of virtual equity.',
        'Practice executing limit and market orders inside the Trading Simulator.',
      ],
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
      isDemo: true,
    };
  }

  return {
    id: `msg-${Date.now()}`,
    sender: 'assistant',
    topicTag: `${bestMatch.topicTag} (Demo)`,
    content: `${bestMatch.title}: ${bestMatch.explanation}`,
    keyPoints: bestMatch.keyPoints,
    formula: bestMatch.formula,
    timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
    isDemo: true,
  };
}
