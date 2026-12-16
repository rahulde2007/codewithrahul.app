import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { playAudioFile } from "./sounds";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isLocalhost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

export function playSound(src: string, volume = 0.1): void {
  playAudioFile(src, volume);
}
