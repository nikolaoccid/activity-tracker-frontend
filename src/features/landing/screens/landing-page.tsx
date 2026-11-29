import { LandingClosing } from '../components/landing-closing.tsx';
import { LandingFeatures } from '../components/landing-features.tsx';
import { LandingHero } from '../components/landing-hero.tsx';
import { LandingShowcase } from '../components/landing-showcase.tsx';

export function LandingPage() {
  return (
    <main>
      <LandingHero />
      <LandingFeatures />
      <LandingShowcase />
      <LandingClosing />
    </main>
  );
}
