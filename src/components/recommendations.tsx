'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getRecommendations, type RecommendationState } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Wand2, Loader2, ServerCrash } from 'lucide-react';
import { Separator } from './ui/separator';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Get Recommendations
        </>
      )}
    </Button>
  );
}

const initialState: RecommendationState = {
  message: null,
  errors: {},
};

export function Recommendations() {
  const [state, formAction] = useFormState(getRecommendations, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message === 'Success' && state.recommendations) {
      toast({
        title: "Recommendations Ready!",
        description: "Your personalized game list has been generated.",
      });
    } else if (state.message && state.message !== 'Success' && state.message !== 'Invalid form data.') {
      toast({
        variant: "destructive",
        title: "An Error Occurred",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <section id="recommendations" className="py-16 sm:py-24">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">Personalized Recommendations</h2>
        <p className="max-w-2xl text-muted-foreground">
          Tell us what you like, and our AI will suggest games you'll love.
        </p>
      </div>

      <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-8 lg:grid-cols-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Your Gaming Profile</CardTitle>
            <CardDescription>The more details you provide, the better the recommendations.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="preferences">What genres or game styles do you enjoy?</Label>
                <Textarea
                  id="preferences"
                  name="preferences"
                  placeholder="e.g., I love open-world RPGs with deep stories, or fast-paced strategy games..."
                  rows={4}
                  required
                />
                {state.errors?.preferences && <p className="text-sm text-destructive">{state.errors.preferences[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="browsingHistory">What games have you played or looked at recently?</Label>
                <Textarea
                  id="browsingHistory"
                  name="browsingHistory"
                  placeholder="e.g., Recently played The Witcher 3, browsed pages for Civilization and Stardew Valley..."
                  rows={4}
                  required
                />
                 {state.errors?.browsingHistory && <p className="text-sm text-destructive">{state.errors.browsingHistory[0]}</p>}
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Your AI-Curated List</CardTitle>
            <CardDescription>Games picked just for you will appear here.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex items-center justify-center">
            {state.recommendations ? (
              <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap font-body">
                {state.recommendations}
              </div>
            ) : (
               <div className="text-center text-muted-foreground">
                  <Wand2 className="mx-auto h-12 w-12" />
                  <p className="mt-4">Your game recommendations await!</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Separator className="my-16 sm:my-24" />
    </section>
  );
}
