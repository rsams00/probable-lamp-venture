
export interface DrinkVariant {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  themeColor: string;
  mode: 'light' | 'dark';
  frames: string[];
}

// In a production app, we would use the actual WebP sequence.
// For now, we seed placeholders that match the vibe of the provided image.
const createMockFrames = (seed: string, count: number = 60) => {
  return Array.from({ length: count }, (_, i) => 
    `https://picsum.photos/seed/${seed}-${i}/1920/1080`
  );
};

export const DRINK_VARIANTS: DrinkVariant[] = [
  {
    id: '01',
    name: 'BERRY',
    subtitle: 'BLAST + FOCUS',
    description: 'A cinematic fusion of wild berries and neuro-enhancers. Designed for the relentless, powered by Venture.',
    themeColor: '#AC26D4',
    mode: 'dark',
    frames: createMockFrames('berry-energy', 60)
  },
  {
    id: '02',
    name: 'CITRUS',
    subtitle: 'LIME VELOCITY',
    description: 'Ultra-crisp lime notes paired with a high-performance electrolyte blend. Stay sharp, move faster.',
    themeColor: '#84cc16',
    mode: 'dark',
    frames: createMockFrames('citrus-energy', 60)
  },
  {
    id: '03',
    name: 'ORANGE',
    subtitle: 'SOLAR SURGE',
    description: 'The essence of sun-ripened blood orange with a steady-release caffeine kick. Energy that never dips.',
    themeColor: '#f97316',
    mode: 'dark',
    frames: createMockFrames('orange-energy', 60)
  }
];
