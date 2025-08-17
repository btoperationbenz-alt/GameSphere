'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { NewsArticle } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Separator } from './ui/separator';

const categories = ['SLOT', 'LIVE', 'SPORT', 'OTHER'];

interface NewsFeedProps {
  articles: NewsArticle[];
}

export function NewsFeed({ articles }: NewsFeedProps) {
  const [activeCategory, setActiveCategory] = useState<string>('SLOT');

  const filteredArticles = articles.filter((article) => {
    if (activeCategory === 'SLOT') return article.category === 'SLOT';
    if (activeCategory === 'LIVE') return article.category === 'LIVE';
    if (activeCategory === 'SPORT') return article.category === 'SPORT';
    if (activeCategory === 'OTHER') return article.category === 'OTHER';
    return true;
  });

  return (
    <section id="news" className="py-16 sm:py-24">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Latest Gaming News</h2>
        <p className="max-w-2xl text-muted-foreground">
          Stay up-to-date with the latest happenings in the gaming world.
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
      
      <div className="mx-auto mt-8 grid max-w-4xl gap-8">
        {filteredArticles.map((article) => (
          <Card key={article.id} className="transition-all hover:shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                 <Badge variant="outline">{article.category}</Badge>
                 <p className="text-sm text-muted-foreground">{article.date}</p>
              </div>
              <CardTitle className="font-headline text-2xl pt-2">
                <Link href={article.link} className="hover:text-primary transition-colors">
                  {article.title}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{article.snippet}</p>
            </CardContent>
            <CardFooter>
               <Button asChild variant="link" className="p-0 h-auto">
                <Link href={article.link}>
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
       <Separator className="my-16 sm:my-24" />
    </section>
  );
}

    