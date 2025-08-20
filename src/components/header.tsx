import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Icons } from './icons';
import { Button } from './ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-2">
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="font-headline text-2xl font-bold">
            WINTRU FREE CREDIT
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Button asChild>
            <Link href="https://heylink.me/truspin">Click Here</Link>
          </Button>
          <Avatar>
            <AvatarImage src="https://res.cloudinary.com/ddoewyjwc/image/upload/v1755673994/Screenshot_2025-08-20_141224_zqmdse.png" alt="User Avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
