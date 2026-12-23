import React, { useState } from 'react';
import './styles.css';

type BannerSize = '728x90' | '300x250' | '160x600';

const DIMENSIONS: Record<BannerSize, { w: number; h: number; label: string }> = {
  '728x90': { w: 728, h: 90, label: 'Leaderboard (728x90)' },
  '300x250': { w: 300, h: 250, label: 'Medium Rectangle (300x250)' },
  '160x600': { w: 160, h: 600, label: 'Wide Skyscraper (160x600)' },
};

export default function App() {
  const [size, setSize] = useState<BannerSize>('728x90');
  const [copied, setCopied] = useState(false);

  const baseUrl = window.location.origin + window.location.pathname.replace(/\/$/, '');
  const { w, h } = DIMENSIONS[size];

  const snippet = `<iframe src="${baseUrl}/embed.html?size=${size}" width="${w}" height="${h}" style="border:none;overflow:hidden;" loading="lazy" title="EliteAds Banner"></iframe>`;

  const copySnippet = () => {
    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoHref = `mailto:EliteAdss@proton.me?subject=${encodeURIComponent(
    `New Campaign Request (${size})`
  )}&body=${encodeURIComponent(
    `Hello EliteAds Team,\n\nI would like to request an ad campaign:\n- Preferred Size: ${size}\n- Target Destination URL: \n- SVG Asset Link or Attached SVG Code: \n\nThank you!`
  )}`;

  return (
    <div className="container">
      <header className="header">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2">
          <polygon points="12 2 22 12 12 22 2 12 12 2" />
        </svg>
        <h1>EliteAds</h1>
      </header>

      <section className="card">
        <h2>1. Publisher Snippet Generator</h2>
        <div className="controls">
          {(Object.keys(DIMENSIONS) as BannerSize[]).map((key) => (
            <button
              key={key}
              className={size === key ? 'active' : ''}
              onClick={() => setSize(key)}
            >
              {DIMENSIONS[key].label}
            </button>
          ))}
        </div>

        <div className="preview-box">
          <iframe
            src={`./embed.html?size=${size}`}
            width={w}
            height={h}
            style={{ border: 'none', overflow: 'hidden' }}
            title="Ad Preview"
          />
        </div>

        <pre className="code-block">{snippet}</pre>
        <button className="primary-btn" onClick={copySnippet}>
          {copied ? 'Copied Snippet' : 'Copy Iframe Snippet'}
        </button>
      </section>

      <section className="card">
        <h2>2. Request an Ad Campaign</h2>
        <p>
          Submit your pure SVG creative and destination URL directly to our team for review and deployment.
        </p>
        <a className="primary-btn" href={mailtoHref}>
          Email EliteAdss@proton.me
        </a>
      </section>
    </div>
  );
}
