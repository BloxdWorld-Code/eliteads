import { useEffect, useState } from 'react';
import './styles.css';

type BannerSize = '728x90' | '300x250' | '160x600';

interface AdCampaign {
  id: string;
  advertiser: string;
  size: BannerSize;
  svgPath: string;
  targetUrl: string;
  active: boolean;
}

const DIMENSIONS: Record<BannerSize, { w: number; h: number; label: string }> = {
  '728x90': { w: 728, h: 90, label: 'Leaderboard (728x90)' },
  '300x250': { w: 300, h: 250, label: 'Medium Rectangle (300x250)' },
  '160x600': { w: 160, h: 600, label: 'Wide Skyscraper (160x600)' },
};

export default function App() {
  const [size, setSize] = useState<BannerSize>('728x90');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [campaigns, setCampaigns] = useState<AdCampaign[]>([]);
  const [loading, setLoading] = useState(true);

  const baseUrl = window.location.origin + window.location.pathname.replace(/\/$/, '');
  const { w, h } = DIMENSIONS[size];

  const rotatingSnippet = `<iframe src="${baseUrl}/embed.html?size=${size}" width="${w}" height="${h}" style="border:none;overflow:hidden;" loading="lazy" title="EliteAds Banner"></iframe>`;

  useEffect(() => {
    fetch('./ads.json', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data: AdCampaign[]) => {
        const externalActive = data.filter(
          (ad) => ad.active && ad.advertiser !== 'EliteAds Network'
        );
        setCampaigns(externalActive);
      })
      .catch((err) => console.error('Failed to load campaigns:', err))
      .finally(() => setLoading(false));
  }, []);

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(key);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const buildDirectSnippet = (ad: AdCampaign) => {
    const dims = DIMENSIONS[ad.size] || { w: 728, h: 90 };
    return `<iframe src="${baseUrl}/embed.html?size=${ad.size}&id=${ad.id}" width="${dims.w}" height="${dims.h}" style="border:none;overflow:hidden;" loading="lazy" title="${ad.advertiser} Banner"></iframe>`;
  };

  const mailtoHref = `mailto:EliteAdss@proton.me?subject=${encodeURIComponent(
    `New Campaign Request (${size})`
  )}&body=${encodeURIComponent(
    `Hello EliteAds Team,\n\nI would like to request an ad campaign:\n- Preferred Size: ${size}\n- Brand / Advertiser Name: \n- Target Destination URL: \n- SVG Asset (Attach pure .svg file or paste SVG code below): \n\nPlease reply with approval and payment details. Thank you!`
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
        <p>Embed a rotating slot that automatically serves active pure-SVG campaigns.</p>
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

        <pre className="code-block">{rotatingSnippet}</pre>
        <button className="primary-btn" onClick={() => copyText(rotatingSnippet, 'rotating')}>
          {copiedId === 'rotating' ? 'Copied Snippet' : 'Copy Rotating Iframe Snippet'}
        </button>
      </section>

      <section className="card">
        <h2>2. Active Campaigns Directory</h2>
        <p>Live approved sponsors currently running across the EliteAds network.</p>

        {loading ? (
          <p className="muted-note">Loading active campaigns...</p>
        ) : campaigns.length === 0 ? (
          <div className="empty-state">
            <p>No external sponsor campaigns are live right now—house slots are open.</p>
          </div>
        ) : (
          <div className="directory-grid">
            {campaigns.map((ad) => (
              <div key={ad.id} className="directory-item">
                <div className="directory-meta">
                  <div>
                    <strong>{ad.advertiser}</strong>
                    <span className="badge">{ad.size}</span>
                  </div>
                  <a
                    href={ad.targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ext-link"
                  >
                    Visit Sponsor
                  </a>
                </div>
                <div className="directory-thumb">
                  <img src={ad.svgPath} alt={`${ad.advertiser} banner`} />
                </div>
                <button
                  className="secondary-btn"
                  onClick={() => copyText(buildDirectSnippet(ad), ad.id)}
                >
                  {copiedId === ad.id ? 'Copied Direct Embed' : 'Copy Direct Campaign Snippet'}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <h2>3. Request an Ad Campaign</h2>
        <p>
          Submit your pure SVG creative and destination URL via email. Once reviewed and approved,
          we will reply privately with onboarding and payment instructions.
        </p>
        <a className="primary-btn" href={mailtoHref}>
          Email EliteAdss@proton.me
        </a>
      </section>
    </div>
  );
}
