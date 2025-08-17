import { Header } from '@/components/header';
import { GameShowcase } from '@/components/game-showcase';
import { Recommendations } from '@/components/recommendations';
import { NewsFeed } from '@/components/news-feed';
import { Footer } from '@/components/footer';
import type { Game, NewsArticle } from '@/lib/types';

const featuredGames: Game[] = [
  {
    id: 1,
    title: '918Kaya',
    genre: 'Slots',
    description: 'A top choice for slot lovers, offering a huge selection of games and massive jackpots.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'online slots jackpot',
    link: '#',
    platforms: ['web', 'windows'],
    rating: 4.8,
  },
  {
    id: 2,
    title: 'JILI',
    genre: 'Slots',
    description: 'Experience vibrant and engaging slot games from JILI, known for their unique themes.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'colorful slot machine',
    link: '#',
    platforms: ['web'],
    rating: 4.7,
  },
  {
    id: 3,
    title: 'VPower',
    genre: 'Slots',
    description: 'Unleash the power of winning with VPower\'s exciting and high-energy slot games.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'powerful lightning slots',
    link: '#',
    platforms: ['web', 'windows'],
    rating: 4.6,
  },
  {
    id: 4,
    title: 'Pragmatic Play',
    genre: 'Slots',
    description: 'Enjoy a premium gaming experience with a wide range of innovative slots from Pragmatic Play.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'gold coins treasure',
    link: '#',
    platforms: ['web', 'apple', 'windows'],
    rating: 4.9,
  },
  {
    id: 5,
    title: 'PG Soft',
    genre: 'Slots',
    description: 'Pocket Games Soft offers stunning mobile-first slot games with amazing graphics.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'mobile game interface',
    link: '#',
    platforms: ['web', 'apple'],
    rating: 4.8,
  },
  {
    id: 6,
    title: 'Imperium Games',
    genre: 'Slots',
    description: 'Rule the reels with Imperium Games, featuring epic themes and legendary wins.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'lion emblem gold',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.5,
  },
  {
    id: 7,
    title: 'Mega888',
    genre: 'Slots',
    description: 'Your gateway to mega wins and endless fun with a huge variety of slot games.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'jackpot celebration fireworks',
    link: '#',
    platforms: ['web'],
    rating: 4.7,
  },
  {
    id: 8,
    title: 'Fa Chai',
    genre: 'Slots',
    description: 'Get rich with Fa Chai\'s engaging slots, inspired by Asian culture and fortune.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'chinese dragon lucky',
    link: '#',
    platforms: ['web', 'windows'],
    rating: 4.6,

  },
  {
    id: 9,
    title: 'Ace333',
    genre: 'Slots',
    description: 'The ace of slots, offering a top-tier gaming experience with classic and modern games.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'playing cards casino',
    link: '#',
    platforms: ['web'],
    rating: 4.5,
  },
  {
    id: 10,
    title: 'Mario Club',
    genre: 'Slots',
    description: 'Jump into a world of fun and adventure with the exciting slots at Mario Club.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'video game characters',
    link: '#',
    platforms: ['web', 'windows'],
    rating: 4.4,
  },
  {
    id: 11,
    title: 'LFC888',
    genre: 'Slots',
    description: 'Experience the thrill of victory with LFC888\'s lineup of winning slot machines.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'soccer stadium champions',
    link: '#',
    platforms: ['web'],
    rating: 4.3,
  },
  {
    id: 12,
    title: 'Pegasus',
    genre: 'Slots',
    description: 'Soar to new heights with the mythical and magical slot games from Pegasus.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'mythical pegasus wings',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.5,
  },
  {
    id: 13,
    title: 'Slot Mania',
    genre: 'Slots',
    description: 'Get your dose of slot madness with a huge variety of fun and fast-paced games.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'casino floor lights',
    link: '#',
    platforms: ['web'],
    rating: 4.6,
  },
  {
    id: 14,
    title: '918Kiss',
    genre: 'Slots',
    description: 'Feel the love with 918Kiss, offering popular and romantic-themed slot games.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'love hearts romantic',
    link: '#',
    platforms: ['web', 'apple'],
    rating: 4.7,
  },
  {
    id: 15,
    title: 'Evo888',
    genre: 'Slots',
    description: 'Evolve your gaming with Evo888\'s innovative slots and cutting-edge features.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'futuristic technology interface',
    link: '#',
    platforms: ['web', 'windows'],
    rating: 4.8,
  },
  {
    id: 16,
    title: 'BT Gaming',
    genre: 'Slots',
    description: 'BT Gaming delivers high-quality slot experiences with a focus on great gameplay.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'modern gaming setup',
    link: '#',
    platforms: ['web'],
    rating: 4.4,
  },
  {
    id: 17,
    title: 'Pussy888',
    genre: 'Slots',
    description: 'Playful and fun, Pussy888 offers a unique and entertaining selection of slot games.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cute cats playful',
    link: '#',
    platforms: ['web'],
    rating: 4.2,
  },
  {
    id: 18,
    title: 'CQ9 Gaming',
    genre: 'Slots',
    description: 'Discover the best of Asian-themed slots with CQ9 Gaming\'s high-quality titles.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'asian temple pagoda',
    link: '#',
    platforms: ['web', 'windows'],
    rating: 4.7,
  },
  {
    id: 19,
    title: 'Joker',
    genre: 'Slots',
    description: 'Get ready for some wild wins and chaotic fun with Joker\'s collection of slots.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'jester hat cards',
    link: '#',
    platforms: ['web', 'apple'],
    rating: 4.6,
  },
  {
    id: 20,
    title: 'Red Tiger',
    genre: 'Slots',
    description: 'Experience the thrill of the hunt with Red Tiger\'s beautifully crafted slot games.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'tiger jungle eyes',
    link: '#',
    platforms: ['web', 'windows'],
    rating: 4.8,
  },
  {
    id: 21,
    title: 'NetEnt',
    genre: 'Slots',
    description: 'A pioneer in online gaming, NetEnt offers a portfolio of premium, award-winning slots.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'starry galaxy space',
    link: '#',
    platforms: ['web', 'apple', 'windows'],
    rating: 4.9,
  },
  {
    id: 22,
    title: 'Play\'n GO',
    genre: 'Slots',
    description: 'Your destination for mobile-friendly slots with creative themes and exciting features.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'adventure map compass',
    link: '#',
    platforms: ['web', 'apple'],
    rating: 4.8,
  },
  {
    id: 23,
    title: 'OneTouch',
    genre: 'Slots',
    description: 'Premium mobile-first table games and slots, designed for a seamless single-touch experience.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'finger touching screen',
    link: '#',
    platforms: ['web', 'apple'],
    rating: 4.5,
  },
  {
    id: 24,
    title: 'Wazdan',
    genre: 'Slots',
    description: 'Experience feature-rich slots with stunning graphics and customizable gameplay from Wazdan.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'magic gems jewels',
    link: '#',
    platforms: ['web', 'windows'],
    rating: 4.7,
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
              Free Credit of Online Games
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
