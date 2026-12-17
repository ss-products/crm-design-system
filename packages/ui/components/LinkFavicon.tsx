'use client';

import { useState } from 'react';

/** 구글폼은 s2 파비콘이 구글 문서 아이콘으로 나와서, 브랜드 아이콘을 직접 그립니다. */
function GoogleFormMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] bg-[#6C5CE7]"
    >
      <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="white">
        <circle cx="3" cy="3.2" r="0.9" />
        <rect x="5" y="2.6" width="4.4" height="1.2" rx="0.6" />
        <circle cx="3" cy="6.4" r="0.9" />
        <rect x="5" y="5.8" width="4.4" height="1.2" rx="0.6" />
        <circle cx="3" cy="9.6" r="0.9" />
        <rect x="5" y="9" width="4.4" height="1.2" rx="0.6" />
      </svg>
    </span>
  );
}

/** 구글 드라이브도 s2 파비콘이 정확하지 않아 브랜드 삼각형 로고를 직접 그립니다. */
function GoogleDriveMark() {
  return (
    <svg
      viewBox="0 0 87.3 78"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0"
    >
      <path
        d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z"
        fill="#0066da"
      />
      <path
        d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z"
        fill="#00ac47"
      />
      <path
        d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z"
        fill="#ea4335"
      />
      <path
        d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z"
        fill="#00832d"
      />
      <path
        d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
        fill="#2684fc"
      />
      <path
        d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"
        fill="#ffba00"
      />
    </svg>
  );
}

/** 캐치폼은 파비콘 대신 자체 마크(검은 라운드 박스 + C)로 표시합니다. */
function isCatchFormUrl(url: string): boolean {
  try {
    return new URL(url).hostname.toLowerCase().includes('catchform');
  } catch {
    return false;
  }
}

/**
 * 파비콘을 받아올 도메인입니다.
 * 구글 서비스는 링크 도메인이 모두 docs.google.com / drive.google.com 이라 그대로 쓰면
 * 폼·시트·문서가 전부 같은 아이콘으로 보입니다. 경로로 서비스를 구분해 각각의 도메인으로 바꿔 요청합니다.
 */
function resolveFaviconDomain(url: string): string | null {
  try {
    const { hostname, pathname } = new URL(url);
    const host = hostname.toLowerCase();

    if (host === 'forms.gle') return 'forms.google.com';
    if (host === 'drive.google.com') return 'drive.google.com';

    if (host.endsWith('docs.google.com')) {
      if (pathname.startsWith('/forms')) return 'forms.google.com';
      if (pathname.startsWith('/spreadsheets')) return 'sheets.google.com';
      if (pathname.startsWith('/presentation')) return 'slides.google.com';
      if (pathname.startsWith('/drive')) return 'drive.google.com';
      return 'docs.google.com';
    }

    return host;
  } catch {
    return null;
  }
}

/**
 * 신청 폼 링크가 어느 서비스인지 한눈에 보이도록 도메인 파비콘을 붙입니다.
 * 파비콘을 못 받아오면 자리만 비우고 링크 텍스트는 그대로 둡니다.
 */
export function LinkFavicon({ url }: { url: string }) {
  const [hasError, setHasError] = useState(false);

  if (isCatchFormUrl(url)) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] bg-ink-900 text-[9px] leading-none font-semibold text-white"
      >
        C
      </span>
    );
  }

  const iconDomain = resolveFaviconDomain(url);
  if (iconDomain === 'forms.google.com') return <GoogleFormMark />;
  if (iconDomain === 'drive.google.com') return <GoogleDriveMark />;
  if (!iconDomain || hasError) return null;

  return (
    /* 외부 도메인 아이콘이라 next/image 대신 img 를 씁니다. */
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://www.google.com/s2/favicons?domain=${iconDomain}&sz=32`}
      alt=""
      aria-hidden="true"
      loading="lazy"
      onError={() => setHasError(true)}
      className="h-3.5 w-3.5 shrink-0 rounded-[3px]"
    />
  );
}
