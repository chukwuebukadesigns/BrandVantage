
export type TemplateStyle = 'minimal' | 'bold' | 'corporate';

export interface ColorData {
  hex: string;
  rgb: string;
  cmyk: string;
  name: string;
}

export interface FontData {
  family: string;
  weights: string[];
  category: string;
}

export interface BrandGuideData {
  logo: {
    primary: string | null; // Base64 string
    name: string | null;
  };
  brand: {
    name: string;
    tagline: string;
    description: string;
    industry: string;
    personality: string[];
    mission: string;
    vision: string;
  };
  colors: {
    primary: ColorData;
    secondary: ColorData[];
    accent: ColorData | null;
  };
  typography: {
    primary: FontData;
    secondary: FontData;
  };
  template: TemplateStyle;
  metadata: {
    enabledSlides: string[];
    slideOrder: string[];
  };
}

export type Step = 'logo' | 'info' | 'colors' | 'typography' | 'template' | 'preview';
