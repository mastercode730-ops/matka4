import React from 'react';
import { SITE_NAME, SITE_DOMAIN, WHATSAPP_URL, WHATSAPP_NUMBER } from '../constants';

const SHARE_URL = encodeURIComponent('https://matkasatta.biz/');
const SHARE_TEXT = encodeURIComponent('Check daily schedules, monthly record charts, and editorial guides on Matka Satta Biz');

const Footer = ({ onNavigate }) => {
  const handleNav = (page, e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
    } else {
      window.location.hash = page;
    }
  };

  return (
    <div
      style={{
        marginTop: 28,
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid rgba(16, 185, 129, 0.3)',
        background: 'rgba(9, 18, 16, 0.92)',
      }}
    >
      <div
        style={{
          padding: '22px 18px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 18,
          textAlign: 'left',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div>
          <h3 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 800, color: '#34d399' }}>
            {SITE_NAME}
          </h3>
          <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.6, color: 'rgba(255,255,255,0.75)' }}>
            Informational schedule tracker, historical monthly charts for Desawar, Gali, Faridabad, and Ghaziabad, and independent consumer-awareness articles.
          </p>
        </div>

        <div>
          <h3 style={{ margin: '0 0 8px', fontSize: 14, fontWeight: 700, color: '#ffffff' }}>
            Quick Navigation
          </h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6, fontSize: 13 }}>
            <li>
              <a href="/" onClick={(e) => handleNav('home', e)} style={{ color: '#d1fae5', textDecoration: 'none' }}>
                Home &amp; Live Schedule
              </a>
            </li>
            <li>
              <a href="/blog" onClick={(e) => handleNav('blog', e)} style={{ color: '#d1fae5', textDecoration: 'none' }}>
                Editorial / Blog
              </a>
            </li>
            <li>
              <a href="/privacy" onClick={(e) => handleNav('privacy', e)} style={{ color: '#d1fae5', textDecoration: 'none' }}>
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" onClick={(e) => handleNav('terms', e)} style={{ color: '#d1fae5', textDecoration: 'none' }}>
                Terms &amp; Conditions
              </a>
            </li>
            <li>
              <a href="/disclaimer" onClick={(e) => handleNav('disclaimer', e)} style={{ color: '#d1fae5', textDecoration: 'none' }}>
                Disclaimer
              </a>
            </li>
            <li>
              <a href="/sitemap.xml" style={{ color: '#fbbf24', textDecoration: 'underline', fontWeight: 600 }}>
                XML Sitemap
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 style={{ margin: '0 0 8px', fontSize: 14, fontWeight: 700, color: '#ffffff' }}>
            Support &amp; Share
          </h3>
          <div style={{ marginBottom: 10 }}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                padding: '7px 14px',
                borderRadius: 8,
                background: '#16a34a',
                color: '#ffffff',
                fontSize: 12.5,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              💬 WhatsApp Support ({WHATSAPP_NUMBER})
            </a>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <a
              href={`https://api.whatsapp.com/send?text=${SHARE_TEXT}%20${SHARE_URL}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                background: '#eab308',
                color: '#111827',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              WhatsApp Share
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${SHARE_URL}&text=${SHARE_TEXT}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                background: '#2563eb',
                color: '#ffffff',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Tweet
            </a>
            <a
              href={`https://pinterest.com/pin/create/button/?url=${SHARE_URL}&description=${SHARE_TEXT}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                background: '#dc2626',
                color: '#ffffff',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Pin
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${SHARE_URL}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                background: '#1d4ed8',
                color: '#ffffff',
                fontSize: 12,
                fontWeight: 700,
                textDecoration: 'none',
              }}
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 18px', textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.68)' }}>
        © 2018 - 2026 {SITE_NAME} &bull; {SITE_DOMAIN} &bull; Informational Reference Only (18+)
      </div>
    </div>
  );
};

export default Footer;
