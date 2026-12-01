'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const NATIVE_KEY = '6514b9c8130dda3aae610a1cb887dc0a';
const NATIVE_SRC = `https://bauval.org/21/${NATIVE_KEY}`;
const BANNER_KEY = 'd39cd6b89f682ee70eb898f0016a15d4';
const BANNER_SRC = `https://bauval.org/22/${BANNER_KEY}`;

const AD_FREE_PATH = /^\/(about|privacy|terms|editorial-policy)\/?$/i;

export function AdContainerZone() {
  const pathname = usePathname() || '/';
  const hostRef = useRef<HTMLDivElement>(null);
  const blocked = AD_FREE_PATH.test(pathname);

  useEffect(() => {
    if (blocked) return;
    const host = hostRef.current;
    if (!host) return;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.dataset.cfasync = 'false';
    script.src = NATIVE_SRC;
    host.appendChild(script);

    return () => {
      script.remove();
    };
  }, [blocked, pathname]);

  if (blocked) return null;

  return (
    <aside className="my-10 flex justify-center px-4" aria-label="Advertisement">
      <div
        ref={hostRef}
        id={`container-${NATIVE_KEY}`}
        className="w-full max-w-[720px] min-h-[240px]"
      />
    </aside>
  );
}

export function AdBanner300x250() {
  const pathname = usePathname() || '/';
  if (AD_FREE_PATH.test(pathname)) return null;

  const srcdoc = [
    '<script>',
    'atOptions = {',
    "  'key' : '" + BANNER_KEY + "',",
    "  'format' : 'iframe',",
    "  'height' : 250,",
    "  'width' : 300,",
    "  'params' : {}",
    '};',
    '</scr' + 'ipt>',
    '<script data-cfasync="false" src="' + BANNER_SRC + '"></scr' + 'ipt>',
  ].join('\n');

  return (
    <aside className="my-10 flex justify-center" aria-label="Advertisement">
      <iframe
        key={pathname}
        title="Advertisement"
        width={300}
        height={250}
        loading="lazy"
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-same-origin"
        srcDoc={srcdoc}
        style={{ border: 0 }}
      />
    </aside>
  );
}

export function LayoutAdSlots() {
  const pathname = usePathname() || '/';
  if (AD_FREE_PATH.test(pathname)) return null;
  const isHome = pathname === '/' || pathname === '';

  return (
    <>
      {!isHome && <AdContainerZone />}
      <AdBanner300x250 />
    </>
  );
}
