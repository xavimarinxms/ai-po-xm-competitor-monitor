'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import FeedCard from '@/components/FeedCard';
import { FeedItem } from '@/types';
import { DEFAULT_COMPETITORS, SAMPLE_FEED_ITEMS } from '@/lib/competitors';

export default function DemoPage() {
  return (
    <Suspense fallback={null}>
      <DemoPageInner />
    </Suspense>
  );
}

function DemoPageInner() {
  const embed = useSearchParams().get('embed') === '1';
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const loadSample = () => {
    setItems(SAMPLE_FEED_ITEMS);
    setLoaded(true);
    setActiveFilter('All');
  };

  const fetchLive = async () => {
    setLoading(true); setLoaded(false);
    try {
      const res = await fetch('/api/fetch-feeds', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ competitors: DEFAULT_COMPETITORS }),
      });
      const data: FeedItem[] = await res.json();
      setItems(data.length ? data : SAMPLE_FEED_ITEMS);
      setLoaded(true);
    } catch {
      setItems(SAMPLE_FEED_ITEMS); setLoaded(true);
    } finally { setLoading(false); }
  };

  const competitors = ['All', ...DEFAULT_COMPETITORS.map(c => c.name)];
  const filtered = activeFilter === 'All' ? items : items.filter(i => i.competitor === activeFilter);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {!embed && <nav className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md bg-brand-500 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 1a7 7 0 100 14A7 7 0 008 1zM2 8a6 6 0 1112 0A6 6 0 012 8z" fill="white"/><path d="M8 4v4l3 2" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </div>
            <span className="text-sm font-semibold text-gray-900">Competitor Monitor</span>
            <span className="hidden sm:inline text-xs text-gray-500">by <a href="https://xavimarin.net" target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 transition-colors">Xavi Marín</a></span>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://ai-po-xavi-marin-suite.vercel.app" target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg px-3 py-1.5 transition-colors">← AI PO Suite</a>
            <Link href="/" className="text-xs font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg px-3 py-1.5 transition-colors">← Home</Link>
          </div>
        </div>
      </nav>}

      <div className="bg-blue-50 border-b border-blue-100 px-4 py-2.5 text-center text-xs text-blue-700 font-medium">
        Demo mode — tracking Linear, Notion, Figma, and Vercel via public RSS feeds · No API keys required
      </div>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-10">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Competitor Monitor</h1>
            <p className="text-sm text-gray-500">Latest updates from competitor blogs and changelogs.</p>
          </div>
          <div className="flex items-center gap-2" data-tour="input">
            <button onClick={loadSample} data-tour="sample"
              className="text-xs font-medium text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-300 rounded-lg px-3.5 py-2 transition-colors">
              ✨ Sample data
            </button>
            <button onClick={fetchLive} disabled={loading} data-tour="run"
              className="text-xs font-semibold text-white bg-brand-500 hover:bg-brand-600 rounded-lg px-3.5 py-2 transition-colors disabled:opacity-40 flex items-center gap-2">
              {loading ? <><svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/></svg>Fetching…</> : '↻ Fetch live feeds'}
            </button>
          </div>
        </div>

        {loaded && (
          <>
            {/* Filter tabs */}
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              {competitors.map(c => (
                <button key={c} onClick={() => setActiveFilter(c)}
                  className={`text-xs font-medium rounded-full px-3 py-1.5 border transition-colors ${activeFilter === c ? 'bg-brand-500 text-white border-brand-500' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}>
                  {c}
                </button>
              ))}
            </div>
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-sm text-gray-400">No items for this filter.</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-tour="results">
                {filtered.map((item, i) => <FeedCard key={i} item={item} />)}
              </div>
            )}
          </>
        )}

        {!loaded && !loading && (
          <div className="bg-white rounded-xl border border-gray-200 border-dashed p-16 text-center">
            <p className="text-sm text-gray-400 mb-2">No data loaded yet</p>
            <p className="text-xs text-gray-300">Click "Sample data" or "Fetch live feeds" to start</p>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-200 bg-white mt-16">
        <div className="max-w-5xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <span>Built by <a href="https://xavimarin.net" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition-colors">Xavi Marín</a> · No data stored on our servers</span>
          <span>PO Toolkit #2 of 12</span>
        </div>
      </footer>
    </div>
  );
}
