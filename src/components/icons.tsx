import type { LucideProps } from "lucide-react";
import { Gamepad2, Apple, Dices, Puzzle, Swords, Trophy, BrainCircuit } from 'lucide-react';

const WindowsIcon = (props: LucideProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m3 6.5 9-2.5v16l-9 2.5Z" />
    <path d="m21 4-9 2.5v16l9-2.5Z" />
  </svg>
);


export const Icons = {
  logo: Gamepad2,
  windows: WindowsIcon,
  apple: Apple,
  web: Dices,
  strategy: BrainCircuit,
  action: Swords,
  puzzle: Puzzle,
  rpg: Dices,
  sports: Trophy,
};
