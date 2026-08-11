'use client';

import { FeedItem } from '@/types';

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  return `${days}d ago`;
}

export default function FeedCard({ item }: { item: FeedItem }) {
  return (
    <a href={item.link} target="_blank" rel="noopener noreferrer"
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow group">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
          style={{ backgroundColor: item.competitorColor }}>
          {item.competitor[0]}
        </span>
        <span className="text-xs font-medium text-gray-500">{item.competitor}</span>
        <span className="text-gray-300">·</span>
        <span className="text-xs text-gray-400">{timeAgo(item.pubDate)}</span>
      </div>
      <h3 className="text-sm font-semibold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors leading-snug">
        {item.title}
      </h3>
      {item.description && (
        <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{item.description}</p>
      )}
    </a>
  );
}
