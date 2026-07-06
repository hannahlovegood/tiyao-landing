export interface FeaturedStory {
  /** e.g. "Jul 06 | AI" — rendered with gradient-text */
  date: string;
  title: string;
  desc: string;
  href: string;
  /** local path under /public, e.g. "/images/featured-001.jpg" */
  image: string;
  alt: string;
  /** "Sponsored" label instead of the Subscribe button */
  sponsored?: boolean;
}

export interface StoryCard {
  /** e.g. "Jul 06 | Infosec" */
  dateLine: string;
  title: string;
  href: string;
  /** local path under /public; null when the story has no thumbnail */
  image: string | null;
  alt: string;
}

export interface Category {
  /** display name, e.g. "Infosec" */
  name: string;
  /** slug used as anchor id and link target, e.g. "infosec" */
  slug: string;
  cards: StoryCard[];
}
