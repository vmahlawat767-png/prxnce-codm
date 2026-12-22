"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Menu, X, Play, Crosshair, Layers3,
  Radio, Music2, Instagram, Youtube, ChevronRight, CircleDot, UserRound
} from "lucide-react";

const nav = ["Profile", "Videos", "Updates", "Collections", "My Flex", "CODM", "Music", "Accounts"];
const cards = [
  { no: "01", title: "My Videos", desc: "Gameplay, moments and selected edits.", tag: "WATCH", icon: Play, href: "#videos" },
  { no: "02", title: "Collections", desc: "Weapon skins, favourites and curated finds.", tag: "EXPLORE", icon: Layers3, href: "#collections" },
  { no: "03", title: "CODM Profile", desc: "My loadouts, progress and ranked identity.", tag: "VIEW PROFILE", icon: Crosshair, href: "#codm" }
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-dot" />{children}</p>;
}

export default function Site() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Profile");
  const reduceMotion = useReducedMotion();

  const closeMenu = () => setMenuOpen(false);
  const goTo = (name: string) => {
    setActive(name);
    closeMenu();
    document.getElementById(name.toLowerCase().replaceAll(" ", "-"))?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <main>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="PRXNCE CODM home">
          <span className="wordmark-main">PRXNCE<span className="wordmark-dot">.</span></span>
          <span className="wordmark-sub">CODM / DIGITAL SPACE</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => (
            <button key={item} className={active === item ? "nav-link active" : "nav-link"} onClick={() => goTo(item)}>
              {item}
            </button>
          ))}
        </nav>
        <a className="top-cta" href="#contact">Get in touch <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {nav.map((item, i) => (
              <button key={item} onClick={() => goTo(item)}><span>0{i + 1}</span>{item}<ChevronRight size={16} /></button>
            ))}
            <a href="#contact" onClick={closeMenu}>Contact <ArrowUpRight size={15} /></a>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <Eyebrow>INDEPENDENT CREATOR / INDIA</Eyebrow>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
            A space built<br />around <em>my world.</em>
          </motion.h1>
          <p className="hero-lede">Gaming is one part of the story. This is where my identity, content, collections and everything I create come together.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#profile">Explore my space <ArrowUpRight size={16} /></a>
            <a className="text-link" href="#videos"><span className="play-ring"><Play size={11} fill="currentColor" /></span> View videos</a>
          </div>
          <div className="hero-meta">
            <span><span className="status-dot" /> PERSONAL SPACE — ONLINE</span>
            <span>EST. 2026</span>
          </div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .12 }}>
          <div className="art-topline"><span>FIG. 001 — INTRODUCTION</span><span>PR / 01</span></div>
          <div className="portrait-placeholder">
            <div className="portrait-grid" />
            <div className="portrait-monogram">P<span>.</span></div>
            <div className="portrait-caption"><span>YOUR PHOTO GOES HERE</span><span>REPLACEABLE ASSET</span></div>
          </div>
          <div className="art-bottomline"><span>CREATOR / PLAYER / COLLECTOR</span><span>26°N 75°E</span></div>
          <div className="art-index">01</div>
        </motion.div>
        <div className="hero-side-note">SCROLL TO EXPLORE <ArrowDownRight size={15} /></div>
      </section>

      <section className="profile-band section-wrap" id="profile">
        <div className="section-heading">
          <Eyebrow>THE PERSON BEHIND THE PLAYER</Eyebrow>
          <span className="section-number">01 / PROFILE</span>
        </div>
        <div className="profile-grid">
          <div>
            <h2>Not just a<br /><em>player tag.</em></h2>
          </div>
          <div className="profile-copy">
            <p className="large-copy">I’m PRXNCE — a creator building a space for the things I play, make, collect and enjoy.</p>
            <p className="muted">This profile will become the centre of the website. Your introduction, real photos, creator links and personal details can be added here whenever you’re ready.</p>
            <a className="inline-arrow" href="#contact">More about me <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className="work-section section-wrap" id="videos">
        <div className="section-heading">
          <div><Eyebrow>SELECTED CONTENT</Eyebrow><h2 className="section-title">Made to be <em>watched.</em></h2></div>
          <span className="section-number">02 / CONTENT</span>
        </div>
        <div className="video-feature">
          <div className="video-screen">
            <div className="screen-crosshair"><span /><span /></div>
            <div className="video-play"><Play fill="currentColor" size={20} /></div>
            <span className="screen-label">GAMEPLAY / FEATURED VIDEO</span>
            <span className="screen-index">VIDEO 001</span>
          </div>
          <div className="video-info">
            <Eyebrow>FEATURED VIDEO</Eyebrow>
            <h3>Your next<br /><em>highlight.</em></h3>
            <p className="muted">A dedicated place for your best ranked matches, edits and personal videos. Add a video link or upload your clip when ready.</p>
            <a className="inline-arrow" href="#contact">Add your first video <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="content-cards">
          {cards.map((card) => {
            const Icon = card.icon;
            return <a className="content-card" href={card.href} key={card.no}>
              <div className="card-top"><span>{card.no} / 03</span><Icon size={19} strokeWidth={1.5} /></div>
              <div><h3>{card.title}</h3><p>{card.desc}</p></div>
              <div className="card-bottom"><span>{card.tag}</span><ArrowUpRight size={16} /></div>
            </a>;
          })}
        </div>
      </section>

      <section className="updates-section section-wrap" id="updates">
        <div className="section-heading">
          <div><Eyebrow>WHAT'S HAPPENING</Eyebrow><h2 className="section-title">The latest <em>notes.</em></h2></div>
          <span className="section-number">03 / UPDATES</span>
        </div>
        <div className="update-row">
          <span className="update-date">01 <small>— SOON</small></span>
          <div><h3>First update coming soon</h3><p>New videos, milestones and announcements will appear here.</p></div>
          <Radio size={18} />
        </div>
      </section>

      <section className="collections-section section-wrap" id="collections">
        <div className="section-heading">
          <div><Eyebrow>CURATED BY PRXNCE</Eyebrow><h2 className="section-title">Things worth <em>keeping.</em></h2></div>
          <span className="section-number">04 / COLLECTIONS</span>
        </div>
        <div className="collection-grid">
          <div className="collection-tile tile-large"><div className="tile-art tile-weapons"><Crosshair size={42} strokeWidth={1} /></div><div className="tile-footer"><div><span>COLLECTION 01</span><h3>CODM collection</h3></div><ArrowUpRight /></div></div>
          <div className="collection-tile"><div className="tile-art tile-objects"><Layers3 size={36} strokeWidth={1} /></div><div className="tile-footer"><div><span>COLLECTION 02</span><h3>Personal picks</h3></div><ArrowUpRight /></div></div>
        </div>
      </section>

      <section className="flex-section section-wrap" id="my-flex">
        <div className="section-heading">
          <div><Eyebrow>OUTSIDE THE GAME</Eyebrow><h2 className="section-title">More to my <em>world.</em></h2></div>
          <span className="section-number">05 / MY FLEX</span>
        </div>
        <p className="flex-intro">Cars, tech, style, places and the little things that make the everyday interesting. A personal edit — not a store.</p>
        <div className="flex-tags"><span>01 / AUTOMOTIVE</span><span>02 / TECH & SETUP</span><span>03 / EVERYDAY FINDS</span><span>04 / PLACES</span></div>
      </section>

      <section className="codm-section section-wrap" id="codm">
        <div className="codm-panel">
          <div className="codm-orbit orbit-one" /><div className="codm-orbit orbit-two" />
          <div className="codm-content">
            <Eyebrow>CALL OF DUTY: MOBILE</Eyebrow>
            <h2>Built in the<br /><em>ranked arena.</em></h2>
            <p>My CODM profile, favourite weapons, ranked journey and gameplay identity — all in one place.</p>
            <a className="button-light" href="#contact">Explore CODM profile <ArrowUpRight size={15} /></a>
          </div>
          <div className="codm-mark"><Crosshair size={116} strokeWidth={0.65} /><span>PR / CODM</span></div>
        </div>
      </section>

      <section className="music-section section-wrap" id="music">
        <div className="section-heading">
          <div><Eyebrow>ON REPEAT</Eyebrow><h2 className="section-title">The <em>soundtrack.</em></h2></div>
          <span className="section-number">06 / MUSIC</span>
        </div>
        <div className="music-card"><div className="music-icon"><Music2 size={27} /></div><div className="music-text"><span>PERSONAL PLAYLIST</span><h3>Currently on repeat</h3><p>Add your playlist link when you're ready.</p></div><span className="music-soon">PLAYLIST / SOON</span></div>
      </section>

      <section className="accounts-section section-wrap" id="accounts">
        <div className="section-heading">
          <div><Eyebrow>ACCOUNT INFORMATION</Eyebrow><h2 className="section-title">The account <em>desk.</em></h2></div>
          <span className="section-number">07 / ACCOUNTS</span>
        </div>
        <div className="account-note">
          <div className="account-symbol"><UserRound size={25} /></div>
          <div><h3>Account listings & enquiries</h3><p>Details, availability and transparent information can be added here. Make sure any account transfer follows the game publisher’s current rules and terms.</p></div>
          <a className="inline-arrow" href="#contact">Enquire <ArrowUpRight size={15} /></a>
        </div>
      </section>

      <footer className="footer section-wrap" id="contact">
        <div className="footer-top">
          <div><Eyebrow>HAVE SOMETHING IN MIND?</Eyebrow><h2>Let's make<br /><em>something real.</em></h2></div>
          <a className="footer-contact" href="mailto:hello@prxncecodm.com">Get in touch <ArrowUpRight size={20} /></a>
        </div>
        <div className="footer-bottom">
          <a className="wordmark" href="#home"><span className="wordmark-main">PRXNCE<span className="wordmark-dot">.</span></span><span className="wordmark-sub">CODM / DIGITAL SPACE</span></a>
          <span>INDEPENDENT CREATOR / INDIA</span>
          <div className="social-links"><a href="#contact" aria-label="Instagram"><Instagram size={17} /></a><a href="#contact" aria-label="YouTube"><Youtube size={18} /></a></div>
          <span>© 2026 PRXNCE</span>
        </div>
      </footer>
    </main>
  );
}
