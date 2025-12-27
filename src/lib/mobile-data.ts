import type { ComponentType } from 'react';
import { Smartphone, BatteryCharging, Bug, Droplets, Volume2 } from 'lucide-react';

export type Brand = {
  id: string;
  name: string;
};

export type Model = {
  id: string;
  name: string;
  brandId: string;
};

export type Problem = {
  id: string;
  label: string;
};

export type ProblemCategory = {
  id: string;
  name: string;
  icon: ComponentType<{ className?: string }>;
  problems: Problem[];
};

export const brands: Brand[] = [
  { id: 'apple', name: 'Apple' },
  { id: 'samsung', name: 'Samsung' },
  { id: 'google', name: 'Google' },
  { id: 'oneplus', name: 'OnePlus' },
];

export const models: Model[] = [
  // Apple
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', brandId: 'apple' },
  { id: 'iphone-15', name: 'iPhone 15', brandId: 'apple' },
  { id: 'iphone-14-pro', name: 'iPhone 14 Pro', brandId: 'apple' },
  { id: 'iphone-14', name: 'iPhone 14', brandId: 'apple' },
  { id: 'iphone-se-3', name: 'iPhone SE (3rd gen)', brandId: 'apple' },
  
  // Samsung
  { id: 'galaxy-s24-ultra', name: 'Galaxy S24 Ultra', brandId: 'samsung' },
  { id: 'galaxy-s24', name: 'Galaxy S24', brandId: 'samsung' },
  { id: 'galaxy-z-fold-5', name: 'Galaxy Z Fold 5', brandId: 'samsung' },
  { id: 'galaxy-z-flip-5', name: 'Galaxy Z Flip 5', brandId: 'samsung' },
  
  // Google
  { id: 'pixel-8-pro', name: 'Pixel 8 Pro', brandId: 'google' },
  { id: 'pixel-8', name: 'Pixel 8', brandId: 'google' },
  { id: 'pixel-7a', name: 'Pixel 7a', brandId: 'google' },
  { id: 'pixel-fold', name: 'Pixel Fold', brandId: 'google' },

  // OnePlus
  { id: 'oneplus-12', name: 'OnePlus 12', brandId: 'oneplus' },
  { id: 'oneplus-open', name: 'OnePlus Open', brandId: 'oneplus' },
  { id: 'oneplus-11', name: 'OnePlus 11', brandId: 'oneplus' },
];

export const problemCategories: ProblemCategory[] = [
  {
    id: 'screen',
    name: 'Screen Issues',
    icon: Smartphone,
    problems: [
      { id: 'cracked-screen', label: 'Cracked screen' },
      { id: 'unresponsive-touch', label: 'Unresponsive touch' },
      { id: 'display-lines', label: 'Lines on display' },
      { id: 'black-screen', label: 'Black screen' },
    ],
  },
  {
    id: 'battery',
    name: 'Battery & Charging',
    icon: BatteryCharging,
    problems: [
      { id: 'not-charging', label: 'Not charging' },
      { id: 'fast-draining', label: 'Battery draining fast' },
      { id: 'phone-swelling', label: 'Phone is swelling' },
      { id: 'wont-turn-on', label: 'Won\'t turn on' },
    ],
  },
  {
    id: 'software',
    name: 'Software Problems',
    icon: Bug,
    problems: [
      { id: 'apps-crashing', label: 'Apps are crashing' },
      { id: 'phone-slow', label: 'Phone is very slow' },
      { id: 'stuck-on-logo', label: 'Stuck on logo' },
      { id: 'forgot-password', label: 'Forgot password/pattern' },
    ],
  },
  {
    id: 'physical',
    name: 'Physical Damage',
    icon: Droplets,
    problems: [
      { id: 'water-damage', label: 'Water damage' },
      { id: 'charging-port', label: 'Charging port damaged' },
      { id: 'button-stuck', label: 'Button is stuck/broken' },
    ],
  },
  {
    id: 'audio',
    name: 'Audio Issues',
    icon: Volume2,
    problems: [
      { id: 'no-sound', label: 'No sound from speaker' },
      { id: 'mic-not-working', label: 'Microphone not working' },
      { id: 'headphone-jack', label: 'Headphone jack issue' },
    ],
  },
];
