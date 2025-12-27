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
  { id: 'xiaomi', name: 'Xiaomi' },
  { id: 'oppo', name: 'Oppo' },
  { id: 'vivo', name: 'Vivo' },
  { id: 'huawei', name: 'Huawei' },
  { id: 'motorola', name: 'Motorola' },
  { id: 'nokia', name: 'Nokia' },
  { id: 'sony', name: 'Sony' },
  { id: 'lg', name: 'LG' },
  { id: 'asus', name: 'Asus' },
  { id: 'realme', name: 'Realme' },
];

export const models: Model[] = [
  // Apple
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', brandId: 'apple' },
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', brandId: 'apple' },
  { id: 'iphone-15-plus', name: 'iPhone 15 Plus', brandId: 'apple' },
  { id: 'iphone-15', name: 'iPhone 15', brandId: 'apple' },
  { id: 'iphone-14-pro-max', name: 'iPhone 14 Pro Max', brandId: 'apple' },
  { id: 'iphone-14-pro', name: 'iPhone 14 Pro', brandId: 'apple' },
  { id: 'iphone-14-plus', name: 'iPhone 14 Plus', brandId: 'apple' },
  { id: 'iphone-14', name: 'iPhone 14', brandId: 'apple' },
  { id: 'iphone-13-pro-max', name: 'iPhone 13 Pro Max', brandId: 'apple' },
  { id: 'iphone-13-pro', name: 'iPhone 13 Pro', brandId: 'apple' },
  { id: 'iphone-13', name: 'iPhone 13', brandId: 'apple' },
  { id: 'iphone-13-mini', name: 'iPhone 13 mini', brandId: 'apple' },
  { id: 'iphone-se-3', name: 'iPhone SE (3rd gen)', brandId: 'apple' },
  { id: 'iphone-12-pro-max', name: 'iPhone 12 Pro Max', brandId: 'apple' },
  { id: 'iphone-12-pro', name: 'iPhone 12 Pro', brandId: 'apple' },
  { id: 'iphone-12', name: 'iPhone 12', brandId: 'apple' },
  { id: 'iphone-12-mini', name: 'iPhone 12 mini', brandId: 'apple' },

  // Samsung
  { id: 'galaxy-s24-ultra', name: 'Galaxy S24 Ultra', brandId: 'samsung' },
  { id: 'galaxy-s24-plus', name: 'Galaxy S24+', brandId: 'samsung' },
  { id: 'galaxy-s24', name: 'Galaxy S24', brandId: 'samsung' },
  { id: 'galaxy-s23-ultra', name: 'Galaxy S23 Ultra', brandId: 'samsung' },
  { id: 'galaxy-s23-plus', name: 'Galaxy S23+', brandId: 'samsung' },
  { id: 'galaxy-s23', name: 'Galaxy S23', brandId: 'samsung' },
  { id: 'galaxy-s23-fe', name: 'Galaxy S23 FE', brandId: 'samsung' },
  { id: 'galaxy-z-fold-5', name: 'Galaxy Z Fold 5', brandId: 'samsung' },
  { id: 'galaxy-z-flip-5', name: 'Galaxy Z Flip 5', brandId: 'samsung' },
  { id: 'galaxy-a55', name: 'Galaxy A55', brandId: 'samsung' },
  { id: 'galaxy-a35', name: 'Galaxy A35', brandId: 'samsung' },
  
  // Google
  { id: 'pixel-8-pro', name: 'Pixel 8 Pro', brandId: 'google' },
  { id: 'pixel-8', name: 'Pixel 8', brandId: 'google' },
  { id: 'pixel-8a', name: 'Pixel 8a', brandId: 'google' },
  { id: 'pixel-fold', name: 'Pixel Fold', brandId: 'google' },
  { id: 'pixel-7-pro', name: 'Pixel 7 Pro', brandId: 'google' },
  { id: 'pixel-7', name: 'Pixel 7', brandId: 'google' },
  { id: 'pixel-7a', name: 'Pixel 7a', brandId: 'google' },

  // OnePlus
  { id: 'oneplus-12', name: 'OnePlus 12', brandId: 'oneplus' },
  { id: 'oneplus-12r', name: 'OnePlus 12R', brandId: 'oneplus' },
  { id: 'oneplus-open', name: 'OnePlus Open', brandId: 'oneplus' },
  { id: 'oneplus-11', name: 'OnePlus 11', brandId: 'oneplus' },
  { id: 'oneplus-nord-4', name: 'OnePlus Nord 4', brandId: 'oneplus' },

  // Xiaomi
  { id: 'xiaomi-14-ultra', name: 'Xiaomi 14 Ultra', brandId: 'xiaomi' },
  { id: 'xiaomi-14-pro', name: 'Xiaomi 14 Pro', brandId: 'xiaomi' },
  { id: 'xiaomi-14', name: 'Xiaomi 14', brandId: 'xiaomi' },
  { id: 'redmi-note-13-pro-plus', name: 'Redmi Note 13 Pro+', brandId: 'xiaomi' },
  { id: 'redmi-note-13-pro', name: 'Redmi Note 13 Pro', brandId: 'xiaomi' },
  { id: 'poco-f6-pro', name: 'Poco F6 Pro', brandId: 'xiaomi' },

  // Oppo
  { id: 'oppo-find-x7-ultra', name: 'Oppo Find X7 Ultra', brandId: 'oppo' },
  { id: 'oppo-find-n3', name: 'Oppo Find N3', brandId: 'oppo' },
  { id: 'oppo-reno-12-pro', name: 'Oppo Reno 12 Pro', brandId: 'oppo' },
  { id: 'oppo-reno-11-pro', name: 'Oppo Reno 11 Pro', brandId: 'oppo' },
  
  // Vivo
  { id: 'vivo-x100-pro', name: 'Vivo X100 Pro', brandId: 'vivo' },
  { id: 'vivo-x-fold-3-pro', name: 'Vivo X Fold3 Pro', brandId: 'vivo' },
  { id: 'vivo-v30-pro', name: 'Vivo V30 Pro', brandId: 'vivo' },
  { id: 'iqoo-12', name: 'iQOO 12', brandId: 'vivo' },

  // Huawei
  { id: 'huawei-pura-70-ultra', name: 'Huawei Pura 70 Ultra', brandId: 'huawei' },
  { id: 'huawei-mate-60-pro-plus', name: 'Huawei Mate 60 Pro+', brandId: 'huawei' },
  { id: 'huawei-mate-x5', name: 'Huawei Mate X5', brandId: 'huawei' },
  { id: 'huawei-nova-12-ultra', name: 'Huawei Nova 12 Ultra', brandId: 'huawei' },

  // Motorola
  { id: 'motorola-razr-plus-2024', name: 'Motorola Razr+ (2024)', brandId: 'motorola' },
  { id: 'motorola-edge-50-ultra', name: 'Motorola Edge 50 Ultra', brandId: 'motorola' },
  { id: 'motorola-edge-50-pro', name: 'Motorola Edge 50 Pro', brandId: 'motorola' },
  { id: 'moto-g-power-2024', name: 'Moto G Power (2024)', brandId: 'motorola' },

  // Nokia
  { id: 'hmd-pulse-pro', name: 'HMD Pulse Pro', brandId: 'nokia' },
  { id: 'nokia-xr21', name: 'Nokia XR21', brandId: 'nokia' },
  { id: 'nokia-g42', name: 'Nokia G42', brandId: 'nokia' },

  // Sony
  { id: 'sony-xperia-1-vi', name: 'Sony Xperia 1 VI', brandId: 'sony' },
  { id: 'sony-xperia-5-v', name: 'Sony Xperia 5 V', brandId: 'sony' },
  { id: 'sony-xperia-10-vi', name: 'Sony Xperia 10 VI', brandId: 'sony' },

  // LG
  { id: 'lg-wing', name: 'LG Wing', brandId: 'lg' },
  { id: 'lg-velvet-5g', name: 'LG Velvet 5G', brandId: 'lg' },
  { id: 'lg-v60-thinq', name: 'LG V60 ThinQ 5G', brandId: 'lg' },

  // Asus
  { id: 'asus-zenfone-11-ultra', name: 'Asus Zenfone 11 Ultra', brandId: 'asus' },
  { id: 'asus-rog-phone-8-pro', name: 'Asus ROG Phone 8 Pro', brandId: 'asus' },

  // Realme
  { id: 'realme-gt-6', name: 'Realme GT 6', brandId: 'realme' },
  { id: 'realme-12-pro-plus', name: 'Realme 12 Pro+', brandId: 'realme' },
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
