"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, AudioLines, CalendarDays,
  ChevronDown, ChevronRight, CircleHelp, Crosshair, ExternalLink, FileImage,
  Gamepad2, Instagram, Layers3, Menu, MessageCircle, Play, Radio,
  ShieldCheck, Sparkles, Trophy, UserRound, Video, X, Youtube
} from "lucide-react";

const navigation = [
  ["Home", "home"], ["Profile", "profile"], ["Videos", "videos"],
  ["Collections", "collections"], ["My Flex", "flex"], ["CODM", "codm"],
  ["Tournaments", "tournaments"], ["Updates", "updates"], ["Music", "music"],
  ["Submit", "submit"], ["Accounts", "accounts"], ["Contact", "contact"]
] as const;

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-dot" />{children}</p>;
}

function SectionHead({ index, eyebrow, title, accent }: { index: string; eyebrow: string; title: string; accent: string }) {
  return <div className="section-heading"><div><Eyebrow>{eyebrow}</Eyebrow><h2 className="section-title">{title} <em>{accent}</em></h2></div><span className="section-number">{index}</span></div>;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} variants={reveal} initial={reduce ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.16 }}>{children}</motion.div>;
}

export default function Site() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [category, setCategory] = useState("All");
  const reduceMotion = useReducedMotion();

  const videos = useMemo(() => [
    { title: "Ranked highlights", type: "Gameplay", number: "01" },
    { title: "Sniper moments", type: "Gameplay", number: "02" },
    { title: "Selected edits", type: "Edits", number: "03" },
    { title: "Match memories", type: "Highlights", number: "04" }
  ].filter(v => category === "All" || v.type === category), [category]);

  const goTo = (label: string, id: string) => {
    setActive(label);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={() => setActive("Home")} aria-label="PRXNCE CODM home">
          <span className="wordmark-main">PRXNCE<span className="wordmark-dot">.</span></span>
          <span className="wordmark-sub">CODM / DIGITAL SPACE</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.slice(0, 8).map(([label, id]) => <button key={id} className={active === label ? "nav-link active" : "nav-link"} onClick={() => goTo(label, id)}>{label}</button>)}
          <div className="nav-more"><span>More</span><ChevronDown size={13}/><div className="nav-dropdown">{navigation.slice(8).map(([label,id]) => <button key={id} onClick={() => goTo(label,id)}>{label}<ArrowUpRight size={13}/></button>)}</div></div>
        </nav>
        <button className="top-cta" onClick={() => goTo("Contact", "contact")}>Get in touch <ArrowUpRight size={14}/></button>
        <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .22 }} aria-label="Mobile navigation">
          {navigation.map(([label,id], i) => <button key={id} onClick={() => goTo(label,id)}><span>{String(i + 1).padStart(2,"0")}</span>{label}<ChevronRight size={16}/></button>)}
        </motion.nav>}
      </AnimatePresence>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <Eyebrow>INDEPENDENT CREATOR / INDIA</Eyebrow>
          <motion.h1 initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .7 }}>A space built<br/>around <em>my world.</em></motion.h1>
          <motion.p className="hero-lede" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .2 }}>Gaming is one part of the story. Explore the content, collections, milestones and work behind the player.</motion.p>
          <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .35 }}>
            <button className="button-primary" onClick={() => goTo("Profile","profile")}>Explore the site <ArrowUpRight size={16}/></button>
            <button className="text-link" onClick={() => goTo("Videos","videos")}><span className="play-ring"><Play size={11} fill="currentColor"/></span> View videos</button>
          </motion.div>
          <div className="hero-meta"><span><span className="status-dot"/> PERSONAL SPACE — ONLINE</span><span>EST. 2026</span></div>
        </div>
        <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: .96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .9, delay: .12 }}>
          <div className="art-topline"><span>FIG. 001 — INTRODUCTION</span><span>PR / 01</span></div>
          <div className="portrait-placeholder"><div className="portrait-grid"/><div className="portrait-monogram">P<span>.</span></div><div className="portrait-caption"><span>YOUR PHOTO GOES HERE</span><span>REPLACEABLE ASSET</span></div></div>
          <div className="art-bottomline"><span>CREATOR / PLAYER / COLLECTOR</span><span>PERSONAL ARCHIVE</span></div><div className="art-index">01</div>
        </motion.div>
        <button className="hero-side-note" onClick={() => goTo("Profile","profile")}>SCROLL TO EXPLORE <ArrowDown size={14}/></button>
      </section>

      <section className="profile-band section-wrap" id="profile">
        <SectionHead index="01 / PROFILE" eyebrow="THE PERSON BEHIND THE PLAYER" title="More than a" accent="player tag."/>
        <div className="profile-grid"><Reveal><h2>A little about<br/><em>the person.</em></h2></Reveal><Reveal className="profile-copy"><p className="large-copy">I’m PRXNCE — a creator building a space for the things I play, make, collect and enjoy.</p><p className="muted">This is where the story, creator journey, real photos and selected milestones will live. Personal details and media can be updated as the site grows.</p><button className="inline-arrow" onClick={() => goTo("Contact","contact")}>Get in touch <ArrowUpRight size={15}/></button></Reveal></div>
        <div className="profile-facts"><div><span>01</span><b>Creator</b><small>Content & ideas</small></div><div><span>02</span><b>Player</b><small>Call of Duty: Mobile</small></div><div><span>03</span><b>Collector</b><small>Personal favourites</small></div></div>
      </section>

      <section className="work-section section-wrap" id="videos">
        <SectionHead index="02 / CONTENT" eyebrow="SELECTED CONTENT" title="Made to be" accent="watched."/>
        <div className="video-feature"><div className="video-screen"><div className="screen-crosshair"><span/><span/></div><div className="video-play"><Play fill="currentColor" size={20}/></div><span className="screen-label">GAMEPLAY / FEATURED VIDEO</span><span className="screen-index">VIDEO 001</span></div><div className="video-info"><Eyebrow>FEATURED VIDEO</Eyebrow><h3>One match.<br/><em>Many moments.</em></h3><p className="muted">A dedicated place for ranked matches, edits and memorable gameplay. Real video links can be added when the media is ready.</p><button className="inline-arrow" onClick={() => goTo("Submit","submit")}>Submit a video <ArrowUpRight size={15}/></button></div></div>
        <div className="filter-row"><span>VIDEO LIBRARY</span><div>{["All","Gameplay","Edits","Highlights"].map(c => <button key={c} className={category===c?"filter active":"filter"} onClick={() => setCategory(c)}>{c}</button>)}</div></div>
        <div className="content-cards">{videos.map(v => <motion.article layout key={v.number} className="content-card"><div className="card-top"><span>{v.number} / 04</span><Video size={18}/></div><div><h3>{v.title}</h3><p>{v.type} · Media slot ready</p></div><div className="card-bottom"><span>COMING SOON</span><ArrowUpRight size={16}/></div></motion.article>)}</div>
      </section>

      <section className="updates-section section-wrap" id="updates"><SectionHead index="03 / UPDATES" eyebrow="WHAT'S HAPPENING" title="The latest" accent="notes."/><div className="update-row"><span className="update-date">01 <small>— SOON</small></span><div><h3>Updates will appear here</h3><p>New videos, milestones, tournament announcements and important notes.</p></div><Radio size={18}/></div><div className="update-row"><span className="update-date">02 <small>— SOON</small></span><div><h3>More to come</h3><p>Only relevant updates. No unnecessary notifications or filler posts.</p></div><ArrowUpRight size={18}/></div></section>

      <section className="collections-section section-wrap" id="collections"><SectionHead index="04 / COLLECTIONS" eyebrow="CURATED SELECTION" title="Things worth" accent="keeping."/><div className="collection-grid"><article className="collection-tile"><div className="tile-art tile-weapons"><Crosshair size={70} strokeWidth={1}/><span className="tile-index">COLLECTION 01</span></div><div className="tile-footer"><div><span>GAMING / LOADOUTS</span><h3>Weapon & loadout archive</h3></div><ArrowUpRight size={18}/></div></article><article className="collection-tile"><div className="tile-art tile-objects"><Layers3 size={64} strokeWidth={1}/><span className="tile-index">COLLECTION 02</span></div><div className="tile-footer"><div><span>PERSONAL / FAVOURITES</span><h3>Selected favourites</h3></div><ArrowUpRight size={18}/></div></article></div></section>

      <section className="flex-section section-wrap" id="flex"><SectionHead index="05 / MY FLEX" eyebrow="PERSONAL HIGHLIGHTS" title="The moments" accent="that stay."/><p className="flex-intro">A place for achievements, memorable plays and milestones — selected moments, not a wall of random posts.</p><div className="flex-grid"><div className="flex-feature"><span>FEATURED MOMENT / 001</span><Sparkles size={30}/><h3>Milestones<br/><em>and memories.</em></h3><p>Highlight slots can be filled with your real screenshots and clips.</p></div><div className="flex-side"><div><Trophy size={22}/><b>Achievements</b><span>Personal milestones</span></div><div><Crosshair size={22}/><b>Ranked moments</b><span>Selected gameplay</span></div><div><Layers3 size={22}/><b>Favourite items</b><span>Curated collection</span></div></div></div></section>

      <section className="codm-section section-wrap" id="codm"><div className="codm-panel"><div className="codm-content"><Eyebrow>CALL OF DUTY: MOBILE</Eyebrow><h2>Built around<br/><em>the game.</em></h2><p>Explore the player profile, favourite weapons, ranked identity and selected in-game details in one clear place.</p><button className="button-light" onClick={() => goTo("Tournaments","tournaments")}>Explore gaming <ArrowUpRight size={15}/></button></div><div className="codm-mark"><Crosshair size={115} strokeWidth={.7}/><span>PLAYER / PROFILE</span></div><div className="codm-orbit"/><div className="codm-orbit orbit-two"/></div></section>

      <section className="tournament-section section-wrap" id="tournaments"><SectionHead index="06 / TOURNAMENTS" eyebrow="COMPETITIVE EVENTS" title="Play for the" accent="moment."/><div className="tournament-intro"><p className="large-copy">Tournament information, registrations and results — organised in one straightforward place.</p><span className="event-status"><span className="status-dot"/> EVENT DETAILS COMING SOON</span></div><div className="tournament-grid"><article><CalendarDays size={23}/><span>01 / EVENTS</span><h3>Upcoming tournaments</h3><p>Dates, format, eligibility and rules will be shown clearly for each event.</p></article><article><UserRound size={23}/><span>02 / REGISTRATION</span><h3>Player & team entry</h3><p>Simple registration with only the information needed to participate.</p></article><article><Trophy size={23}/><span>03 / RESULTS</span><h3>Fixtures & standings</h3><p>Match schedule, results and final standings in one view.</p></article></div><p className="small-note"><ShieldCheck size={14}/> No passwords, OTPs or private game login details will ever be requested.</p></section>

      <section className="music-section section-wrap" id="music"><SectionHead index="07 / MUSIC" eyebrow="OPTIONAL LISTENING" title="A quieter" accent="atmosphere."/><div className="music-card"><div className="music-icon"><AudioLines size={25}/></div><div className="music-text"><span>INSTRUMENTAL / AMBIENT</span><h3>Background soundtrack</h3><p>Soft instrumental music, always optional. A real audio track will be added before this player is activated.</p></div><button className="music-toggle" disabled title="Audio track will be added later"><Play size={15}/> Track pending</button></div><p className="small-note">Music will never autoplay. Visitors choose when to play or pause it.</p></section>

      <section className="submit-section section-wrap" id="submit"><SectionHead index="08 / SUBMISSIONS" eyebrow="SEND A REQUEST" title="Share or" accent="ask."/><div className="submit-layout"><div><p className="large-copy">Have a video, a photo, a question or a problem to share?</p><p className="muted">Use the submission centre to send content for review or contact about CODM and other enquiries. Submissions stay private unless approved for publication.</p><div className="submit-types"><div><FileImage size={19}/><span>Photos & videos</span></div><div><CircleHelp size={19}/><span>Questions & support</span></div><div><MessageCircle size={19}/><span>General enquiries</span></div></div></div><div className="submit-panel"><span>SUBMISSION CENTRE</span><h3>Send your details</h3><p>The secure upload and reply system will be connected during the backend setup.</p><button className="button-primary" onClick={() => goTo("Contact","contact")}>Go to contact <ArrowUpRight size={15}/></button><small>Never send passwords, OTPs or account credentials.</small></div></div></section>

      <section className="accounts-section section-wrap" id="accounts"><SectionHead index="09 / ACCOUNTS" eyebrow="FIND ME ONLINE" title="Across the" accent="platforms."/><div className="account-grid"><a href="#contact" className="account-note"><span className="account-symbol"><Instagram size={21}/></span><span><b>Instagram</b><small>Creator updates & reels</small></span><ExternalLink size={15}/></a><a href="#contact" className="account-note"><span className="account-symbol"><Youtube size={21}/></span><span><b>YouTube</b><small>Videos & gameplay</small></span><ExternalLink size={15}/></a><a href="#contact" className="account-note"><span className="account-symbol"><Gamepad2 size={21}/></span><span><b>CODM</b><small>Player profile</small></span><ExternalLink size={15}/></a></div><p className="small-note">Official profile links can be added here when ready.</p></section>

      <section className="faq-section section-wrap"><SectionHead index="10 / QUICK HELP" eyebrow="BEFORE YOU ASK" title="A few useful" accent="answers."/><div className="faq-list">{[{q:"Can I submit my own photos or videos?",a:"Yes. The submission centre is planned for media uploads. Files will be reviewed privately before anything is published."},{q:"Can I ask a CODM-related question?",a:"Yes. General gameplay and account-support enquiries can be sent through the contact system. Never share passwords or OTPs."},{q:"Will tournament registration be complicated?",a:"No. The aim is a short form with clear rules and only essential participant details."},{q:"Can I use the website without music?",a:"Yes. Music will be optional and will not autoplay."}].map((item,i)=><div className="faq-item" key={item.q}><button onClick={() => setFaqOpen(faqOpen===i?null:i)} aria-expanded={faqOpen===i}><span>{item.q}</span><ChevronDown className={faqOpen===i?"turned":""} size={18}/></button><AnimatePresence>{faqOpen===i&&<motion.p initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>{item.a}</motion.p>}</AnimatePresence></div>)}</div></section>

      <footer className="footer section-wrap" id="contact"><div className="footer-top"><div><Eyebrow>CONTACT / ENQUIRIES</Eyebrow><h2>Let’s talk<br/><em>properly.</em></h2><p className="muted">For questions, collaborations and general enquiries.</p></div><button className="footer-contact" onClick={() => goTo("Submit","submit")}>Use the submission centre <ArrowUpRight size={17}/></button></div><div className="footer-bottom"><a className="wordmark" href="#home"><span className="wordmark-main">PRXNCE<span className="wordmark-dot">.</span></span><span className="wordmark-sub">CODM / DIGITAL SPACE</span></a><span>DESIGNED TO STAY CLEAR.</span><span>© 2026 PRXNCE CODM</span></div></footer>
    </main>
  );
}
