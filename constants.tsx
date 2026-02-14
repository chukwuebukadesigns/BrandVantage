
import React from 'react';
import { FontData } from './types';

export const PERSONALITY_TAGS = [
  "Modern", "Playful", "Professional", "Bold", "Minimal", 
  "Luxury", "Eco-friendly", "Tech-focused", "Heritage", "Friendly"
];

export const INDUSTRIES = [
  "Technology", "Fashion", "Food & Beverage", "Finance", 
  "Real Estate", "Healthcare", "Education", "Entertainment"
];

export const GOOGLE_FONTS_POPULAR: FontData[] = [
  { family: 'Poppins', weights: ['300', '400', '600', '700'], category: 'Sans Serif' },
  { family: 'Inter', weights: ['300', '400', '500', '700'], category: 'Sans Serif' },
  { family: 'Montserrat', weights: ['400', '700'], category: 'Sans Serif' },
  { family: 'Playfair Display', weights: ['400', '700', '900'], category: 'Serif' },
  { family: 'Lora', weights: ['400', '700'], category: 'Serif' },
  { family: 'Roboto', weights: ['400', '500', '700'], category: 'Sans Serif' },
  { family: 'Open Sans', weights: ['400', '600', '700'], category: 'Sans Serif' },
  { family: 'Lato', weights: ['400', '700'], category: 'Sans Serif' },
  { family: 'Oswald', weights: ['400', '700'], category: 'Sans Serif' },
];

export const INITIAL_BRAND_DATA = {
  logo: {
    primary: null,
    name: null,
  },
  brand: {
    name: '',
    tagline: '',
    description: '',
    industry: 'Technology',
    personality: ['Modern'],
    mission: '',
    vision: '',
  },
  colors: {
    primary: { hex: '#2563eb', rgb: '37, 99, 235', cmyk: '84, 58, 0, 8', name: 'Primary Blue' },
    secondary: [],
    accent: null,
  },
  typography: {
    primary: GOOGLE_FONTS_POPULAR[0],
    secondary: GOOGLE_FONTS_POPULAR[1],
  },
  template: 'minimal' as const,
  metadata: {
    enabledSlides: ['cover', 'toc', 'mission', 'logo_main', 'logo_variations', 'colors', 'typography', 'application', 'thanks'],
    slideOrder: ['cover', 'toc', 'mission', 'logo_main', 'logo_variations', 'colors', 'typography', 'application', 'thanks'],
  },
};
