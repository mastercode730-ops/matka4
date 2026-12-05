import React, { useState, useEffect, useCallback } from "react";
import {
  WHATSAPP_URL,
  WHATSAPP_NUMBER,
  SITE_NAME,
  SITE_DOMAIN,
} from "./constants";
import { fetchTodayResults, fetchMonthlyChart, fetchAnnouncement } from "./api";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsConditions from "./components/TermsConditions";
import Disclaimer from "./components/Disclaimer";
import Footer from "./components/Footer";
import {
  BlogHomePreview,
  BlogListPage,
  BlogArticlePage,
} from "./components/BlogSection";
import { findBlogByPath } from "./data/blogs";
import { applyPageSEO } from "./utils/seo";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const REFRESH_MS = 15_000;

const resolveRouteState = () => {
  if (typeof window === "undefined") return "home";
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, "") || "/";
  if (path === "/privacy" || path === "/privacy-policy") return "privacy";
  if (path === "/terms" || path === "/terms-and-conditions" || path === "/terms-conditions") return "terms";
  if (path === "/disclaimer") return "disclaimer";
  if (path === "/blog" || path === "/blogs" || path === "/articles") return "blog";
  const matchedBlog = findBlogByPath(path);
  if (matchedBlog) return matchedBlog.path;

  const hash = window.location.hash.toLowerCase();
  if (hash === "#privacy") return "privacy";
  if (hash === "#terms") return "terms";
  if (hash === "#disclaimer") return "disclaimer";
  if (hash === "#blog") return "blog";
  return "home";
};

