/**
 * The E-Invoicing demo video for the LTD pages (English /ltd/benefits/ and German /de/ltd/).
 *
 * Loaded only when the visitor asks for it. Until then it shows our own dashboard screenshot with a
 * play button, so nothing is requested from YouTube (no cookies, no IP sent to Google) before a click.
 * The site sets no non-essential cookies without consent; keep it that way. Playback uses
 * youtube-nocookie.com. A link to `playOnHash` (e.g. the hero's "See It in Action") also starts it.
 */
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Play } from 'lucide-react';
import { SCREENS } from './ui';
import { useLang } from '../i18n';

/** Product demo video on YouTube (https://www.youtube.com/watch?v=6Rzr7LUQvzU). */
const DEMO_VIDEO_ID = '6Rzr7LUQvzU';

const LABELS = {
  en: {
    title: 'E-Invoicing product demo',
    play: 'Play the E-Invoicing product demo video (loads from YouTube)',
    caption: 'Watch the demo · plays from YouTube',
  },
  de: {
    title: 'Produktvorführung E-Rechnung',
    play: 'Video zur E-Rechnung abspielen (wird von YouTube geladen)',
    caption: 'Video ansehen · wird von YouTube abgespielt',
  },
};

export function LtdDemoVideo({
  playOnHash,
  id,
  className = '',
}: {
  playOnHash: string;
  id?: string;
  className?: string;
}) {
  const t = LABELS[useLang()];
  const { hash } = useLocation();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (hash === playOnHash) setPlaying(true);
  }, [hash, playOnHash]);

  return (
    <figure
      id={id}
      className={`scroll-mt-28 overflow-hidden rounded-2xl border border-line bg-[#13302a] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ${className}`}
    >
      <div className="relative aspect-video w-full">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
            title={t.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={t.play}>
            <img
              src={SCREENS.eInvoicingDashboard}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full bg-white object-cover object-top"
            />
            <span className="absolute inset-0 bg-black/35 transition group-hover:bg-black/25" aria-hidden="true" />
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-4" aria-hidden="true">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-mint text-[#0b1f1b] shadow-lg transition group-hover:scale-105">
                <Play size={34} fill="currentColor" className="ml-1" />
              </span>
              <span className="rounded-full bg-black/60 px-4 py-1.5 text-sm font-medium text-white">{t.caption}</span>
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}
