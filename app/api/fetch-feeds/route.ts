import { NextRequest, NextResponse } from 'next/server';
import { Competitor, FeedItem } from '@/types';

function parseRSS(xml: string, competitor: Competitor): FeedItem[] {
  const items: FeedItem[] = [];
  const itemMatches = xml.match(/<item>([\s\S]*?)<\/item>/g) || [];

  for (const item of itemMatches.slice(0, 5)) {
    const title = item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>|<title>(.*?)<\/title>/)?.[1] ?? 'No title';
    const link = item.match(/<link>(.*?)<\/link>|<guid>(.*?)<\/guid>/)?.[1] ?? '#';
    const pubDate = item.match(/<pubDate>(.*?)<\/pubDate>/)?.[1] ?? new Date().toISOString();
    const desc = item.match(/<description><!\[CDATA\[([\s\S]*?)\]\]><\/description>|<description>([\s\S]*?)<\/description>/)?.[1]
      ?.replace(/<[^>]+>/g, '').trim().slice(0, 200) ?? '';

    items.push({
      title: title.replace(/<[^>]+>/g, '').trim(),
      link: link.trim(),
      pubDate,
      description: desc,
      competitor: competitor.name,
      competitorColor: competitor.color,
    });
  }
  return items;
}

export async function POST(req: NextRequest) {
  const { competitors }: { competitors: Competitor[] } = await req.json();
  const results: FeedItem[] = [];

  await Promise.allSettled(
    competitors.map(async (comp) => {
      try {
        const res = await fetch(comp.feedUrl, {
          headers: { 'User-Agent': 'PO Toolkit Competitor Monitor' },
          signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) return;
        const xml = await res.text();
        results.push(...parseRSS(xml, comp));
      } catch {
        // Skip silently — RSS feeds can be flaky
      }
    })
  );

  // Sort by date, newest first
  results.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
  return NextResponse.json(results);
}
