'use client';

import { useState } from 'react';
import type { Game, GameGenre } from '@/lib/types';
import { GameCard } from './game-card';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';

const categories: (GameGenre | 'All')[] = ['All', 'Strategy', 'Action', 'Puzzle', 'RPG', 'Sports'];

interface GameShowcaseProps {
  games: Game[];
}

export function GameShowcase({ games }: GameShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<GameGenre | 'All'>('All');

  const filteredGames = games.filter(
    (game) => activeCategory === 'All' || game.genre === activeCategory
  );

  return (
    <section id="featured-games" className="py-16 sm:py-24">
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

      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Free Credit Games</h2>
        <p className="max-w-2xl text-muted-foreground">
         Enjoy our curated selection of the most popular online games in Papua New Guinea, with Free Credit rewards to make your gameplay even more exciting.
        </p>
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
