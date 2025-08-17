import { Header } from '@/components/header';
import { GameShowcase } from '@/components/game-showcase';
import { Recommendations } from '@/components/recommendations';
import { NewsFeed } from '@/components/news-feed';
import { Footer } from '@/components/footer';
import type { Game, NewsArticle } from '@/lib/types';

const featuredGames: Game[] = [
  {
    id: 1,
    title: 'Voidfall',
    genre: 'Strategy',
    description: 'A 4X game that brings the genre to Euro-style gameplay, from heavyweight designers.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'sci-fi spaceship battle',
    link: '#',
    platforms: ['windows', 'apple', 'web'],
    rating: 4.5,
  },
  {
    id: 2,
    title: 'Apex Legends',
    genre: 'Action',
    description: 'A free-to-play battle royale-hero shooter game where legendary characters battle for glory.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'futuristic soldiers action',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.2,
  },
  {
    id: 3,
    title: 'The Witness',
    genre: 'Puzzle',
    description: 'You wake up, alone, on a strange island full of puzzles that will challenge and surprise you.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'mysterious island landscape',
    link: '#',
    platforms: ['windows', 'apple'],
    rating: 4.8,
  },
  {
    id: 4,
    title: 'Baldur\'s Gate 3',
    genre: 'RPG',
    description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fantasy adventurers group',
    link: '#',
    platforms: ['windows'],
    rating: 5.0,
  },
   {
    id: 5,
    title: 'Rocket League',
    genre: 'Sports',
    description: 'A high-powered hybrid of arcade-style soccer and vehicular mayhem with easy-to-understand controls.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cars playing soccer',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.6,
  },
  {
    id: 6,
    title: 'Hades',
    genre: 'Action',
    description: 'Defy the god of the dead as you hack and slash your way out of the Underworld of Greek myth.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'greek mythology underworld',
    link: '#',
    platforms: ['windows', 'apple'],
    rating: 4.9,
  },
  {
    id: 7,
    title: 'Civilization VI',
    genre: 'Strategy',
    description: 'Build an empire to stand the test of time. Explore a new land, research technology, and conquer.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'historical map civilization',
    link: '#',
    platforms: ['windows', 'apple'],
    rating: 4.7,
  },
  {
    id: 8,
    title: 'Stardew Valley',
    genre: 'RPG',
    description: 'You\'ve inherited your grandfather\'s old farm plot. Armed with hand-me-down tools and a few coins.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'pixel art farm',
    link: '#',
    platforms: ['windows', 'apple', 'web'],
    rating: 4.8,
  },
];

const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: 'E-Sports World Championship Announced for this Winter',
    snippet: 'The annual e-sports world championship will be held in Seoul, with a record-breaking prize pool of $10 million.',
    date: '2 hours ago',
    link: '#',
    category: 'E-Sports'
  },
  {
    id: 2,
    title: 'New "Voidfall" Expansion Adds Galactic Council',
    snippet: 'The new expansion for the hit strategy game "Voidfall" introduces new political mechanics and ship customization options.',
    date: '1 day ago',
    link: '#',
    category: 'Updates'
  },
  {
    id: 3,
    title: 'Top 5 Indie Games to Watch in the Coming Months',
    snippet: 'From cozy farming sims to challenging puzzle games, here are the indie titles that should be on your radar.',
    date: '3 days ago',
    link: '#',
    category: 'Features'
  }
];

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground/90">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:px-6 lg:py-16">
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Your Universe of Online Games
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
              Enjoy the best Free Credit Online Games in Papua New Guinea. Play exciting slots, casino games, and mobile adventures with free bonuses and rewards. Sign up today to claim your free game credit and start your winning journey!
            </p>
          </div>
          
          <GameShowcase games={featuredGames} />
          <Recommendations />
          <NewsFeed articles={newsArticles} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