export default function App() {
  const [games, setGames] = useState([]);
  const [todayDate, setTodayDate] = useState("");
  const [yesterdayDate, setYDate] = useState("");
  const [searchQ, setSearchQ] = useState("");
  const [syncing, setSyncing] = useState(false);
  const [chartMonth, setChartMonth] = useState(() =>
    String(new Date().getMonth() + 1).padStart(2, "0"),
  );
  const [chartYear, setChartYear] = useState(() =>
    String(new Date().getFullYear()),
  );
  const [chartData, setChartData] = useState(null);
  const [announcement, setAnnouncement] = useState(null);
  const [activePage, setActivePage] = useState(() => resolveRouteState());

  const activeBlogPost = findBlogByPath(activePage);
  const isBlogView = activePage === "blog" || Boolean(activeBlogPost);

  useEffect(() => {
    applyPageSEO({ page: activePage, blogPost: activeBlogPost });
  }, [activePage, activeBlogPost]);

  useEffect(() => {
    const syncRoute = () => {
      setActivePage(resolveRouteState());
    };
    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("popstate", syncRoute);
    return () => {
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("popstate", syncRoute);
    };
  }, []);

  const navigateTo = (page, e) => {
    if (e && e.preventDefault) e.preventDefault();
    const matchedBlog = findBlogByPath(page);
    if (matchedBlog) {
      setActivePage(matchedBlog.path);
      try {
        window.history.pushState(null, "", matchedBlog.path);
      } catch (err) {}
    } else if (page === "blog" || page === "/blog") {
      setActivePage("blog");
      try {
        window.history.pushState(null, "", "/blog");
      } catch (err) {}
    } else if (page === "home" || page === "/") {
      setActivePage("home");
      try {
        window.history.pushState(null, "", "/");
      } catch (err) {}
    } else if (page === "privacy" || page === "terms" || page === "disclaimer") {
      setActivePage(page);
      try {
        window.history.pushState(null, "", `/${page}`);
      } catch (err) {}
    } else {
      setActivePage("home");
      try {
        window.history.pushState(null, "", "/");
      } catch (err) {}
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const loadResults = useCallback(async () => {
    try {
      setSyncing(true);
      const json = await fetchTodayResults();
      const annJson = await fetchAnnouncement();
      if (annJson && annJson.success) setAnnouncement(annJson);
      if (json && json.success && Array.isArray(json.data)) {
        setGames(json.data);
        if (json.today_date) setTodayDate(json.today_date);
        if (json.yesterday_date) setYDate(json.yesterday_date);
      }
    } catch (e) {
      console.warn("[Matka4] API failed:", e.message);
    } finally {
      setTimeout(() => setSyncing(false), 800);
    }
  }, []);

  useEffect(() => {
    loadResults();
    const id = setInterval(loadResults, REFRESH_MS);
    return () => clearInterval(id);
  }, [loadResults]);

  const loadChart = useCallback(async (month, year) => {
    try {
      const json = await fetchMonthlyChart(month, year);
      if (json && json.success && json.rows) {
        const sortedRows = [...json.rows].sort((a, b) => Number(a.day) - Number(b.day));
        setChartData({ ...json, rows: sortedRows });
      }
    } catch (e) {
      console.warn("[Matka4] Chart API failed:", e.message);
    }
  }, []);

  useEffect(() => {
    loadChart(chartMonth, chartYear);
  }, [loadChart, chartMonth, chartYear]);

  const filtered = searchQ
    ? games.filter(
        (g) =>
          g.name.toLowerCase().includes(searchQ.toLowerCase()) ||
          g.code.toLowerCase().includes(searchQ.toLowerCase()),
      )
    : games;

  const spotlightGame =
    games.find((g) => g.is_highlight && g.is_main) || games[0];

  const goToMonth = (month, year) => {
    setChartMonth(month);
    setChartYear(year);
  };

  const mIdx = parseInt(chartMonth, 10) - 1;
  const prevMIdx = mIdx === 0 ? 11 : mIdx - 1;
  const prevYear = mIdx === 0 ? parseInt(chartYear) - 1 : parseInt(chartYear);
  const nextMIdx = mIdx === 11 ? 0 : mIdx + 1;
  const nextYear = mIdx === 11 ? parseInt(chartYear) + 1 : parseInt(chartYear);
  const todayDay = todayDate ? todayDate.split("-")[2] : "";

  const fmtFullDate = (d) => {
    if (!d) return "—";
    return new Date(d).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const SpinnerIcon = () => (
    <span className="wait-spinner" title="लाइव रिजल्ट का इंतज़ार">
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="9.5" />
        <line className="clock-hand" x1="12" y1="12" x2="12" y2="6.5" />
      </svg>
    </span>
  );

  return (
    <div id="wrapper">
      {/* ── BREAKING RESULT FLASH BAR ── */}
      {!isBlogView && spotlightGame && (
        <div className="lrs">
          <span className="lrs-tag">
            <i className="lrs-dot" />
            अभी आया रिजल्ट
          </span>
          <span className="lrs-game">{spotlightGame.name}</span>
          <span className="lrs-time">({spotlightGame.draw_time})</span>
          <span className="lrs-arrow">&#10148;</span>
          <span className="lrs-num">
            {!spotlightGame.today_number ||
            spotlightGame.today_number === "XX" ||
            spotlightGame.today_number === "--"
              ? "??"
              : spotlightGame.today_number}
          </span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa-life"
            style={{ padding: "3px 12px", fontSize: "11px", marginLeft: 8 }}
          >
            💬 WhatsApp
          </a>
        </div>
      )}

      {/* ── HEADER ── */}
      <header className="header-life">
        {activePage === "home" ? (
          <h1
            style={{ cursor: "pointer" }}
            onClick={(e) => navigateTo("home", e)}
          >
            {SITE_NAME}
          </h1>
        ) : (
          <div
            className="site-brand-title"
            style={{ cursor: "pointer" }}
            onClick={(e) => navigateTo("home", e)}
          >
            {SITE_NAME}
          </div>
        )}
        <div className="sub">
          {fmtFullDate(todayDate || new Date())} &bull; {SITE_DOMAIN}
        </div>
        <div
          style={{
            marginTop: 10,
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="/"
            onClick={(e) => navigateTo("home", e)}
            className={`life-btn ${activePage === "home" ? "active" : ""}`}
            style={{ padding: "6px 14px", textDecoration: "none" }}
          >
            🏠 Home
          </a>
          <a
            href="/blog"
            onClick={(e) => navigateTo("blog", e)}
            className={`life-btn ${isBlogView ? "active" : ""}`}
            style={{ padding: "6px 14px", textDecoration: "none" }}
          >
            📰 Editorial / Blog
          </a>
          <a
            href="/privacy"
            onClick={(e) => navigateTo("privacy", e)}
            className={`life-btn ${activePage === "privacy" ? "active" : ""}`}
            style={{ padding: "6px 14px", textDecoration: "none" }}
          >
            🔒 Privacy Policy
          </a>
          <a
            href="/terms"
            onClick={(e) => navigateTo("terms", e)}
            className={`life-btn ${activePage === "terms" ? "active" : ""}`}
            style={{ padding: "6px 14px", textDecoration: "none" }}
          >
            📜 Terms & Conditions
          </a>
          <a
            href="/disclaimer"
            onClick={(e) => navigateTo("disclaimer", e)}
            className={`life-btn ${activePage === "disclaimer" ? "active" : ""}`}
            style={{ padding: "6px 14px", textDecoration: "none" }}
          >
            ⚠️ Disclaimer
          </a>
          {!isBlogView && (
            <>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-life"
              >
                💬 खाईवाल WhatsApp सपोर्ट
              </a>
              <a
                href="https://www.Gabbar247.vip"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-life"
                style={{ backgroundColor: "#2d3748", borderColor: "#1a202c" }}
              >
                🔐 Login / Register
              </a>
            </>
          )}
        </div>
      </header>

      {/* ── LIVE ANNOUNCEMENT / ADVERTISEMENT BANNER ── */}
      {!isBlogView && announcement && announcement.active && announcement.text && (() => {
        const cleanNotice = announcement.text.replace(/downlaod/gi, "download");
        const hasUrl = /https?:\/\/[^\s]+/.test(cleanNotice);
        return (
          <div className="adv-banner" role="alert">
            <div className="adv-banner-inner">
              <span className="adv-badge">📢 SPECIAL NOTICE</span>
              {hasUrl ? (
                <span
                  className="adv-text"
                  dangerouslySetInnerHTML={{
                    __html: cleanNotice.replace(
                      /(https?:\/\/[^\s]+)/g,
                      '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>',
                    ),
                  }}
                />
              ) : (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="adv-text"
                  style={{ color: "inherit", textDecoration: "underline", fontWeight: 700 }}
                >
                  {cleanNotice} →
                </a>
              )}
            </div>
          </div>
        );
      })()}

      {/* ── CONDITIONAL ROUTING: BLOG & LEGAL PAGES vs HOME ── */}
      {activeBlogPost && (
        <BlogArticlePage post={activeBlogPost} onNavigate={navigateTo} />
      )}
      {activePage === "blog" && <BlogListPage onNavigate={navigateTo} />}
      {activePage === "privacy" && (
        <PrivacyPolicy onBack={(e) => navigateTo("home", e)} />
      )}
      {activePage === "terms" && (
        <TermsConditions onBack={(e) => navigateTo("home", e)} />
      )}
      {activePage === "disclaimer" && (
        <Disclaimer onBack={(e) => navigateTo("home", e)} />
      )}

      {activePage === "home" && (

      <div className="wrap">
        {/* ── WHATSAPP BANNER ── */}
        <div className="wa-life-banner">
          <div>
            <div className="wa-life-title">
              👑 सीधा खाईवाल दरबार &bull; 100% SATTA KING LIFE
            </div>
            <div className="wa-life-sub">
              सिंगल जोड़ी और हरूफ प्राप्त करने के लिए WhatsApp करें:{" "}
              {WHATSAPP_NUMBER}
            </div>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa-life"
          >
            📲 WhatsApp चैट
          </a>
        </div>

        {/* ── HERO LIVE CARD ── */}
        {spotlightGame && (
          <div className="hero-card-life">
            <span className="hero-chip-life">
              &#9210; सुपरफास्ट लाइव रिजल्ट (LIVE DRAW)
            </span>
            <div style={{ fontSize: "28px", fontWeight: 900, color: "#fff" }}>
              {spotlightGame.name}
            </div>
            <div className="hero-number-life">
              {!spotlightGame.today_number ||
              spotlightGame.today_number === "XX" ||
              spotlightGame.today_number === "--" ? (
                <SpinnerIcon />
              ) : (
                spotlightGame.today_number
              )}
            </div>
            <div style={{ color: "var(--dim)", fontSize: "14px" }}>
              समय: <b style={{ color: "#fff" }}>{spotlightGame.draw_time}</b>{" "}
              &nbsp;|&nbsp; कल का नंबर:{" "}
              <b style={{ color: "var(--emerald)" }}>
                {spotlightGame.yesterday_number || "—"}
              </b>
            </div>
          </div>
        )}

        {/* ── SEARCH BAR ── */}
        <div style={{ margin: "20px 0 10px" }}>
          <input
            type="text"
            style={{
              width: "100%",
              padding: "12px 18px",
              border: "1px solid var(--line)",
              borderRadius: "12px",
              fontSize: "15px",
              background: "#18181b",
              color: "#fff",
              outline: "none",
            }}
            placeholder="🔍 गेम सर्च करें (Gali, Desawar, Faridabad, Ghaziabad...)"
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
          />
        </div>

        {/* ── RESULTS GRID ── */}
        <h2
          id="live-results"
          style={{
            margin: "28px 0 12px",
            fontSize: "20px",
            fontWeight: 800,
            color: "var(--emerald)",
          }}
        >
          ⚡ सभी सट्टा बाज़ार परिणाम (ALL LIVE RESULTS)
        </h2>

        <div className="results-grid-life">
          {filtered.map((g) => {
            const isPending =
              !g.today_number ||
              g.today_number === "XX" ||
              g.today_number === "--";

            return (
              <div key={g.code} className="card-life">
                <div>
                  <div
                    style={{ fontSize: "17px", fontWeight: 800, color: "#fff" }}
                  >
                    {g.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "12px",
                      color: "var(--dim)",
                      marginTop: 4,
                    }}
                  >
                    ⏰ {g.draw_time} &nbsp;|&nbsp; कल:{" "}
                    {g.yesterday_number || "—"}
                  </div>
                </div>
                <div
                  className={`card-life-badge ${isPending ? "pending" : ""}`}
                >
                  {isPending ? <SpinnerIcon /> : g.today_number}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── MONTHLY ARCHIVE TABLE ── */}
        <h2
          id="monthly-chart"
          style={{
            margin: "40px 0 12px",
            fontSize: "20px",
            fontWeight: 800,
            color: "var(--emerald)",
          }}
        >
          📊 मासिक रिकॉर्ड चार्ट &mdash;{" "}
          {chartData
            ? `${MONTH_NAMES[parseInt(chartData.month, 10) - 1]?.toUpperCase()} ${chartData.year}`
            : "ARCHIVE"}
        </h2>

        <div className="archive-card-life">
          <table className="table-life" aria-label="Monthly Archive Chart">
            <thead>
              <tr>
                <th style={{ width: 60 }}>तारीख</th>
                <th>DESAWAR</th>
                <th>FARIDABAD</th>
                <th>GAZIYABAD</th>
                <th>GALI</th>
              </tr>
            </thead>
            <tbody>
              {chartData?.rows?.map((r) => {
                const isToday = r.day === todayDay;
                const hasNum = (val) => val && val !== "XX" && val !== "--";
                return (
                  <tr key={r.day} className={isToday ? "today-row" : ""}>
                    <td>
                      <b>{r.day}</b>
                    </td>
                    <td className={hasNum(r.DS) ? "has-num" : ""}>
                      {r.DS === "XX" && isToday ? <SpinnerIcon /> : r.DS || "—"}
                    </td>
                    <td className={hasNum(r.FB) ? "has-num" : ""}>
                      {r.FB === "XX" && isToday ? <SpinnerIcon /> : r.FB || "—"}
                    </td>
                    <td className={hasNum(r.GB) ? "has-num" : ""}>
                      {r.GB === "XX" && isToday ? <SpinnerIcon /> : r.GB || "—"}
                    </td>
                    <td className={hasNum(r.GL) ? "has-num" : ""}>
                      {r.GL === "XX" && isToday ? <SpinnerIcon /> : r.GL || "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="life-nav-btns">
            <button
              className="life-btn"
              onClick={() =>
                goToMonth(
                  String(prevMIdx + 1).padStart(2, "0"),
                  String(prevYear),
                )
              }
            >
              ← {MONTH_NAMES[prevMIdx]?.substring(0, 3)} {prevYear}
            </button>
            <button
              className="life-btn"
              onClick={() =>
                goToMonth(
                  String(nextMIdx + 1).padStart(2, "0"),
                  String(nextYear),
                )
              }
            >
              {MONTH_NAMES[nextMIdx]?.substring(0, 3)} {nextYear} →
            </button>
          </div>
        </div>

        {/* ── LATEST EDITORIAL / BLOG ARTICLES ── */}
        <BlogHomePreview onNavigate={navigateTo} />

        {/* ── INFORMATIONAL GUIDE & FAQ SECTION ── */}
        <section
          id="faq"
          aria-labelledby="biz-faq-heading"
          style={{
            marginTop: 36,
            padding: "24px 20px",
            borderRadius: 16,
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid rgba(16, 185, 129, 0.25)",
          }}
        >
          <h2
            id="biz-faq-heading"
            style={{ fontSize: 20, fontWeight: 800, color: "var(--emerald)", margin: "0 0 12px" }}
          >
            📘 Satta King Life Guide &amp; Frequently Asked Questions
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.75, color: "rgba(255,255,255,0.82)", marginBottom: 16 }}>
            Matka Satta Biz organizes daily schedules, historical monthly record charts for Desawar, Gali, Faridabad, Ghaziabad, Delhi Bazar, and Shree Ganesh, and independent regulatory explainers in a clean mobile-friendly layout. All entries are published strictly for informational and statistical reference.
          </p>
          <div style={{ display: "grid", gap: 12 }}>
            <article style={{ padding: "14px 16px", borderRadius: 12, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#ffffff", margin: "0 0 6px" }}>
                Which markets are listed in the Matka Satta Biz monthly chart?
              </h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.78)", margin: 0 }}>
                Our monthly archive displays chronological daily records from day 01 to day 31 for Desawar, Faridabad, Ghaziabad, and Gali, with selectors covering 2022 through 2026.
              </p>
            </article>
            <article style={{ padding: "14px 16px", borderRadius: 12, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#ffffff", margin: "0 0 6px" }}>
                How can visitors verify updates and read regulatory explainers?
              </h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.78)", margin: 0 }}>
                Open our Editorial / Blog section to read sourced articles on India&apos;s Online Gaming Rules 2026, consumer awareness checklists, and verification practices.
              </p>
            </article>
            <article style={{ padding: "14px 16px", borderRadius: 12, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#ffffff", margin: "0 0 6px" }}>
                Does Matka Satta Biz accept wagers or sell guaranteed numbers?
              </h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "rgba(255,255,255,0.78)", margin: 0 }}>
                No. This website is an informational archive and educational publishing portal for adult readers (18+) and does not operate betting games or predict outcomes.
              </p>
            </article>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="footer-life">
          <div style={{ marginTop: 24 }}>
            <Footer onNavigate={navigateTo} />
          </div>
          <div style={{ marginTop: 16 }}>
            <select
              value={chartMonth}
              onChange={(e) => setChartMonth(e.target.value)}
              aria-label="Select month"
            >
              {MONTH_NAMES.map((m, i) => (
                <option key={m} value={String(i + 1).padStart(2, "0")}>
                  {m}
                </option>
              ))}
            </select>
            <select
              value={chartYear}
              onChange={(e) => setChartYear(e.target.value)}
              aria-label="Select year"
            >
              {[2026, 2025, 2024, 2023, 2022].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </footer>
      </div>
      )}

      {/* FLOATING WHATSAPP BUTTON */}
      {!isBlogView && (
        <div className="floating-wa">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="life-fab-wa"
          >
            💬 WhatsApp
          </a>
        </div>
      )}

      {/* FAB */}
      {!isBlogView && (
        <div className="floating-bar">
          <button className="life-fab" onClick={() => window.location.reload()}>
            ⚡ रिफ्रेश
          </button>
        </div>
      )}
    </div>
  );
}
