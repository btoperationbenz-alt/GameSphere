import Image from 'next/image';
import Link from 'next/link';
import type { Game } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import { Icons } from './icons';
import { cn } from '@/lib/utils';

interface GameCardProps {
  game: Game;
}

function Rating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <span className="font-bold">{rating.toFixed(1)}</span>
      <Star className="h-4 w-4 fill-accent text-accent" />
    </div>
  )
}

export function GameCard({ game }: GameCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href="https://heylink.me/truspin" aria-label={`Learn more about ${game.title}`}>
          <Image
            src={game.imageUrl}
            alt={`Cover art for ${game.title}`}
            data-ai-hint={game.imageHint}
            width={600}
            height={400}
            className="aspect-[3/2] w-full object-contain"
          />
        </Link>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="font-headline text-xl leading-tight">
            {game.title}
          </CardTitle>
          <Badge variant="secondary">{game.genre}</Badge>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{game.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <div className="flex items-center gap-2 text-muted-foreground">
          {game.platforms.map(platform => {
            const PlatformIcon = Icons[platform];
            return <PlatformIcon key={platform} className="h-5 w-5" title={platform} />
          })}
        </div>
        <Rating rating={game.rating} />
      </CardFooter>
      <CardFooter className='p-4 pt-0'>
         <Button asChild className="w-full">
            <Link href="https://heylink.me/truspin">Play Now</Link>
          </Button>
      </CardFooter>
    </Card>
  );
}
