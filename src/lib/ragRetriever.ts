import knowledgeRaw from '../data/knowledgeBase.json';
import type { KnowledgeChunk, QueryModule } from '../types';

export const KNOWLEDGE_BASE: KnowledgeChunk[] = knowledgeRaw as KnowledgeChunk[];

export interface RetrievedKnowledge {
  chunk: KnowledgeChunk;
  score: number;
}

export function retrieveKnowledge(
  query: string,
  targetModule?: QueryModule,
  limit = 2,
): RetrievedKnowledge[] {
  const normalized = query
    .toLowerCase()
    .replace(/[.,?!;:"'()[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!normalized && !targetModule) return [];

  const tokens = normalized.split(' ').filter((t) => t.length >= 3);

  const scored = KNOWLEDGE_BASE.map((chunk) => {
    let score = 0;

    if (targetModule && chunk.module === targetModule) {
      score += 6;
    }

    for (const kw of chunk.keywords) {
      const k = kw.toLowerCase();
      if (normalized.includes(k)) {
        score += k.includes(' ') || k.length >= 7 ? 5 : 3;
      }
    }

    // Light token overlap against bilingual titles/content for phrasing variations
    const haystack = `${chunk.title.en} ${chunk.title.te} ${chunk.content.en} ${chunk.content.te}`.toLowerCase();
    for (const token of tokens) {
      if (haystack.includes(token)) {
        score += 1;
      }
    }

    return { chunk, score };
  })
    .filter((item) => item.score >= 3)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit);
}
