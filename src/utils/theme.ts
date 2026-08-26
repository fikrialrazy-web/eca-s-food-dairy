import { ThemeType } from '../types';

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  badge: string;
  primaryColor: string;
  bgGradient: string;
  cardBg: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  buttonPrimary: string;
  buttonSecondary: string;
  pillActive: string;
  heartColor: string;
  themeColorHex: string;
}

export const THEMES: Record<ThemeType, ThemeConfig> = {
  matcha: {
    id: 'matcha',
    name: 'Warm Olive & Sage 🌿',
    badge: 'bg-[#5A6E4B]/15 text-[#5A6E4B] border-[#D1D9C5]',
    primaryColor: 'emerald',
    bgGradient: 'from-[#F1F3ED] via-[#ECEFE7] to-[#E5EADF]',
    cardBg: 'bg-white border-[#D1D9C5] shadow-sm',
    accentText: 'text-[#5A6E4B]',
    accentBg: 'bg-[#5A6E4B]/10',
    accentBorder: 'border-[#D1D9C5]',
    buttonPrimary: 'bg-[#5A6E4B] hover:bg-[#4A5A3E] text-white shadow-sm',
    buttonSecondary: 'bg-[#5A6E4B]/10 hover:bg-[#5A6E4B]/20 text-[#5A6E4B] border-[#D1D9C5]',
    pillActive: 'bg-[#5A6E4B] text-white shadow-xs',
    heartColor: 'text-[#5A6E4B] fill-[#5A6E4B]',
    themeColorHex: '#5A6E4B'
  },
  rose: {
    id: 'rose',
    name: 'Warm Rosewood 🌸',
    badge: 'bg-[#9E5A63]/15 text-[#9E5A63] border-[#D9C2C4]',
    primaryColor: 'rose',
    bgGradient: 'from-[#F7F1F0] via-[#F4EBEA] to-[#EFE2E1]',
    cardBg: 'bg-white border-[#D9C2C4] shadow-sm',
    accentText: 'text-[#9E5A63]',
    accentBg: 'bg-[#9E5A63]/10',
    accentBorder: 'border-[#D9C2C4]',
    buttonPrimary: 'bg-[#9E5A63] hover:bg-[#874850] text-white shadow-sm',
    buttonSecondary: 'bg-[#9E5A63]/10 hover:bg-[#9E5A63]/20 text-[#9E5A63] border-[#D9C2C4]',
    pillActive: 'bg-[#9E5A63] text-white shadow-xs',
    heartColor: 'text-[#9E5A63] fill-[#9E5A63]',
    themeColorHex: '#9E5A63'
  },
  latte: {
    id: 'latte',
    name: 'Warm Terracotta & Latte ☕',
    badge: 'bg-[#96623E]/15 text-[#96623E] border-[#DBC7B8]',
    primaryColor: 'amber',
    bgGradient: 'from-[#F7EFE8] via-[#F3E8DE] to-[#EBDCCE]',
    cardBg: 'bg-white border-[#DBC7B8] shadow-sm',
    accentText: 'text-[#96623E]',
    accentBg: 'bg-[#96623E]/10',
    accentBorder: 'border-[#DBC7B8]',
    buttonPrimary: 'bg-[#96623E] hover:bg-[#7F5131] text-white shadow-sm',
    buttonSecondary: 'bg-[#96623E]/10 hover:bg-[#96623E]/20 text-[#96623E] border-[#DBC7B8]',
    pillActive: 'bg-[#96623E] text-white shadow-xs',
    heartColor: 'text-[#96623E] fill-[#96623E]',
    themeColorHex: '#96623E'
  },
  lilac: {
    id: 'lilac',
    name: 'Earthy Plum & Lilac 💜',
    badge: 'bg-[#725E7B]/15 text-[#725E7B] border-[#D3CAD7]',
    primaryColor: 'purple',
    bgGradient: 'from-[#F4F0F6] via-[#EFEAF2] to-[#E6DFEB]',
    cardBg: 'bg-white border-[#D3CAD7] shadow-sm',
    accentText: 'text-[#725E7B]',
    accentBg: 'bg-[#725E7B]/10',
    accentBorder: 'border-[#D3CAD7]',
    buttonPrimary: 'bg-[#725E7B] hover:bg-[#5E4B66] text-white shadow-sm',
    buttonSecondary: 'bg-[#725E7B]/10 hover:bg-[#725E7B]/20 text-[#725E7B] border-[#D3CAD7]',
    pillActive: 'bg-[#725E7B] text-white shadow-xs',
    heartColor: 'text-[#725E7B] fill-[#725E7B]',
    themeColorHex: '#725E7B'
  }
};
