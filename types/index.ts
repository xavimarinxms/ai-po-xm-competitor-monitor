export interface Competitor {
  id: string;
  name: string;
  logo: string;
  feedUrl: string;
  color: string;
}

export interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  competitor: string;
  competitorColor: string;
}
