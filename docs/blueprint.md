# **App Name**: ChromaFlow

## Core Features:

- Cinematic Parallax Hero: Implement a full-screen hero section where the background is a WebP image sequence that plays forward on scroll down and reverses on scroll up, creating a cinematic, immersive experience.
- Dynamic Product Variants: Support displaying multiple drink variants, each with its unique name, subtitle, description, theme color, mode (dark/light override), and corresponding WebP frame sequence.
- Configurable Variant Data: Provide a structured way to define and manage all drink variant content and media paths, allowing easy modification by the brand owner without code changes for different flavors.
- Interactive Variant Navigation: Enable users to switch between drink variants via a right-sided vertical navigation strip featuring PREV/NEXT buttons and a large index number, with smooth text fade-in/out transitions.
- Adaptive Theming System: Integrate a system for applying per-variant theme colors to accents and CTAs, along with a global dark/light mode toggle in the navbar that adjusts background and text colors.
- Progressive Media Loading: Display a full-screen loading overlay with a progress bar before the hero section appears, and show small loading indicators when switching between heavy WebP sequences.
- Scroll-Aware Page Navigation: Implement a sticky top navigation bar with the brand logo, smooth-scrolling links to content sections, and visual indicators for the active section as the user scrolls.

## Style Guidelines:

- Primary accent color: Rich, vibrant purple (#AC26D4). This striking hue stands out dramatically against the dark theme, symbolizing luxury and creative energy for calls to action and highlights.
- Background color: Deep, subtle charcoal-violet (#1C171E). A near-black base with a hint of purple, establishing a sophisticated and cinematic ambiance, enhancing the visual depth of the parallax effects.
- Accent color: Deep indigo (#403399). An analogous color to the primary, this deeper, more muted blue-violet provides a harmonious contrast for secondary UI elements, indicators, and subtle informational text.
- Headline font: 'Space Grotesk' (sans-serif) for large, bold drink names and section titles, offering a modern, technical, and slightly futuristic aesthetic that complements the advanced visual effects. Body font: 'Inter' (sans-serif) for descriptive text and other content, chosen for its neutral clarity and excellent readability across different screen sizes.
- Utilize minimalist, monochrome vector icons for social media links and navigation controls. Prioritize clean lines and simple forms to maintain visual sophistication and ensure they recede into the background, letting the hero content dominate.
- Hero section: Full-screen display with the main text block positioned on the left, ensuring a clean and expansive center view for the animated background. Variant navigation elements are vertically centered on the right, and subtle social icons are at the bottom center. Below the hero, standard content sections (Product, Ingredients, Nutrition, etc.) follow a clean, structured layout with clear visual hierarchy. A sticky navigation bar resides at the top, maintaining brand presence and accessibility.
- Core animation features a scroll-driven WebP sequence, designed for cinematic smoothness and direct correlation with user scroll input. UI transitions for variant changes, such as text fade-ins and fade-outs, are elegant and performant. Loading animations include a full-screen, horizontal progress bar for initial asset loading and discreet, small indicators when dynamically loading new WebP sequences for variant switching, ensuring a seamless user experience.