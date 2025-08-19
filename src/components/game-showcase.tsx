'use client';

import { useState } from 'react';
import type { Game, GameGenre } from '@/lib/types';
import { GameCard } from './game-card';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';

const categories = ['SLOT', 'LIVE', 'SPORT', 'OTHER'];

interface GameShowcaseProps {
  games: Game[];
}

export function GameShowcase({ games }: GameShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<string>('SLOT');

  const filteredGames = games.filter((game) => {
    if (activeCategory === 'OTHER') {
        return !['Strategy', 'Action', 'Puzzle', 'RPG', 'Sports', 'Slots'].includes(game.genre);
    }
    // A simple mapping for the other categories. This can be expanded.
    if (activeCategory === 'SPORT') return game.genre === 'Sports';
    if (activeCategory === 'SLOT') return game.genre === 'Slots';
    if (activeCategory === 'LIVE') return ['Strategy', 'Puzzle', 'Action'].includes(game.genre); // Example mapping
    
    return true;
  });

  return (
    <section id="featured-games" className="py-16 sm:py-24">
       <div className="flex flex-col items-center gap-4 text-center">
        <Button size="lg" className="mb-4">Download Wintru</Button>
        <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Wintru Games</h2>
        <p className="max-w-2xl text-muted-foreground">
         Enjoy our curated selection of the most popular online games in Papua New Guinea, with Free Credit rewards to make your gameplay even more exciting.
        </p>
        <div className="my-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              onClick={() => setActiveCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
      <Separator className="my-16 sm:my-24" />
    </section>
  );
}
