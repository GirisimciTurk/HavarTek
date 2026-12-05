import { RequestSection } from '@/components/contact/RequestSection';
import { AreasSection } from '@/components/home/AreasSection';
import { FaqSection } from '@/components/home/FaqSection';
import { HeroSection } from '@/components/home/HeroSection';
import { MissionSection } from '@/components/home/MissionSection';
import { NewsSection } from '@/components/home/NewsSection';
import { PromiseSection } from '@/components/home/PromiseSection';
import { StepsSection } from '@/components/home/StepsSection';
import { StoriesSection } from '@/components/home/StoriesSection';
import { WhyAirSection } from '@/components/home/WhyAirSection';
import { SiteLogos } from '@/components/SiteLogos';
import type { Locale } from '@/lib/i18n';
import type { CSSProperties } from 'react';

/** Grubun diğer siteleri şeridinin renkleri ve genişliği (globals.css token'ları, .shell genişliği) */
const ekosistem = {
  '--eko-accent': 'var(--color-blue-lift)',
  '--eko-accent-ink': 'var(--color-blue)',
  '--eko-ink': 'var(--color-ink)',
  '--eko-ink-2': 'var(--color-muted)',
  '--eko-ink-3': 'var(--color-faint)',
  '--eko-line': 'var(--color-line-soft)',
  '--eko-wrap': 'var(--spacing-shell)',
  '--eko-pad': 'clamp(20px, 4vw, 64px)',
  '--eko-top': 'clamp(48px, 6vw, 80px)',
} as CSSProperties;

/**
 * Ana sayfa. Bölümlerin sırası tasarımdaki ("HavarTek Aydınlık Tema.dc.html",
 * 90–410. satırlar) sırayla birebir aynı; tasarımda olmayan ekler Talep'ten
 * önceki SSS bölümü (arama ve yapay zekâ yanıtları için) ve en alttaki grup
 * siteleri şeridi (SiteLogos, girisimcifest.com'daki şeridin aynısı). Menüdeki "#alanlar"
 * ve "#iletisim" çapaları AreasSection ve RequestSection üstünde.
 */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <HeroSection locale={locale} />
      <PromiseSection locale={locale} />
      <MissionSection locale={locale} />
      <AreasSection locale={locale} />
      <StepsSection locale={locale} />
      <StoriesSection locale={locale} />
      <WhyAirSection locale={locale} />
      <NewsSection locale={locale} />
      <FaqSection locale={locale} />
      <RequestSection locale={locale} id="iletisim" />
      {/* Daha fazla hizmet, ürün ve iş fırsatları: girisimcifest.com'daki şeridin aynısı */}
      <SiteLogos self="goktek" lang={locale} style={ekosistem} />
    </>
  );
}
