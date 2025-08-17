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
    title: '918kaya',
    genre: 'Action',
    description: '918Kaya – A trusted online gaming platform in Papua New Guinea, offering popular slots and casino games with a safe and fun experience.',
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
  {
    id: 9,
    title: 'Cyber-Slot 2077',
    genre: 'Action',
    description: 'Spin the reels in a dystopian future where mega-corporations rule.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cyberpunk city neon',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.5
  },
  {
    id: 10,
    title: 'Reelms of Ruin',
    genre: 'RPG',
    description: 'Embark on an epic quest for jackpots in a high-fantasy slot adventure.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fantasy castle landscape',
    link: '#',
    platforms: ['windows', 'apple'],
    rating: 4.7
  },
  {
    id: 11,
    title: 'Jackpot Gauntlet',
    genre: 'Action',
    description: 'Fight through waves of enemies for a chance at the ultimate prize.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'warrior fighting monster',
    link: '#',
    platforms: ['windows'],
    rating: 4.3
  },
  {
    id: 12,
    title: 'Chrono-Spins',
    genre: 'RPG',
    description: 'Travel through time, matching symbols to alter your destiny and win big.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'time travel portal',
    link: '#',
    platforms: ['web'],
    rating: 4.6
  },
  {
    id: 13,
    title: 'Viking\'s Fortune',
    genre: 'Action',
    description: 'Raid the reels for epic wins and legendary treasures of the North.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'viking ship storm',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.4
  },
  {
    id: 14,
    title: 'The Elder Reels',
    genre: 'RPG',
    description: 'A vast open-world RPG experience condensed into a slot machine.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fantasy landscape scroll',
    link: '#',
    platforms: ['windows', 'apple'],
    rating: 4.8
  },
  {
    id: 15,
    title: 'Agent 7s',
    genre: 'Action',
    description: 'A spy-themed slot with high-stakes missions and explosive bonuses.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'secret agent silhouette',
    link: '#',
    platforms: ['web'],
    rating: 4.2
  },
  {
    id: 16,
    title: 'Final Fantasy Slots',
    genre: 'RPG',
    description: 'Summon your favorite characters and hit the jackpot in this epic crossover.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fantasy characters group',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.9
  },
  {
    id: 17,
    title: 'Pirate\'s Plunder',
    genre: 'Action',
    description: 'Set sail on the high seas and hunt for buried treasure chests full of gold.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'pirate ship island',
    link: '#',
    platforms: ['windows'],
    rating: 4.1
  },
  {
    id: 18,
    title: 'Slot-terria',
    genre: 'RPG',
    description: 'Craft your wins by exploring, digging, and building in this sandbox slot.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'pixel art world',
    link: '#',
    platforms: ['windows', 'apple', 'web'],
    rating: 4.7
  },
  {
    id: 19,
    title: 'Zombie Cashpocalypse',
    genre: 'Action',
    description: 'Survive the undead hordes and spin for your life... and big wins!',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'zombie horde city',
    link: '#',
    platforms: ['web'],
    rating: 4.0
  },
  {
    id: 20,
    title: 'Dragon Quest Spins',
    genre: 'RPG',
    description: 'A classic RPG adventure reimagined on the reels, with slimes and jackpots.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cartoon dragon hero',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.6
  },
  {
    id: 21,
    title: 'Gunslinger\'s Gold',
    genre: 'Action',
    description: 'A Wild West shootout where every spin could lead to a dusty fortune.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'western cowboy duel',
    link: '#',
    platforms: ['windows'],
    rating: 4.3
  },
  {
    id: 22,
    title: 'Persona 5: The Reels',
    genre: 'RPG',
    description: 'Steal hearts and jackpots in this stylish slot based on the hit JRPG.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'anime style city',
    link: '#',
    platforms: ['windows', 'apple'],
    rating: 4.9
  },
  {
    id: 23,
    title: 'Jungle Jackpot',
    genre: 'Action',
    description: 'Explore ancient ruins and uncover hidden treasures in this jungle adventure.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'jungle temple ruins',
    link: '#',
    platforms: ['web'],
    rating: 4.2
  },
  {
    id: 24,
    title: 'Monster Hunter: Slots',
    genre: 'RPG',
    description: 'Track and hunt massive monsters for even bigger rewards on the reels.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'hunter fighting monster',
    link: '#',
    platforms: ['windows'],
    rating: 4.7
  },
  {
    id: 25,
    title: 'Space Invaders Spins',
    genre: 'Action',
    description: 'The classic arcade game returns as a slot, with cascading alien wins.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'pixel aliens spaceship',
    link: '#',
    platforms: ['web'],
    rating: 4.1
  },
  {
    id: 26,
    title: 'Diablo: Lord of Slots',
    genre: 'RPG',
    description: 'Venture into darkness and spin the reels to defeat the Prime Evils.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'dark fantasy demon',
    link: '#',
    platforms: ['windows'],
    rating: 4.8
  },
  {
    id: 27,
    title: 'Tomb Raider Reels',
    genre: 'Action',
    description: 'Join Lara Croft on an archaeological expedition for ancient artifacts and wins.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'adventurer ancient tomb',
    link: '#',
    platforms: ['windows', 'apple'],
    rating: 4.5
  },
  {
    id: 28,
    title: 'The Witcher: Wild Slot',
    genre: 'RPG',
    description: 'Hunt monsters and chase destiny on the reels with Geralt of Rivia.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fantasy warrior monster',
    link: '#',
    platforms: ['windows'],
    rating: 4.9
  },
  {
    id: 29,
    title: 'Mega Moolah Metropolis',
    genre: 'Action',
    description: 'A progressive jackpot slot set in a bustling, futuristic city.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'futuristic city skyline',
    link: '#',
    platforms: ['web'],
    rating: 4.4
  },
  {
    id: 30,
    title: 'RuneScape Riches',
    genre: 'RPG',
    description: 'The iconic MMORPG now as a slot. Level up your wins in Gielinor.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fantasy medieval world',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.6
  },
  {
    id: 31,
    title: 'Street Fighter Spins',
    genre: 'Action',
    description: 'Choose your fighter and spin to win in this arcade-inspired slot game.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'martial arts fighters',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.3
  },
  {
    id: 32,
    title: 'World of Win-craft',
    genre: 'RPG',
    description: 'Join the Alliance or Horde and battle for jackpots on the reels of Azeroth.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fantasy battle scene',
    link: '#',
    platforms: ['windows'],
    rating: 4.8
  },
  {
    id: 33,
    title: 'Egyptian Treasures',
    genre: 'Action',
    description: 'Unlock the secrets of the pharaohs and find golden treasures.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'egyptian pyramids desert',
    link: '#',
    platforms: ['web'],
    rating: 4.2
  },
  {
    id: 34,
    title: 'Chocobo\'s Crystal Hunt',
    genre: 'RPG',
    description: 'Join the lovable Chocobo on a quest for crystals and big wins.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cute fantasy bird',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.5
  },
  {
    id: 35,
    title: 'Aztec Gold',
    genre: 'Action',
    description: 'Journey deep into the jungle to find the legendary city of gold.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'aztec temple jungle',
    link: '#',
    platforms: ['web'],
    rating: 4.3
  },
  {
    id: 36,
    title: 'Divinity: Original Sin 2 - The Slot',
    genre: 'RPG',
    description: 'A deep, tactical RPG experience with branching paths and big payouts.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fantasy characters tactical',
    link: '#',
    platforms: ['windows'],
    rating: 4.9
  },
  {
    id: 37,
    title: 'Olympus Reels',
    genre: 'Action',
    description: 'Ascend to Mount Olympus and spin with the gods for divine fortunes.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'greek gods temple',
    link: '#',
    platforms: ['windows', 'web'],
    rating: 4.4
  },
  {
    id: 38,
    title: 'Undertale: The Slot',
    genre: 'RPG',
    description: 'A quirky RPG slot where you can win through Pacifist or Genocide runs.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'pixel art character',
    link: '#',
    platforms: ['windows', 'apple', 'web'],
    rating: 4.8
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
