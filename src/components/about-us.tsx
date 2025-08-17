import { Separator } from './ui/separator';

export function AboutUs() {
  return (
    <section id="about-us" className="py-16 sm:py-24">
      <Separator className="my-16 sm:my-24" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">About Us</h2>
          <p className="max-w-3xl text-lg leading-8 text-muted-foreground">
            Welcome to WINTRU FREE CREDIT, your premier online gaming destination in Papua New Guinea. We are dedicated to providing the most exciting and trusted gaming experience, offering a wide variety of free credit online games, including popular slots, live casino, and sports betting. Our mission is to deliver top-quality entertainment and exceptional customer service to our players in Papua New Guinea. Join us for a world of fun, rewards, and endless excitement.
          </p>
        </div>
      </div>
    </section>
  );
}
