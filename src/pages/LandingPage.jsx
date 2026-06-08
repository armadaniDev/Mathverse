import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

/* ── GLOBAL STYLES ─────────────────────────────────────────── */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

*{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:'Jost',sans-serif;background:#0a0a08;color:#e8e0d0;overflow-x:hidden;}

:root{
  --gold:#c9a84c;
  --gold-light:#e8c97a;
  --gold-dim:#8a6f30;
  --cream:#f5efe4;
  --dark:#0a0a08;
  --dark2:#111109;
  --dark3:#1a1a14;
  --border:rgba(201,168,76,0.18);
  --border-hover:rgba(201,168,76,0.45);
  --text:#e8e0d0;
  --text-muted:#9a9080;
  --text-faint:#5a5448;
}

::selection{background:rgba(201,168,76,0.25);color:#f5efe4;}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-track{background:#0a0a08;}
::-webkit-scrollbar-thumb{background:var(--gold-dim);border-radius:2px;}

.serif{font-family:'Cormorant Garamond',serif;}
.gold{color:var(--gold);}
.gold-grad{background:linear-gradient(135deg,#c9a84c,#e8c97a,#c9a84c);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}

@keyframes fadeUp{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes shimmer{0%{background-position:-200% center;}100%{background-position:200% center;}}
@keyframes lineGrow{from{width:0;}to{width:60px;}}
@keyframes floatY{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
@keyframes float3d{0%,100%{transform:translateY(0) rotateX(0) rotateZ(0);}25%{transform:translateY(-8px) rotateX(2deg) rotateZ(1deg);}75%{transform:translateY(8px) rotateX(-2deg) rotateZ(-1deg);}}
@keyframes slideInRight{from{opacity:0;transform:translateX(100px);}to{opacity:1;transform:translateX(0);}}
@keyframes scrollLeft{0%{transform:translateX(0);}33.33%{transform:translateX(-33.33%);}66.66%{transform:translateX(-66.66%);}100%{transform:translateX(0);}}

.animate-hero{opacity:0;animation:fadeUp .9s ease forwards;}
.d1{animation-delay:.1s;} .d2{animation-delay:.3s;} .d3{animation-delay:.5s;} .d4{animation-delay:.7s;} .d5{animation-delay:.9s;}

.nav-link{color:var(--text-muted);font-size:13px;font-weight:400;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:color .3s;cursor:pointer;}
.nav-link:hover{color:var(--gold);}

.btn-gold{
  display:inline-flex;align-items:center;gap:8px;
  background:linear-gradient(135deg,#c9a84c,#e8c97a);
  color:#0a0a08;border:none;border-radius:0;
  padding:14px 36px;font-family:'Jost',sans-serif;font-size:13px;font-weight:600;
  letter-spacing:.12em;text-transform:uppercase;cursor:pointer;
  transition:transform .2s,box-shadow .2s;position:relative;overflow:hidden;
}
.btn-gold::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.15),transparent);opacity:0;transition:opacity .3s;}
.btn-gold:hover{transform:translateY(-2px);box-shadow:0 12px 40px rgba(201,168,76,.35);}
.btn-gold:hover::after{opacity:1;}

.btn-outline-gold{
  display:inline-flex;align-items:center;gap:8px;
  background:transparent;color:var(--gold);
  border:1px solid var(--border-hover);border-radius:0;
  padding:13px 34px;font-family:'Jost',sans-serif;font-size:13px;font-weight:500;
  letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:all .3s;
}
.btn-outline-gold:hover{background:rgba(201,168,76,.08);border-color:var(--gold);}

.service-card{
  border:1px solid var(--border);background:var(--dark3);
  padding:40px 36px;transition:all .4s;position:relative;overflow:hidden;cursor:pointer;
}
.service-card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);transform:scaleX(0);transition:transform .4s;}
.service-card:hover{border-color:var(--border-hover);background:#1f1f16;}
.service-card:hover::before{transform:scaleX(1);}

.skill-pill{display:inline-block;border:1px solid var(--border);padding:5px 14px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--text-muted);transition:all .3s;}
.skill-pill:hover{border-color:var(--gold-dim);color:var(--gold);}

.demo-tab{padding:10px 24px;font-family:'Jost',sans-serif;font-size:12px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;border:1px solid var(--border);background:transparent;color:var(--text-muted);cursor:pointer;transition:all .3s;}
.demo-tab.active{background:var(--gold);color:#0a0a08;border-color:var(--gold);}
.demo-tab:hover:not(.active){color:var(--gold);border-color:var(--gold-dim);}

.demo-screen{border:1px solid var(--border);background:var(--dark3);overflow:hidden;position:relative;}

@keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
@keyframes pulse-dot{0%,100%{transform:scale(1);opacity:1;}50%{transform:scale(1.4);opacity:.6;}}
@keyframes slide-bar{0%{width:0%;}100%{width:var(--w);}}
@keyframes game-move{0%{transform:translateX(0);}100%{transform:translateX(var(--dx,40px));}}
@keyframes ping{0%{transform:scale(1);opacity:.8;}100%{transform:scale(2.2);opacity:0;}}
@keyframes typewriter{from{width:0;}to{width:100%;}}
@keyframes apk-pop{0%{transform:scale(.8);opacity:0;}100%{transform:scale(1);opacity:1;}}

.plan-card{border:1px solid var(--border);background:var(--dark3);padding:40px 32px;position:relative;transition:all .35s;}
.plan-card.featured{border-color:var(--gold-dim);background:linear-gradient(160deg,rgba(201,168,76,.06),var(--dark3));}
.plan-card:hover{transform:translateY(-4px);}

.testi-card{border:1px solid var(--border);background:var(--dark3);padding:36px;position:relative;}
.testi-card::before{content:'"';position:absolute;top:-10px;left:28px;font-family:'Cormorant Garamond',serif;font-size:80px;color:var(--gold-dim);line-height:1;}

.process-card{border:1px solid var(--border);background:var(--dark3);padding:36px;position:relative;transition:all .3s;cursor:pointer;}
.process-card:hover{border-color:var(--border-hover);background:#1f1f16;transform:translateY(-2px);}
.process-card::before{content:attr(data-number);position:absolute;top:20px;right:20px;font-family:'Cormorant Garamond',serif;font-size:64px;color:var(--gold-dim);line-height:1;opacity:.5;}

.step-num{width:48px;height:48px;border:1px solid var(--border-hover);display:flex;align-items:center;justify-content:center;font-family:'Cormorant Garamond',serif;font-size:20px;color:var(--gold);flex-shrink:0;}

.form-input{width:100%;background:rgba(255,255,255,.04);border:1px solid var(--border);padding:14px 18px;font-family:'Jost',sans-serif;font-size:14px;color:var(--text);outline:none;transition:border-color .3s;}
.form-input:focus{border-color:var(--gold-dim);}
.form-input::placeholder{color:var(--text-faint);}
select.form-input option{background:#1a1a14;}

.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px);padding:20px;}
.modal-box{background:var(--dark2);border:1px solid var(--border-hover);width:100%;max-width:600px;max-height:90vh;overflow-y:auto;position:relative;}

.divider-gold{display:flex;align-items:center;gap:20px;margin:12px 0;}
.divider-gold::before,.divider-gold::after{content:'';flex:1;height:1px;background:var(--border);}

.progress-track{background:rgba(255,255,255,.06);height:2px;width:100%;position:relative;}
.progress-fill{height:2px;background:linear-gradient(90deg,var(--gold-dim),var(--gold));transition:width .5s ease;}
`;

/* ── DATA ───────────────────────────────────────────────────── */
const NAV = ["Layanan", "Keahlian", "Proses", "Testimoni", "Harga"];

const SERVICES = [
  {
    icon: "🌐",
    title: "Website Premium",
    tag: "Web",
    desc: "Landing page, company profile, portal, marketplace — dibangun dengan standar enterprise dan desain world-class.",
    base: 2500000,
  },
  {
    icon: "🎮",
    title: "Game Development",
    tag: "Game",
    desc: "Mobile game, web game, casual hingga mid-core. Unity, Phaser, Three.js — dari konsep hingga publish di store.",
    base: 7500000,
  },
  {
    icon: "📱",
    title: "Aplikasi Mobile",
    tag: "APK",
    desc: "Android & iOS native/hybrid. Flutter, React Native — UI premium, performa tinggi, UX yang intuitif.",
    base: 5000000,
  },
];

const SKILLS = [
  "React / Next.js",
  "Flutter",
  "Unity 3D",
  "Node.js",
  "Phaser.js",
  "Laravel",
  "Three.js",
  "Firebase",
  "PostgreSQL",
  "UI/UX Design",
  "REST API",
  "App Store Publish",
];

const PROCESS = [
  {
    n: "01",
    title: "Konsultasi Gratis",
    desc: "Ceritakan kebutuhan Anda. Kami dengarkan, analisis, dan berikan rekomendasi terbaik tanpa biaya.",
  },
  {
    n: "02",
    title: "Penawaran & Negosiasi",
    desc: "Kami kirimkan proposal detail dengan rincian fitur, timeline, dan harga. Anda bebas menegosiasikan sesuai budget.",
  },
  {
    n: "03",
    title: "Kontrak & DP",
    desc: "Setelah sepakat, kontrak digital ditandatangani. Pembayaran DP 50% untuk memulai pengerjaan.",
  },
  {
    n: "04",
    title: "Pengerjaan & Revisi",
    desc: "Tim kami mulai bekerja dengan update progress berkala. Revisi hingga 3x included tanpa biaya tambahan.",
  },
  {
    n: "05",
    title: "Serah Terima & Pelunasan",
    desc: "Proyek selesai, Anda review dan approve. Pelunasan 50% sebelum source code diserahkan.",
  },
];

const TESTIMONIALS = [
  {
    name: "Rizky Aditya",
    role: "CEO, Startup Fintech",
    rating: 5,
    text: "Desain yang dihasilkan melampaui ekspektasi kami. Tim sangat profesional dan responsif. Website kami kini convert 3x lebih tinggi.",
    init: "RA",
  },
  {
    name: "Nadya Putri",
    role: "Founder, EduTech App",
    rating: 5,
    text: "APK yang dibuat benar-benar premium. Sudah 50K+ download di Play Store dan rating 4.8. Luar biasa.",
    init: "NP",
  },
  {
    name: "Bagas Wicaksono",
    role: "Game Studio Owner",
    rating: 5,
    text: "Game pertama kami berhasil meraih 100K player aktif dalam sebulan. Kualitas top, harga sangat sepadan.",
    init: "BW",
  },
  {
    name: "Sheila Maharani",
    role: "Direktur, F&B Brand",
    rating: 5,
    text: "Company profile kami tampak kelas dunia. Klien internasional langsung terkesan. Worth every rupiah!",
    init: "SM",
  },
];

const PLANS = [
  {
    name: "Starter",
    price: 499000,
    period: "/bln",
    badge: "",
    color: "",
    features: [
      "1 Proyek aktif",
      "Support email 5x7",
      "Revisi 2x/proyek",
      "Hosting gratis 6 bln",
      "Basic maintenance",
    ],
  },
  {
    name: "Professional",
    price: 1299000,
    period: "/bln",
    badge: "Terpopuler",
    color: "gold",
    features: [
      "3 Proyek aktif",
      "Support WhatsApp 7x24",
      "Revisi unlimited",
      "Hosting + domain gratis",
      "Priority dev queue",
      "Monthly report",
    ],
  },
  {
    name: "Enterprise",
    price: null,
    period: "",
    badge: "Custom",
    color: "",
    features: [
      "Proyek tak terbatas",
      "Dedicated developer",
      "SLA 99.9% uptime",
      "On-site consultation",
      "Custom contract",
      "White-label option",
    ],
  },
];

/* ── HERO ILLUSTRATION ──────────────────────────────────────── */
function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 520"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: "100%",
        maxWidth: 500,
        animation: "float3d 6s ease-in-out infinite",
      }}
    >
      <defs>
        <clipPath id="screenClip">
          <rect x="0" y="0" width="220" height="148" rx="6" />
        </clipPath>
        <clipPath id="phoneClip">
          <rect x="0" y="0" width="88" height="160" rx="14" />
        </clipPath>
        <clipPath id="gameClip">
          <rect x="0" y="0" width="200" height="130" rx="6" />
        </clipPath>
      </defs>

      {/* ── LAPTOP / WEBSITE CARD ── */}
      <g transform="translate(18, 30)">
        <rect
          width="230"
          height="192"
          rx="10"
          fill="#1a1a14"
          stroke="#c9a84c"
          strokeWidth="0.8"
          strokeOpacity="0.35"
        />
        <text
          x="16"
          y="22"
          fontFamily="'Jost',sans-serif"
          fontSize="9"
          letterSpacing="2"
          fill="#c9a84c"
          opacity="0.7"
        >
          WEBSITE
        </text>
        <g transform="translate(5, 30)">
          <rect
            width="220"
            height="148"
            rx="7"
            fill="#0d0d0b"
            stroke="#c9a84c"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <rect x="5" y="5" width="210" height="138" rx="4" fill="#111109" />
          <rect x="5" y="5" width="210" height="22" rx="4" fill="#0a0a08" />
          <circle cx="18" cy="16" r="4" fill="#c0392b" opacity="0.8" />
          <circle cx="30" cy="16" r="4" fill="#e67e22" opacity="0.8" />
          <circle cx="42" cy="16" r="4" fill="#27ae60" opacity="0.8" />
          <rect
            x="55"
            y="10"
            width="100"
            height="12"
            rx="3"
            fill="#1a1a14"
            stroke="#c9a84c"
            strokeWidth="0.5"
            strokeOpacity="0.3"
          />
          <text
            x="62"
            y="20"
            fontFamily="monospace"
            fontSize="7"
            fill="#5a5448"
          >
            vertexstudio.id
          </text>
          <rect
            x="10"
            y="32"
            width="88"
            height="10"
            rx="2"
            fill="#c9a84c"
            opacity="0.7"
          />
          <rect
            x="10"
            y="46"
            width="140"
            height="6"
            rx="1"
            fill="#9a9080"
            opacity="0.35"
          />
          <rect
            x="10"
            y="56"
            width="120"
            height="6"
            rx="1"
            fill="#9a9080"
            opacity="0.25"
          />
          <rect
            x="10"
            y="70"
            width="56"
            height="18"
            rx="2"
            fill="#c9a84c"
            opacity="0.9"
          />
          <text
            x="15"
            y="83"
            fontFamily="sans-serif"
            fontSize="7"
            fill="#0a0a08"
            fontWeight="700"
          >
            Pesan Kini
          </text>
          <rect
            x="120"
            y="32"
            width="88"
            height="90"
            rx="4"
            fill="#1a1a14"
            stroke="#c9a84c"
            strokeWidth="0.6"
            strokeOpacity="0.2"
          />
          <rect
            x="134"
            y="46"
            width="60"
            height="8"
            rx="2"
            fill="#c9a84c"
            opacity="0.25"
          />
          <rect
            x="134"
            y="58"
            width="46"
            height="8"
            rx="2"
            fill="#c9a84c"
            opacity="0.15"
          />
          <rect
            x="134"
            y="70"
            width="54"
            height="8"
            rx="2"
            fill="#c9a84c"
            opacity="0.2"
          />
          <rect
            x="134"
            y="82"
            width="38"
            height="8"
            rx="2"
            fill="#c9a84c"
            opacity="0.12"
          />
          <rect
            x="5"
            y="126"
            width="210"
            height="17"
            rx="0"
            fill="#0d0d0b"
            opacity="0.8"
          />
          <rect x="12" y="131" width="30" height="5" rx="1" fill="#5a5448" />
          <rect x="50" y="131" width="30" height="5" rx="1" fill="#5a5448" />
          <rect x="90" y="131" width="30" height="5" rx="1" fill="#5a5448" />
        </g>
        <rect
          x="0"
          y="180"
          width="220"
          height="10"
          rx="3"
          fill="#111109"
          stroke="#c9a84c"
          strokeWidth="0.5"
          strokeOpacity="0.2"
        />
        <rect x="68" y="182" width="84" height="6" rx="2" fill="#1a1a14" />
      </g>

      {/* ── GAME CARD ── */}
      <g transform="translate(258, 18)">
        <rect
          width="210"
          height="198"
          rx="10"
          fill="#050510"
          stroke="#6c63ff"
          strokeWidth="0.8"
          strokeOpacity="0.5"
        />
        <text
          x="14"
          y="22"
          fontFamily="'Jost',sans-serif"
          fontSize="9"
          letterSpacing="2"
          fill="#a89df5"
          opacity="0.9"
        >
          GAME
        </text>
        <g transform="translate(5, 30)">
          <rect
            width="200"
            height="130"
            rx="6"
            fill="#080815"
            stroke="#6c63ff"
            strokeWidth="0.7"
            strokeOpacity="0.4"
          />
          <rect x="0" y="0" width="200" height="18" rx="6" fill="#0d0d1f" />
          <text
            x="10"
            y="13"
            fontFamily="monospace"
            fontSize="7"
            fill="#a89df5"
          >
            SCORE
          </text>
          <text
            x="42"
            y="13"
            fontFamily="monospace"
            fontSize="7"
            fill="#e8c97a"
            fontWeight="700"
          >
            2480
          </text>
          <text
            x="100"
            y="13"
            fontFamily="monospace"
            fontSize="7"
            fill="#a89df5"
          >
            LVL
          </text>
          <text
            x="118"
            y="13"
            fontFamily="monospace"
            fontSize="7"
            fill="#e8c97a"
            fontWeight="700"
          >
            3
          </text>
          <circle cx="22" cy="50" r="1" fill="white" opacity="0.5" />
          <circle cx="55" cy="38" r="1.5" fill="white" opacity="0.6" />
          <circle cx="80" cy="65" r="1" fill="white" opacity="0.4" />
          <circle cx="120" cy="42" r="1" fill="white" opacity="0.5" />
          <circle cx="160" cy="55" r="1.5" fill="white" opacity="0.7" />
          <circle cx="175" cy="38" r="1" fill="white" opacity="0.4" />
          <text x="18" y="50" fontSize="13" textAnchor="middle">
            👾
          </text>
          <text x="60" y="50" fontSize="13" textAnchor="middle">
            👾
          </text>
          <text x="102" y="50" fontSize="13" textAnchor="middle">
            👾
          </text>
          <text x="38" y="68" fontSize="11" textAnchor="middle">
            👾
          </text>
          <text x="80" y="68" fontSize="11" textAnchor="middle">
            👾
          </text>
          <rect
            x="99"
            y="80"
            width="3"
            height="12"
            rx="1.5"
            fill="#e8c97a"
            opacity="0.9"
          />
          <ellipse
            cx="100"
            cy="92"
            rx="5"
            ry="2"
            fill="#e8c97a"
            opacity="0.2"
          />
          <text x="100" y="118" fontSize="18" textAnchor="middle">
            🚀
          </text>
          <rect
            x="0"
            y="122"
            width="200"
            height="8"
            rx="0"
            fill="#6c63ff"
            opacity="0.07"
          />
        </g>
        <g transform="translate(5, 166)">
          <rect
            width="200"
            height="26"
            rx="6"
            fill="#0d0d1f"
            stroke="#6c63ff"
            strokeWidth="0.5"
            strokeOpacity="0.3"
          />
          <rect
            x="12"
            y="6"
            width="36"
            height="14"
            rx="4"
            fill="#1a1a2e"
            stroke="#a89df5"
            strokeWidth="0.7"
          />
          <text
            x="30"
            y="16"
            fontFamily="monospace"
            fontSize="9"
            textAnchor="middle"
            fill="#a89df5"
          >
            ◀
          </text>
          <rect
            x="54"
            y="6"
            width="36"
            height="14"
            rx="4"
            fill="#1a1a2e"
            stroke="#a89df5"
            strokeWidth="0.7"
          />
          <text
            x="72"
            y="16"
            fontFamily="monospace"
            fontSize="9"
            textAnchor="middle"
            fill="#a89df5"
          >
            ▶
          </text>
          <rect
            x="138"
            y="6"
            width="54"
            height="14"
            rx="4"
            fill="rgba(201,168,76,0.18)"
            stroke="#c9a84c"
            strokeWidth="0.7"
          />
          <text
            x="165"
            y="16"
            fontFamily="monospace"
            fontSize="7"
            textAnchor="middle"
            fill="#e8c97a"
            letterSpacing="1"
          >
            RESTART
          </text>
        </g>
      </g>

      {/* ── MOBILE APP CARD ── */}
      <g transform="translate(160, 260)">
        <rect
          width="160"
          height="238"
          rx="22"
          fill="#0d0d0b"
          stroke="#c9a84c"
          strokeWidth="1"
          strokeOpacity="0.5"
        />
        <text
          x="80"
          y="-10"
          fontFamily="'Jost',sans-serif"
          fontSize="9"
          letterSpacing="2"
          textAnchor="middle"
          fill="#c9a84c"
          opacity="0.7"
        >
          MOBILE APP
        </text>
        <rect x="46" y="8" width="68" height="14" rx="7" fill="#0a0a08" />
        <circle cx="80" cy="15" r="3" fill="#1a1a14" />
        <circle cx="80" cy="15" r="1.5" fill="#2a2a20" />
        <text x="18" y="34" fontFamily="monospace" fontSize="7" fill="#5a5448">
          09:41
        </text>
        <text
          x="125"
          y="34"
          fontFamily="monospace"
          fontSize="7"
          fill="#5a5448"
          textAnchor="end"
        >
          100%
        </text>
        <rect x="10" y="40" width="140" height="24" rx="4" fill="#111109" />
        <text
          x="20"
          y="56"
          fontFamily="'Cormorant Garamond',serif"
          fontSize="13"
          fill="#c9a84c"
        >
          Mau Pesan?
        </text>
        <rect
          x="10"
          y="68"
          width="140"
          height="16"
          rx="4"
          fill="rgba(255,255,255,0.04)"
          stroke="#c9a84c"
          strokeWidth="0.5"
          strokeOpacity="0.2"
        />
        <text x="18" y="79" fontFamily="sans-serif" fontSize="7" fill="#5a5448">
          🔍 Cari produk...
        </text>
        {/* grid produk */}
        {[
          { x: 10, y: 90, emoji: "☕", name: "Kopi Arabica", price: "45k" },
          { x: 80, y: 90, emoji: "🍵", name: "Green Tea", price: "38k" },
          { x: 10, y: 154, emoji: "🎂", name: "Matcha Cake", price: "55k" },
          { x: 80, y: 154, emoji: "🥐", name: "Croissant", price: "32k" },
        ].map((p) => (
          <g key={p.name} transform={`translate(${p.x}, ${p.y})`}>
            <rect
              width="64"
              height="58"
              rx="6"
              fill="#1a1a14"
              stroke="#c9a84c"
              strokeWidth="0.5"
              strokeOpacity="0.25"
            />
            <text x="32" y="24" fontSize="18" textAnchor="middle">
              {p.emoji}
            </text>
            <text
              x="32"
              y="39"
              fontFamily="sans-serif"
              fontSize="7"
              textAnchor="middle"
              fill="#e8e0d0"
            >
              {p.name}
            </text>
            <text
              x="32"
              y="50"
              fontFamily="sans-serif"
              fontSize="7"
              textAnchor="middle"
              fill="#c9a84c"
              fontWeight="700"
            >
              {p.price}
            </text>
          </g>
        ))}
        <rect x="0" y="218" width="160" height="20" rx="0" fill="#0a0a08" />
        <rect
          x="0"
          y="218"
          width="160"
          height="1"
          fill="#c9a84c"
          opacity="0.15"
        />
        <text x="40" y="231" fontSize="11" textAnchor="middle">
          🏠
        </text>
        <text x="120" y="231" fontSize="11" textAnchor="middle">
          🛒
        </text>
        <rect
          x="24"
          y="218"
          width="32"
          height="2"
          rx="1"
          fill="#c9a84c"
          opacity="0.85"
        />
      </g>

      {/* ── CONNECTOR LINES ── */}
      <line
        x1="133"
        y1="224"
        x2="200"
        y2="278"
        stroke="#c9a84c"
        strokeWidth="0.5"
        strokeOpacity="0.2"
        strokeDasharray="4 4"
      />
      <line
        x1="330"
        y1="216"
        x2="320"
        y2="278"
        stroke="#6c63ff"
        strokeWidth="0.5"
        strokeOpacity="0.2"
        strokeDasharray="4 4"
      />

      {/* ── SKILL BADGES ── */}
      {[
        { x: 14, y: 240, icon: "⚛️", label: "React", w: 74 },
        { x: 14, y: 268, icon: "🎨", label: "Flutter", w: 68 },
        { x: 14, y: 296, icon: "🎮", label: "Unity", w: 68 },
        { x: 390, y: 240, icon: "💚", label: "Node.js", w: 76 },
        { x: 394, y: 268, icon: "🔥", label: "Firebase", w: 74 },
        { x: 396, y: 296, icon: "📦", label: "Three.js", w: 72 },
      ].map((b) => (
        <g key={b.label} transform={`translate(${b.x}, ${b.y})`}>
          <rect
            width={b.w}
            height="22"
            rx="11"
            fill="#1a1a14"
            stroke="#c9a84c"
            strokeWidth="0.7"
            strokeOpacity="0.4"
          />
          <text
            x={b.w / 2}
            y="15"
            fontFamily="sans-serif"
            fontSize="9"
            textAnchor="middle"
            fill="#9a9080"
            letterSpacing="0.5"
          >
            {b.icon} {b.label}
          </text>
        </g>
      ))}

      {/* ── DOTS ── */}
      <circle cx="248" cy="80" r="3" fill="#c9a84c" opacity="0.5" />
      <circle cx="248" cy="180" r="3" fill="#6c63ff" opacity="0.4" />
      <circle cx="248" cy="350" r="2" fill="#c9a84c" opacity="0.3" />
      <circle cx="152" cy="400" r="2.5" fill="#c9a84c" opacity="0.4" />
      <circle cx="338" cy="400" r="2" fill="#6c63ff" opacity="0.35" />
    </svg>
  );
}

/* ── HOOKS ──────────────────────────────────────────────────── */
function useScrolled() {
  const [s, setS] = useState(false);
  useEffect(() => {
    const h = () => setS(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return s;
}
function useVisible(threshold = 0.12) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setV(true);
          o.disconnect();
        }
      },
      { threshold },
    );
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, [threshold]);
  return [ref, v];
}
function Reveal({ children, delay = 0, style = {} }) {
  const [ref, v] = useVisible();
  return (
    <div
      ref={ref}
      style={{
        opacity: v ? 1 : 0,
        transform: v ? "translateY(0)" : "translateY(24px)",
        transition: `opacity .7s ease ${delay}s,transform .7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ── ORDER MODAL ────────────────────────────────────────────── */
function OrderModal({ service, onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    detail: "",
    budget: "",
    timeline: "",
  });
  const [offer, setOffer] = useState(service.base);
  const [counter, setCounter] = useState(0);
  const [payMethod, setPayMethod] = useState("transfer");
  const [done, setDone] = useState(false);

  const totalSteps = 4;
  const pct = (((step - 1) / (totalSteps - 1)) * 100).toFixed(0);

  const fmt = (n) => "Rp " + Number(n).toLocaleString("id-ID");

  const canNext1 = form.name && form.phone && form.email;
  const canNext2 = form.detail && form.budget && form.timeline;

  function negotiate() {
    const userBudget = parseInt(form.budget.replace(/\D/g, "")) || 0;
    if (userBudget < service.base * 0.5) {
      setCounter(Math.round(service.base * 0.75));
    } else if (userBudget < service.base * 0.8) {
      setCounter(Math.round(service.base * 0.85));
    } else {
      setCounter(userBudget);
    }
    setOffer(userBudget > 0 ? userBudget : service.base);
  }

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-box">
        {/* Header */}
        <div
          style={{
            padding: "28px 36px 20px",
            borderBottom: "1px solid rgba(201,168,76,.12)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: ".15em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginBottom: 6,
                }}
              >
                Order Layanan
              </p>
              <h3
                className="serif"
                style={{ fontSize: 24, fontWeight: 400, color: "var(--cream)" }}
              >
                {service.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-muted)",
                fontSize: 20,
                cursor: "pointer",
                lineHeight: 1,
              }}
            >
              ✕
            </button>
          </div>
          {/* Progress */}
          {!done && (
            <div style={{ marginTop: 20 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
              >
                {["Identitas", "Kebutuhan", "Negosiasi", "Pembayaran"].map(
                  (l, i) => (
                    <span
                      key={l}
                      style={{
                        fontSize: 11,
                        letterSpacing: ".06em",
                        textTransform: "uppercase",
                        color: step > i ? "var(--gold)" : "var(--text-faint)",
                        fontWeight: step === i + 1 ? 600 : 400,
                      }}
                    >
                      {l}
                    </span>
                  ),
                )}
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: pct + "%" }} />
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: "32px 36px" }}>
          {done ? (
            /* SUCCESS */
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: 64, marginBottom: 20 }}>✨</div>
              <h3
                className="serif"
                style={{
                  fontSize: 32,
                  fontWeight: 300,
                  color: "var(--cream)",
                  marginBottom: 12,
                }}
              >
                Pesanan Diterima!
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  lineHeight: 1.7,
                  marginBottom: 8,
                }}
              >
                Tim kami akan menghubungi{" "}
                <strong style={{ color: "var(--gold)" }}>{form.phone}</strong>{" "}
                dalam 1×24 jam untuk konfirmasi.
              </p>
              <p style={{ color: "var(--text-faint)", fontSize: 13 }}>
                Nomor referensi:{" "}
                <span style={{ color: "var(--gold)", fontFamily: "monospace" }}>
                  VRX-{Date.now().toString().slice(-6)}
                </span>
              </p>
              <div
                style={{
                  margin: "32px 0",
                  padding: "20px",
                  border: "1px solid var(--border)",
                  background: "rgba(201,168,76,.04)",
                }}
              >
                <p
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                    marginBottom: 4,
                  }}
                >
                  Total Disepakati
                </p>
                <p
                  className="serif gold-grad"
                  style={{ fontSize: 36, fontWeight: 400 }}
                >
                  {fmt(counter || offer)}
                </p>
                <p
                  style={{
                    fontSize: 12,
                    color: "var(--text-faint)",
                    marginTop: 4,
                  }}
                >
                  Pembayaran via{" "}
                  {payMethod === "transfer" ? "Bank Transfer" : "E-Wallet"}
                </p>
              </div>
              <button className="btn-gold" onClick={onClose}>
                Kembali ke Beranda
              </button>
            </div>
          ) : step === 1 ? (
            /* STEP 1: IDENTITY */
            <div>
              <h4
                className="serif"
                style={{
                  fontSize: 22,
                  fontWeight: 300,
                  color: "var(--cream)",
                  marginBottom: 24,
                }}
              >
                Data Diri Anda
              </h4>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div>
                  <label
                    style={{
                      fontSize: 11,
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    className="form-input"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: 11,
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    WhatsApp *
                  </label>
                  <input
                    className="form-input"
                    placeholder="08xxxxxxxxxx"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: 11,
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    Email *
                  </label>
                  <input
                    className="form-input"
                    type="email"
                    placeholder="email@domain.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>
              </div>
              <div
                style={{
                  marginTop: 32,
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                <button
                  className="btn-gold"
                  disabled={!canNext1}
                  onClick={() => setStep(2)}
                  style={{
                    opacity: canNext1 ? 1 : 0.4,
                    cursor: canNext1 ? "pointer" : "not-allowed",
                  }}
                >
                  Lanjutkan →
                </button>
              </div>
            </div>
          ) : step === 2 ? (
            /* STEP 2: NEEDS */
            <div>
              <h4
                className="serif"
                style={{
                  fontSize: 22,
                  fontWeight: 300,
                  color: "var(--cream)",
                  marginBottom: 24,
                }}
              >
                Kebutuhan Proyek
              </h4>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div>
                  <label
                    style={{
                      fontSize: 11,
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    Deskripsi Proyek *
                  </label>
                  <textarea
                    className="form-input"
                    rows={4}
                    placeholder="Ceritakan kebutuhan, referensi, dan fitur yang Anda inginkan..."
                    value={form.detail}
                    onChange={(e) =>
                      setForm({ ...form, detail: e.target.value })
                    }
                    style={{ resize: "vertical" }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: 11,
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    Budget Anda (Rp) *
                  </label>
                  <input
                    className="form-input"
                    placeholder={`Harga mulai dari ${fmt(service.base)}`}
                    value={form.budget}
                    onChange={(e) =>
                      setForm({ ...form, budget: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: 11,
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      display: "block",
                      marginBottom: 8,
                    }}
                  >
                    Target Waktu *
                  </label>
                  <select
                    className="form-input"
                    value={form.timeline}
                    onChange={(e) =>
                      setForm({ ...form, timeline: e.target.value })
                    }
                  >
                    <option value="">— Pilih durasi —</option>
                    <option>1–2 Minggu (rush)</option>
                    <option>1 Bulan</option>
                    <option>2–3 Bulan</option>
                    <option>3–6 Bulan</option>
                  </select>
                </div>
              </div>
              <div
                style={{
                  marginTop: 32,
                  display: "flex",
                  gap: 12,
                  justifyContent: "space-between",
                }}
              >
                <button className="btn-outline-gold" onClick={() => setStep(1)}>
                  ← Kembali
                </button>
                <button
                  className="btn-gold"
                  disabled={!canNext2}
                  onClick={() => {
                    negotiate();
                    setStep(3);
                  }}
                  style={{
                    opacity: canNext2 ? 1 : 0.4,
                    cursor: canNext2 ? "pointer" : "not-allowed",
                  }}
                >
                  Lanjutkan →
                </button>
              </div>
            </div>
          ) : step === 3 ? (
            /* STEP 3: NEGOTIATE */
            <div>
              <h4
                className="serif"
                style={{
                  fontSize: 22,
                  fontWeight: 300,
                  color: "var(--cream)",
                  marginBottom: 8,
                }}
              >
                Negosiasi Harga
              </h4>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: 13,
                  lineHeight: 1.7,
                  marginBottom: 28,
                }}
              >
                Berdasarkan kebutuhan Anda, kami mengajukan penawaran berikut.
                Anda dapat bernegosiasi sebelum lanjut ke pembayaran.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    border: "1px solid var(--border)",
                    padding: "20px",
                    textAlign: "center",
                  }}
                >
                  <p
                    style={{
                      fontSize: 11,
                      color: "var(--text-faint)",
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      marginBottom: 8,
                    }}
                  >
                    Budget Anda
                  </p>
                  <p
                    className="serif"
                    style={{ fontSize: 24, color: "var(--text)" }}
                  >
                    {fmt(
                      parseInt(form.budget.replace(/\D/g, "")) || service.base,
                    )}
                  </p>
                </div>
                <div
                  style={{
                    border: "1px solid var(--gold-dim)",
                    padding: "20px",
                    textAlign: "center",
                    background: "rgba(201,168,76,.04)",
                  }}
                >
                  <p
                    style={{
                      fontSize: 11,
                      color: "var(--gold)",
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      marginBottom: 8,
                    }}
                  >
                    Penawaran Kami
                  </p>
                  <p className="serif gold-grad" style={{ fontSize: 24 }}>
                    {fmt(counter || service.base)}
                  </p>
                </div>
              </div>

              <div
                style={{
                  border: "1px solid var(--border)",
                  padding: "20px",
                  marginBottom: 24,
                }}
              >
                <p
                  style={{
                    fontSize: 12,
                    color: "var(--text-muted)",
                    marginBottom: 12,
                  }}
                >
                  Yang termasuk dalam paket ini:
                </p>
                {[
                  "Desain UI/UX premium",
                  "Pengembangan penuh",
                  "Testing & QA",
                  "Deployment & launch",
                  "Revisi 3x",
                  "Support 30 hari",
                ].map((f) => (
                  <div
                    key={f}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ color: "var(--gold)", fontSize: 12 }}>
                      ✦
                    </span>
                    <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              <p
                style={{
                  fontSize: 12,
                  color: "var(--text-faint)",
                  textAlign: "center",
                  marginBottom: 20,
                }}
              >
                Penawaran berlaku 48 jam · Negosiasi lebih lanjut via WhatsApp
              </p>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  justifyContent: "space-between",
                }}
              >
                <button className="btn-outline-gold" onClick={() => setStep(2)}>
                  ← Revisi
                </button>
                <button className="btn-gold" onClick={() => setStep(4)}>
                  Setuju, Lanjut Bayar →
                </button>
              </div>
            </div>
          ) : (
            /* STEP 4: PAYMENT */
            <div>
              <h4
                className="serif"
                style={{
                  fontSize: 22,
                  fontWeight: 300,
                  color: "var(--cream)",
                  marginBottom: 24,
                }}
              >
                Konfirmasi Pembayaran
              </h4>

              <div
                style={{
                  border: "1px solid var(--gold-dim)",
                  padding: "20px",
                  marginBottom: 24,
                  background: "rgba(201,168,76,.04)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <span style={{ color: "var(--text-muted)", fontSize: 13 }}>
                    Layanan
                  </span>
                  <span style={{ fontSize: 13, color: "var(--text)" }}>
                    {service.title}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <span style={{ color: "var(--text-muted)", fontSize: 13 }}>
                    Timeline
                  </span>
                  <span style={{ fontSize: 13, color: "var(--text)" }}>
                    {form.timeline}
                  </span>
                </div>
                <div
                  style={{
                    borderTop: "1px solid var(--border)",
                    paddingTop: 12,
                    marginTop: 8,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      color: "var(--text-muted)",
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                    }}
                  >
                    Total
                  </span>
                  <span className="serif gold-grad" style={{ fontSize: 22 }}>
                    {fmt(counter || offer)}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: 11,
                    color: "var(--text-faint)",
                    marginTop: 8,
                  }}
                >
                  * DP 50% ({fmt(Math.round((counter || offer) / 2))})
                  dibayarkan sekarang
                </p>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label
                  style={{
                    fontSize: 11,
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    display: "block",
                    marginBottom: 12,
                  }}
                >
                  Metode Pembayaran
                </label>
                <div style={{ display: "flex", gap: 12 }}>
                  {[
                    { v: "transfer", label: "Bank Transfer" },
                    { v: "ewallet", label: "E-Wallet (GoPay/OVO)" },
                  ].map((m) => (
                    <div
                      key={m.v}
                      onClick={() => setPayMethod(m.v)}
                      style={{
                        flex: 1,
                        border: `1px solid ${payMethod === m.v ? "var(--gold-dim)" : "var(--border)"}`,
                        padding: "14px 16px",
                        cursor: "pointer",
                        background:
                          payMethod === m.v
                            ? "rgba(201,168,76,.06)"
                            : "transparent",
                        transition: "all .2s",
                        textAlign: "center",
                      }}
                    >
                      <p
                        style={{
                          fontSize: 13,
                          color:
                            payMethod === m.v
                              ? "var(--gold)"
                              : "var(--text-muted)",
                        }}
                      >
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {payMethod === "transfer" && (
                <div
                  style={{
                    border: "1px solid var(--border)",
                    padding: "16px 20px",
                    marginBottom: 20,
                    fontSize: 13,
                  }}
                >
                  <p
                    style={{
                      color: "var(--text-muted)",
                      marginBottom: 8,
                      fontSize: 11,
                      letterSpacing: ".06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Rekening Tujuan
                  </p>
                  <p style={{ color: "var(--text)", marginBottom: 4 }}>
                    <strong style={{ color: "var(--gold)" }}>BCA</strong> — 8765
                    4321 00
                  </p>
                  <p style={{ color: "var(--text-muted)" }}>
                    a.n. PT Vertex Studio Indonesia
                  </p>
                </div>
              )}
              {payMethod === "ewallet" && (
                <div
                  style={{
                    border: "1px solid var(--border)",
                    padding: "16px 20px",
                    marginBottom: 20,
                    fontSize: 13,
                  }}
                >
                  <p
                    style={{
                      color: "var(--text-muted)",
                      marginBottom: 8,
                      fontSize: 11,
                      letterSpacing: ".06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Nomor E-Wallet
                  </p>
                  <p
                    style={{
                      color: "var(--gold)",
                      fontSize: 18,
                      fontFamily: "monospace",
                    }}
                  >
                    0812-3456-7890
                  </p>
                  <p style={{ color: "var(--text-muted)", marginTop: 4 }}>
                    a.n. Vertex Studio
                  </p>
                </div>
              )}

              <p
                style={{
                  fontSize: 12,
                  color: "var(--text-faint)",
                  lineHeight: 1.7,
                  marginBottom: 24,
                }}
              >
                Setelah pembayaran, kirim bukti transfer via WhatsApp ke{" "}
                <strong style={{ color: "var(--gold)" }}>0812-3456-7890</strong>
                . Tim kami akan konfirmasi dalam 1 jam.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  justifyContent: "space-between",
                }}
              >
                <button className="btn-outline-gold" onClick={() => setStep(3)}>
                  ← Kembali
                </button>
                <button className="btn-gold" onClick={() => setDone(true)}>
                  Konfirmasi Pesanan ✦
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── DEMO SECTION ───────────────────────────────────────────── */
function WebDemo() {
  const [active, setActive] = useState("home");
  const navigate = useNavigate();

  const pages = {
    home: "Beranda",
    about: "Tentang",
    contact: "Kontak",
  };

  return (
    <div className="demo-screen" style={{ height: 380 }}>
      {/* Browser chrome */}
      <div
        style={{
          background: "#0d0d0b",
          borderBottom: "1px solid rgba(201,168,76,.1)",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", gap: 6 }}>
          {["#c0392b", "#e67e22", "#27ae60"].map((c) => (
            <div
              key={c}
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: c,
              }}
            />
          ))}
        </div>

        <div
          style={{
            flex: 1,
            background: "rgba(255,255,255,.05)",
            border: "1px solid rgba(255,255,255,.08)",
            borderRadius: 3,
            padding: "4px 12px",
            fontSize: 11,
            color: "var(--text-faint)",
            fontFamily: "monospace",
          }}
        >
          mathverse.vercel.app/{active}
        </div>
      </div>

      {/* Navbar */}
      <div
        style={{
          background: "rgba(10,10,8,.95)",
          borderBottom: "1px solid var(--border)",
          padding: "10px 20px",
          display: "flex",
          gap: 16,
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: "Cormorant Garamond,serif",
            fontSize: 14,
            color: "var(--gold)",
          }}
        >
          MATHVERSE
        </span>

        <div style={{ display: "flex", gap: 16, marginLeft: "auto" }}>
          {Object.entries(pages).map(([k, v]) => (
            <span
              key={k}
              onClick={() => setActive(k)}
              style={{
                fontSize: 11,
                letterSpacing: ".08em",
                cursor: "pointer",
                color: active === k ? "var(--gold)" : "var(--text-faint)",
                borderBottom:
                  active === k
                    ? "1px solid var(--gold)"
                    : "1px solid transparent",
                paddingBottom: 2,
              }}
            >
              {v}
            </span>
          ))}
        </div>
      </div>

      {/* HOME */}
      {active === "home" && (
        <div style={{ padding: "28px 24px" }}>
          <div
            style={{
              fontSize: 11,
              letterSpacing: ".15em",
              color: "var(--gold)",
              marginBottom: 10,
            }}
          >
            — PLATFORM PEMBELAJARAN —
          </div>

          <div
            style={{
              fontFamily: "Cormorant Garamond,serif",
              fontSize: 28,
              fontWeight: 300,
              color: "var(--cream)",
              lineHeight: 1.2,
              marginBottom: 12,
            }}
          >
            Smart
            <br />
            <em>Mathematics Learning</em>
          </div>

          <div
            style={{
              fontSize: 12,
              color: "var(--text-muted)",
              lineHeight: 1.7,
              maxWidth: 280,
              marginBottom: 20,
            }}
          >
            Pelajari matematika dengan materi interaktif, quiz, grafik fungsi,
            dashboard pembelajaran, dan kalkulator modern.
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <div
              onClick={() => navigate("/home")}
              style={{
                background: "linear-gradient(135deg,#c9a84c,#e8c97a)",
                padding: "8px 18px",
                fontSize: 11,
                color: "#0a0a08",
                fontWeight: 600,
                letterSpacing: ".08em",
                cursor: "pointer",
              }}
            >
              Buka MathVerse
            </div>

            <div
              style={{
                border: "1px solid var(--border)",
                padding: "8px 18px",
                fontSize: 11,
                color: "var(--gold)",
                letterSpacing: ".08em",
              }}
            >
              Lihat Fitur
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 8,
              marginTop: 24,
            }}
          >
            {[
              ["📚", "Materi"],
              ["📈", "Grafik"],
              ["🧮", "Kalkulator"],
            ].map(([icon, label]) => (
              <div
                key={label}
                style={{
                  border: "1px solid var(--border)",
                  padding: "12px",
                  textAlign: "center",
                  background: "rgba(201,168,76,.03)",
                }}
              >
                <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>

                <div
                  style={{
                    fontSize: 10,
                    color: "var(--text-faint)",
                    letterSpacing: ".08em",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABOUT */}
      {active === "about" && (
        <div style={{ padding: "28px 24px" }}>
          <h3 style={{ color: "var(--gold)" }}>Tentang MathVerse</h3>

          <p
            style={{
              marginTop: 12,
              fontSize: 12,
              color: "var(--text-muted)",
              lineHeight: 1.8,
            }}
          >
            Platform pembelajaran matematika modern yang membantu siswa memahami
            konsep melalui visualisasi grafik, quiz, dan latihan interaktif.
          </p>
        </div>
      )}

      {/* CONTACT */}
      {active === "contact" && (
        <div style={{ padding: "28px 24px" }}>
          <h3 style={{ color: "var(--gold)" }}>Hubungi Kami</h3>

          <p
            style={{
              marginTop: 12,
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            Email: mathverse@gmail.com
          </p>

          <p
            style={{
              fontSize: 12,
              color: "var(--text-muted)",
            }}
          >
            WhatsApp: +62 812-xxxx-xxxx
          </p>
        </div>
      )}
    </div>
  );
}

function GameDemo() {
  const [score, setScore] = useState(0);
  const [playerX, setPlayerX] = useState(50);
  const [enemies, setEnemies] = useState([
    { x: 20, y: 15 },
    { x: 65, y: 15 },
    { x: 40, y: 30 },
  ]);
  const [bullets, setBullets] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [level, setLevel] = useState(1);
  const frameRef = useRef(null);
  const stateRef = useRef({
    bullets: [],
    enemies: [
      { x: 20, y: 15 },
      { x: 65, y: 15 },
      { x: 40, y: 30 },
    ],
    score: 0,
    playerX: 50,
    gameOver: false,
  });

  useEffect(() => {
    let lastEnemy = 0;
    let lastBullet = 0;
    function loop(ts) {
      const s = stateRef.current;
      if (s.gameOver) {
        frameRef.current = requestAnimationFrame(loop);
        return;
      }
      // move bullets
      let nb = s.bullets
        .map((b) => ({ ...b, y: b.y - 3 }))
        .filter((b) => b.y > 0);
      // move enemies down
      let ne = s.enemies.map((e) => ({ ...e, y: e.y + 0.04 * level }));
      // check bullet-enemy collision
      let killed = 0;
      nb = nb.filter((b) => {
        const hit = ne.findIndex(
          (e) => Math.abs(e.x - b.x) < 6 && Math.abs(e.y - b.y) < 6,
        );
        if (hit >= 0) {
          ne.splice(hit, 1);
          killed++;
          return false;
        }
        return true;
      });
      const newScore = s.score + killed * 10;
      // spawn enemy
      if (ts - lastEnemy > 1800 / level) {
        ne.push({ x: Math.random() * 80 + 5, y: 0 });
        lastEnemy = ts;
      }
      // check if enemy reaches player
      const lost = ne.some((e) => e.y > 85);
      // auto fire
      if (ts - lastBullet > 500) {
        nb.push({ x: s.playerX, y: 75 });
        lastBullet = ts;
      }
      // trim
      if (ne.length > 8) ne.splice(0, ne.length - 8);
      stateRef.current = {
        ...s,
        bullets: nb,
        enemies: ne,
        score: newScore,
        gameOver: lost,
      };
      setBullets([...nb]);
      setEnemies([...ne]);
      setScore(newScore);
      if (lost) setGameOver(true);
      if (newScore > 0 && newScore % 50 === 0)
        setLevel((l) => Math.min(l + 1, 5));
      frameRef.current = requestAnimationFrame(loop);
    }
    frameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameRef.current);
  }, [level]);

  function move(dir) {
    setPlayerX((x) => {
      const nx = Math.max(5, Math.min(95, x + dir * 8));
      stateRef.current.playerX = nx;
      return nx;
    });
  }

  function restart() {
    const init = {
      bullets: [],
      enemies: [
        { x: 20, y: 15 },
        { x: 65, y: 15 },
        { x: 40, y: 30 },
      ],
      score: 0,
      playerX: 50,
      gameOver: false,
    };
    stateRef.current = init;
    setBullets([]);
    setEnemies(init.enemies);
    setScore(0);
    setGameOver(false);
    setLevel(1);
  }

  return (
    <div className="demo-screen" style={{ height: 380, background: "#050510" }}>
      {/* HUD */}
      <div
        style={{
          padding: "10px 16px",
          borderBottom: "1px solid rgba(108,99,255,.2)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(5,5,16,.9)",
        }}
      >
        <span
          style={{ fontFamily: "monospace", fontSize: 12, color: "#a89df5" }}
        >
          SCORE: <strong style={{ color: "#e8c97a" }}>{score}</strong>
        </span>
        <span
          style={{
            fontSize: 10,
            letterSpacing: ".15em",
            color: "#6060a0",
            textTransform: "uppercase",
          }}
        >
          Space Defender — Lv.{level}
        </span>
        <span
          style={{ fontFamily: "monospace", fontSize: 12, color: "#a89df5" }}
        >
          LVL: <strong style={{ color: "#e8c97a" }}>{level}</strong>
        </span>
      </div>
      {/* Game area */}
      <div
        style={{
          position: "relative",
          height: 280,
          overflow: "hidden",
          background:
            "radial-gradient(ellipse at center bottom,rgba(108,99,255,.06) 0%,transparent 70%)",
        }}
      >
        {/* Stars */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: i % 3 === 0 ? 2 : 1,
              height: i % 3 === 0 ? 2 : 1,
              borderRadius: "50%",
              background: "rgba(255,255,255,.4)",
              left: `${(i * 37 + 13) % 100}%`,
              top: `${(i * 61 + 7) % 100}%`,
              opacity: 0.3 + (i % 4) * 0.15,
            }}
          />
        ))}
        {/* Enemies */}
        {enemies.map((e, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${e.x}%`,
              top: `${e.y}%`,
              transform: "translate(-50%,-50%)",
              fontSize: 16,
              transition: "top .05s",
            }}
          >
            👾
          </div>
        ))}
        {/* Bullets */}
        {bullets.map((b, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${b.x}%`,
              top: `${b.y}%`,
              transform: "translate(-50%,-50%)",
              width: 3,
              height: 12,
              background: "linear-gradient(to top,#e8c97a,#fff)",
              borderRadius: 2,
              boxShadow: "0 0 6px #e8c97a",
            }}
          />
        ))}
        {/* Player */}
        <div
          style={{
            position: "absolute",
            left: `${playerX}%`,
            bottom: 16,
            transform: "translateX(-50%)",
            fontSize: 22,
            filter: "drop-shadow(0 0 8px rgba(201,168,76,.6))",
          }}
        >
          🚀
        </div>
        {/* Game Over */}
        {gameOver && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(0,0,0,.75)",
            }}
          >
            <div
              style={{
                fontFamily: "Cormorant Garamond,serif",
                fontSize: 32,
                color: "var(--cream)",
                marginBottom: 8,
              }}
            >
              Game Over
            </div>
            <div
              style={{ fontSize: 13, color: "var(--gold)", marginBottom: 20 }}
            >
              Score: {score}
            </div>
            <button
              onClick={restart}
              style={{
                background: "var(--gold)",
                border: "none",
                padding: "8px 24px",
                fontSize: 12,
                fontFamily: "Jost,sans-serif",
                fontWeight: 600,
                cursor: "pointer",
                letterSpacing: ".1em",
              }}
            >
              MAIN LAGI
            </button>
          </div>
        )}
      </div>
      {/* Controls */}
      <div
        style={{
          padding: "8px 16px",
          borderTop: "1px solid rgba(108,99,255,.15)",
          display: "flex",
          gap: 10,
          justifyContent: "center",
          background: "rgba(5,5,16,.9)",
        }}
      >
        <button
          onMouseDown={() => move(-1)}
          style={{
            background: "rgba(255,255,255,.07)",
            border: "1px solid rgba(255,255,255,.1)",
            padding: "6px 20px",
            color: "var(--cream)",
            fontSize: 14,
            cursor: "pointer",
            borderRadius: 4,
            fontFamily: "monospace",
          }}
        >
          ◀
        </button>
        <button
          onMouseDown={() => move(1)}
          style={{
            background: "rgba(255,255,255,.07)",
            border: "1px solid rgba(255,255,255,.1)",
            padding: "6px 20px",
            color: "var(--cream)",
            fontSize: 14,
            cursor: "pointer",
            borderRadius: 4,
            fontFamily: "monospace",
          }}
        >
          ▶
        </button>
        <button
          onMouseDown={restart}
          style={{
            background: "rgba(201,168,76,.15)",
            border: "1px solid var(--gold-dim)",
            padding: "6px 14px",
            color: "var(--gold)",
            fontSize: 11,
            cursor: "pointer",
            borderRadius: 4,
            fontFamily: "Jost,sans-serif",
            letterSpacing: ".06em",
          }}
        >
          RESTART
        </button>
      </div>
    </div>
  );
}

function ApkDemo() {
  const [screen, setScreen] = useState("home");
  const [cart, setCart] = useState([]);
  const [notif, setNotif] = useState(null);

  const products = [
    { id: 1, name: "Kopi Arabica", price: 45000, emoji: "☕" },
    { id: 2, name: "Green Tea", price: 38000, emoji: "🍵" },
    { id: 3, name: "Matcha Cake", price: 55000, emoji: "🎂" },
    { id: 4, name: "Croissant", price: 32000, emoji: "🥐" },
  ];
  const fmt = (n) => "Rp " + n.toLocaleString("id-ID");

  function addCart(p) {
    setCart((c) => {
      const ex = c.find((x) => x.id === p.id);
      return ex
        ? c.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x))
        : [...c, { ...p, qty: 1 }];
    });
    setNotif(p.name);
    setTimeout(() => setNotif(null), 1500);
  }
  const total = cart.reduce((a, x) => a + x.price * x.qty, 0);

  return (
    <div
      className="demo-screen"
      style={{
        height: 380,
        background: "var(--dark)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      {/* Phone frame - PREMIUM */}
      <div
        style={{
          width: 220,
          height: 360,
          border: "6px solid #1a1a14",
          borderRadius: 32,
          overflow: "hidden",
          background: "#0d0d0b",
          position: "relative",
          boxShadow:
            "0 20px 60px rgba(0,0,0,.6), inset 0 0 0 1px rgba(201,168,76,.2)",
        }}
      >
        {/* Notch */}
        <div
          style={{
            width: 100,
            height: 20,
            background: "#0a0a08",
            borderRadius: "0 0 20px 20px",
            margin: "0 auto",
            marginBottom: 4,
          }}
        />

        {/* Status bar */}
        <div
          style={{
            padding: "0 12px 8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 9,
            color: "var(--text-faint)",
          }}
        >
          <span>09:41</span>
          <div style={{ display: "flex", gap: 2 }}>
            <span>●</span>
            <span>●</span>
            <span>●</span>
          </div>
          <span>100%</span>
        </div>

        {/* Toast notification */}
        {notif && (
          <div
            style={{
              position: "absolute",
              top: 50,
              left: 10,
              right: 10,
              background: "rgba(201,168,76,.95)",
              padding: "8px 12px",
              borderRadius: 6,
              fontSize: 10,
              color: "#0a0a08",
              fontWeight: 700,
              zIndex: 10,
              animation: "apk-pop .2s ease",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(201,168,76,.4)",
            }}
          >
            ✓ {notif} ditambahkan
          </div>
        )}

        {/* HOME screen */}
        {screen === "home" && (
          <div
            style={{
              padding: "12px 12px 60px",
              height: "100%",
              overflow: "auto",
            }}
          >
            <div
              style={{
                fontSize: 9,
                color: "var(--gold)",
                letterSpacing: ".1em",
                marginBottom: 6,
              }}
            >
              ☀️ PAGI
            </div>
            <div
              style={{
                fontFamily: "Cormorant Garamond,serif",
                fontSize: 20,
                color: "var(--cream)",
                marginBottom: 12,
                fontWeight: 400,
              }}
            >
              Mau Pesan?
            </div>
            <div
              style={{
                background: "rgba(255,255,255,.04)",
                border: "1px solid var(--border)",
                borderRadius: 6,
                padding: "6px 10px",
                fontSize: 9,
                color: "var(--text-faint)",
                marginBottom: 12,
              }}
            >
              🔍 Cari...
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 6,
              }}
            >
              {products.map((p) => (
                <div
                  key={p.id}
                  onClick={() => addCart(p)}
                  style={{
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    padding: "10px 8px",
                    textAlign: "center",
                    background: "var(--dark3)",
                    cursor: "pointer",
                    transition: "all .2s",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.background = "rgba(201,168,76,.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border)";
                    e.currentTarget.style.background = "var(--dark3)";
                  }}
                >
                  <div style={{ fontSize: 24, marginBottom: 4 }}>{p.emoji}</div>
                  <div
                    style={{
                      fontSize: 9,
                      color: "var(--cream)",
                      marginBottom: 2,
                      lineHeight: 1.2,
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      fontSize: 9,
                      color: "var(--gold)",
                      fontWeight: 600,
                    }}
                  >
                    {fmt(p.price)}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      background: "rgba(201,168,76,.15)",
                      borderRadius: 3,
                      padding: "3px",
                      fontSize: 8,
                      color: "var(--gold)",
                      fontWeight: 600,
                    }}
                  >
                    + Keranjang
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CART screen */}
        {screen === "cart" && (
          <div
            style={{
              padding: "12px 12px 60px",
              height: "100%",
              overflow: "auto",
            }}
          >
            <div
              style={{
                fontFamily: "Cormorant Garamond,serif",
                fontSize: 18,
                color: "var(--cream)",
                marginBottom: 12,
                fontWeight: 400,
              }}
            >
              Keranjang
              {cart.length > 0 && (
                <span
                  style={{ fontSize: 10, color: "var(--gold)", marginLeft: 6 }}
                >
                  ({cart.length})
                </span>
              )}
            </div>
            {cart.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px 0",
                  color: "var(--text-faint)",
                  fontSize: 11,
                }}
              >
                Keranjang kosong
              </div>
            ) : (
              <>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 8,
                      padding: "8px 0",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 10, color: "var(--cream)" }}>
                        {item.emoji} {item.name}
                      </div>
                      <div style={{ fontSize: 9, color: "var(--gold-dim)" }}>
                        {fmt(item.price)} × {item.qty}
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: "var(--cream)",
                        fontWeight: 600,
                      }}
                    >
                      {fmt(item.price * item.qty)}
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "10px 0 8px",
                    borderTop: "1px solid var(--gold-dim)",
                    marginTop: 8,
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      color: "var(--text-muted)",
                      fontWeight: 600,
                    }}
                  >
                    TOTAL
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: "var(--gold)",
                      fontWeight: 700,
                    }}
                  >
                    {fmt(total)}
                  </span>
                </div>
                <div
                  style={{
                    background: "linear-gradient(135deg,#c9a84c,#e8c97a)",
                    borderRadius: 6,
                    padding: "10px",
                    fontSize: 10,
                    color: "#0a0a08",
                    fontWeight: 700,
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "transform .2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(0.98)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  Bayar Sekarang
                </div>
              </>
            )}
          </div>
        )}

        {/* Bottom nav */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            borderTop: "1px solid var(--border)",
            display: "flex",
            background: "#0d0d0b",
          }}
        >
          {[
            { id: "home", icon: "🏠", label: "Home" },
            {
              id: "cart",
              icon: "🛒",
              label: `Keranjang${cart.length > 0 ? " (" + cart.length + ")" : ""}`,
            },
          ].map((t) => (
            <div
              key={t.id}
              onClick={() => setScreen(t.id)}
              style={{
                flex: 1,
                padding: "8px 0",
                textAlign: "center",
                cursor: "pointer",
                borderTop: `2px solid ${screen === t.id ? "var(--gold)" : "transparent"}`,
                transition: "all .2s",
              }}
            >
              <div style={{ fontSize: 16 }}>{t.icon}</div>
              <div
                style={{
                  fontSize: 8,
                  color: screen === t.id ? "var(--gold)" : "var(--text-faint)",
                  marginTop: 1,
                  letterSpacing: ".04em",
                  fontWeight: 600,
                }}
              >
                {t.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DemoSection() {
  const [tab, setTab] = useState("web");
  const tabs = [
    { id: "web", icon: "🌐", label: "Website" },
    { id: "game", icon: "🎮", label: "Game" },
    { id: "apk", icon: "📱", label: "Aplikasi" },
  ];
  const descs = {
    web: "Preview interaktif website company profile — navigasi antar halaman, lihat komponen nyata yang kami bangun.",
    game: "Mini game Space Defender — contoh game web berbasis JavaScript. Gunakan tombol ◀ ▶ untuk bergerak!",
    apk: "Simulasi UI aplikasi mobile food ordering — tambah produk ke keranjang, lihat flow pembelian.",
  };
  return (
    <section style={{ padding: "120px 60px", background: "var(--dark)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <p
              style={{
                fontSize: 11,
                letterSpacing: ".2em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: 16,
              }}
            >
              — Demo Langsung —
            </p>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(32px,4vw,52px)",
                fontWeight: 300,
                color: "var(--cream)",
                lineHeight: 1.15,
              }}
            >
              Lihat Sendiri <em style={{ fontStyle: "italic" }}>Kualitasnya</em>
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: 14,
                marginTop: 16,
                maxWidth: 520,
                margin: "16px auto 0",
              }}
            >
              Bukan sekadar portofolio statis — coba langsung interaksi nyata
              dari setiap layanan yang kami tawarkan.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {/* Tab selector */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 0,
              marginBottom: 32,
            }}
          >
            {tabs.map((t, i) => (
              <button
                key={t.id}
                className={`demo-tab${tab === t.id ? " active" : ""}`}
                onClick={() => setTab(t.id)}
                style={{
                  borderLeft: i > 0 ? "none" : "1px solid var(--border)",
                }}
              >
                <span style={{ marginRight: 6 }}>{t.icon}</span>
                {t.label}
              </button>
            ))}
          </div>

          {/* Description */}
          <div style={{ textAlign: "center", marginBottom: 20, minHeight: 36 }}>
            <p
              style={{
                fontSize: 13,
                color: "var(--text-muted)",
                lineHeight: 1.7,
              }}
            >
              {descs[tab]}
            </p>
          </div>

          {/* Demo window */}
          <div
            style={{
              border: "1px solid var(--border-hover)",
              position: "relative",
            }}
          >
            {/* Window title bar */}
            <div
              style={{
                background: "var(--dark2)",
                borderBottom: "1px solid var(--border)",
                padding: "10px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "rgba(201,168,76,.3)",
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    color: "var(--text-faint)",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                  }}
                >
                  {tab === "web"
                    ? "vertexstudio.id — Chrome"
                    : tab === "game"
                      ? "Space Defender v1.0 — Vertex Game Engine"
                      : "VertexShop v2.1 — Android Preview"}
                </span>
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: "var(--gold)",
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                }}
              >
                Live Demo ●
              </div>
            </div>

            {/* Demo content */}
            {tab === "web" && <WebDemo />}
            {tab === "game" && <GameDemo />}
            {tab === "apk" && <ApkDemo />}
          </div>

          {/* CTA below demo */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              marginTop: 28,
            }}
          >
            <div
              style={{
                fontSize: 13,
                color: "var(--text-faint)",
                alignSelf: "center",
              }}
            >
              Tertarik dengan layanan ini?
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── TECH SCROLL DIVIDER ──────────────────────────────────────── */
function TechScrollDivider() {
  const techs = [
    { name: "React", icon: "⚛️" },
    { name: "Flutter", icon: "🎨" },
    { name: "Unity", icon: "🎮" },
    { name: "Node.js", icon: "💚" },
    { name: "Phaser.js", icon: "⚡" },
    { name: "Laravel", icon: "🔴" },
    { name: "Three.js", icon: "📦" },
    { name: "Firebase", icon: "🔥" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "UI/UX", icon: "🎯" },
    { name: "REST API", icon: "🔗" },
    { name: "AWS", icon: "☁️" },
  ];

  // Create expanded list for seamless scrolling
  const expandedTechs = [...techs, ...techs, ...techs];

  return (
    <section
      style={{
        padding: "60px 0",
        background:
          "linear-gradient(90deg,var(--dark2) 0%,var(--dark) 50%,var(--dark2) 100%)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Gradient fade left */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 120,
          background: "linear-gradient(90deg, var(--dark2), transparent)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />
      {/* Gradient fade right */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: 120,
          background: "linear-gradient(90deg, transparent, var(--dark2))",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "flex",
          gap: 20,
          animation: "scrollLeft 50s linear infinite",
          width: "fit-content",
          paddingLeft: 60,
          paddingRight: 60,
        }}
      >
        {expandedTechs.map((tech, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 28px",
              border: "1px solid var(--border)",
              borderRadius: "50px",
              background: "rgba(201,168,76,.04)",
              whiteSpace: "nowrap",
              flexShrink: 0,
              transition: "all .3s",
              backdropFilter: "blur(10px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(201,168,76,.15)";
              e.currentTarget.style.borderColor = "var(--gold)";
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow =
                "0 10px 30px rgba(201,168,76,.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(201,168,76,.04)";
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <span style={{ fontSize: 20, lineHeight: 1 }}>{tech.icon}</span>
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "var(--text-muted)",
                letterSpacing: ".05em",
              }}
            >
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── MAIN COMPONENT ─────────────────────────────────────────── */
export default function App() {
  const scrolled = useScrolled();
  const [order, setOrder] = useState(null);
  const [billingCycle, setBillingCycle] = useState("monthly");
  const fmt = (n) => "Rp " + Number(n).toLocaleString("id-ID");

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      {order && <OrderModal service={order} onClose={() => setOrder(null)} />}

      {/* ── NAVBAR ───────────────────────────────────────────── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 60px",
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(10,10,8,.94)" : "transparent",
          borderBottom: scrolled
            ? "1px solid rgba(201,168,76,.1)"
            : "1px solid transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          transition: "all .4s",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 36,
              height: 36,
              border: "1px solid var(--gold-dim)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: "Cormorant Garamond,serif",
                fontSize: 18,
                color: "var(--gold)",
                fontWeight: 400,
              }}
            >
              V
            </span>
          </div>
          <div>
            <span
              style={{
                fontFamily: "Cormorant Garamond,serif",
                fontSize: 20,
                fontWeight: 400,
                color: "var(--cream)",
                letterSpacing: ".05em",
              }}
            >
              VERTEX
            </span>
            <span
              style={{
                fontSize: 10,
                letterSpacing: ".18em",
                color: "var(--gold-dim)",
                display: "block",
                textTransform: "uppercase",
                lineHeight: 1,
                marginTop: 1,
              }}
            >
              Studio
            </span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          {NAV.map((n) => (
            <a key={n} className="nav-link" href={`#${n.toLowerCase()}`}>
              {n}
            </a>
          ))}
        </div>

        <button
          className="btn-gold"
          style={{ padding: "10px 24px", fontSize: 12 }}
          onClick={() => setOrder(SERVICES[0])}
        >
          Mulai Proyek
        </button>
      </nav>

      {/* ── HERO BANNER dengan GAMBAR ──────────────────────────── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          padding: "120px 60px 80px",
        }}
      >
        {/* BG grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(201,168,76,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,.04) 1px,transparent 1px)",
            backgroundSize: "80px 80px",
            zIndex: 0,
          }}
        />
        {/* BG glow */}
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 800,
            height: 600,
            background:
              "radial-gradient(ellipse,rgba(201,168,76,.08) 0%,transparent 70%)",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
        {/* Corner ornaments */}
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 60,
            width: 60,
            height: 60,
            borderTop: "1px solid var(--border-hover)",
            borderLeft: "1px solid var(--border-hover)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 80,
            right: 60,
            width: 60,
            height: 60,
            borderTop: "1px solid var(--border-hover)",
            borderRight: "1px solid var(--border-hover)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 60,
            width: 60,
            height: 60,
            borderBottom: "1px solid var(--border-hover)",
            borderLeft: "1px solid var(--border-hover)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 60,
            right: 60,
            width: 60,
            height: 60,
            borderBottom: "1px solid var(--border-hover)",
            borderRight: "1px solid var(--border-hover)",
          }}
        />

        {/* HERO LAYOUT: TEXT + ILLUSTRATION */}
        <div
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            zIndex: 1,
            position: "relative",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "center",
            }}
          >
            {/* Text Content */}
            <div>
              <div
                className="animate-hero d1"
                style={{
                  fontSize: 11,
                  letterSpacing: ".25em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginBottom: 32,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <span
                  style={{
                    width: 40,
                    height: 1,
                    background: "var(--gold-dim)",
                    display: "inline-block",
                  }}
                />
                Digital Craft Excellence
                <span
                  style={{
                    width: 40,
                    height: 1,
                    background: "var(--gold-dim)",
                    display: "inline-block",
                  }}
                />
              </div>

              <h1
                className="animate-hero d2 serif"
                style={{
                  fontSize: "clamp(48px,5vw,72px)",
                  fontWeight: 300,
                  lineHeight: 1.05,
                  letterSpacing: "-.02em",
                  color: "var(--cream)",
                  marginBottom: 16,
                }}
              >
                Kami Wujudkan Visi Digital
                <br />
                <em style={{ fontStyle: "italic", color: "var(--gold)" }}>
                  Berkelas Dunia
                </em>
              </h1>

              <p
                className="animate-hero d3"
                style={{
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: "var(--text-muted)",
                  marginBottom: 36,
                  fontWeight: 300,
                }}
              >
                Dari website premium, game interaktif, hingga aplikasi mobile —
                kami hadirkan solusi digital yang tidak hanya indah, tetapi juga
                memberikan hasil nyata.
              </p>

              <div
                className="animate-hero d4"
                style={{
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                  marginBottom: 48,
                }}
              >
                <button
                  className="btn-gold"
                  style={{ fontSize: 14, padding: "16px 40px" }}
                  onClick={() =>
                    document
                      .getElementById("layanan")
                      .scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Jelajahi Layanan ✦
                </button>
                <button
                  className="btn-outline-gold"
                  style={{ fontSize: 14, padding: "16px 36px" }}
                >
                  Lihat Portfolio →
                </button>
              </div>

              <div
                className="animate-hero d5"
                style={{
                  display: "flex",
                  gap: 32,
                  flexWrap: "wrap",
                }}
              >
                {[
                  ["150+", "Proyek Selesai"],
                  ["5★", "Rating Klien"],
                  ["3 Thn", "Pengalaman"],
                  ["24/7", "Support"],
                ].map(([v, l]) => (
                  <div key={l} style={{ textAlign: "center" }}>
                    <div
                      className="serif"
                      style={{
                        fontSize: 28,
                        fontWeight: 300,
                        color: "var(--gold)",
                        letterSpacing: "-.02em",
                      }}
                    >
                      {v}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "var(--text-faint)",
                        letterSpacing: ".1em",
                        textTransform: "uppercase",
                        marginTop: 4,
                      }}
                    >
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Illustration */}
            <div className="animate-hero d2">
              <HeroIllustration />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: 0.4,
          }}
        >
          <div
            style={{
              width: 1,
              height: 40,
              background: "linear-gradient(to bottom,transparent,var(--gold))",
            }}
          />
          <span
            style={{
              fontSize: 10,
              letterSpacing: ".15em",
              textTransform: "uppercase",
              color: "var(--gold)",
            }}
          >
            Scroll
          </span>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <section
        id="layanan"
        style={{ padding: "120px 60px", background: "var(--dark2)" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 80 }}>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginBottom: 16,
                }}
              >
                — Layanan Kami —
              </p>
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(32px,4vw,56px)",
                  fontWeight: 300,
                  color: "var(--cream)",
                  letterSpacing: "-.02em",
                  lineHeight: 1.15,
                }}
              >
                Tiga Pilar Keahlian Kami
              </h2>
            </div>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: 1,
              background: "rgba(201,168,76,.06)",
            }}
          >
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="service-card" style={{ height: "100%" }}>
                  <div
                    style={{
                      fontSize: 11,
                      letterSpacing: ".15em",
                      textTransform: "uppercase",
                      color: "var(--gold-dim)",
                      marginBottom: 24,
                    }}
                  >
                    {s.tag}
                  </div>
                  <div style={{ fontSize: 40, marginBottom: 20 }}>{s.icon}</div>
                  <h3
                    className="serif"
                    style={{
                      fontSize: 28,
                      fontWeight: 300,
                      color: "var(--cream)",
                      marginBottom: 16,
                      letterSpacing: "-.01em",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: "var(--text-muted)",
                      lineHeight: 1.8,
                      marginBottom: 28,
                    }}
                  >
                    {s.desc}
                  </p>
                  <div style={{ marginBottom: 24 }}>
                    <span style={{ fontSize: 11, color: "var(--text-faint)" }}>
                      Mulai dari
                    </span>
                    <div
                      className="serif"
                      style={{
                        fontSize: 24,
                        color: "var(--gold)",
                        marginTop: 2,
                      }}
                    >
                      {fmt(s.base)}
                    </div>
                  </div>
                  <button
                    className="btn-gold"
                    style={{
                      padding: "12px 28px",
                      fontSize: 12,
                      width: "100%",
                      justifyContent: "center",
                    }}
                    onClick={() => setOrder(s)}
                  >
                    Pesan Sekarang →
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DemoSection />

      <TechScrollDivider />

      {/* ── SKILLS ───────────────────────────────────────────── */}
      <section id="keahlian" style={{ padding: "120px 60px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "center",
            }}
          >
            <Reveal>
              <div>
                <p
                  style={{
                    fontSize: 11,
                    letterSpacing: ".2em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    marginBottom: 16,
                  }}
                >
                  — Keahlian —
                </p>
                <h2
                  className="serif"
                  style={{
                    fontSize: "clamp(32px,3.5vw,52px)",
                    fontWeight: 300,
                    color: "var(--cream)",
                    marginBottom: 24,
                    lineHeight: 1.15,
                  }}
                >
                  Teknologi Terkini,
                  <br />
                  <em style={{ fontStyle: "italic" }}>Standar Tertinggi</em>
                </h2>
                <p
                  style={{
                    color: "var(--text-muted)",
                    lineHeight: 1.8,
                    marginBottom: 36,
                    fontWeight: 300,
                  }}
                >
                  Tim kami terdiri dari developer, designer, dan game engineer
                  berpengalaman yang selalu mengikuti perkembangan teknologi
                  terkini untuk menghadirkan produk digital berkualitas premium.
                </p>
                <div style={{ display: "flex", gap: 32 }}>
                  {[
                    ["50+", "Teknologi"],
                    ["100%", "On-time"],
                    ["4.9/5", "Rating"],
                  ].map(([v, l]) => (
                    <div key={l}>
                      <div
                        className="serif"
                        style={{
                          fontSize: 28,
                          color: "var(--gold)",
                          fontWeight: 300,
                        }}
                      >
                        {v}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "var(--text-faint)",
                          letterSpacing: ".08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {l}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {[
                  { name: "React / Next.js", icon: "⚛️" },
                  { name: "Flutter", icon: "🎨" },
                  { name: "Unity 3D", icon: "🎮" },
                  { name: "Node.js", icon: "💚" },
                  { name: "Phaser.js", icon: "⚡" },
                  { name: "Laravel", icon: "🔴" },
                  { name: "Three.js", icon: "📦" },
                  { name: "Firebase", icon: "🔥" },
                  { name: "PostgreSQL", icon: "🐘" },
                  { name: "UI/UX Design", icon: "🎯" },
                  { name: "REST API", icon: "🔗" },
                  { name: "App Store Publish", icon: "📱" },
                ].map((skill, i) => (
                  <div
                    key={skill.name}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      border: "1px solid var(--border)",
                      padding: "10px 18px",
                      fontSize: 12,
                      letterSpacing: ".06em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      borderRadius: "50px",
                      background: "rgba(201,168,76,.04)",
                      transition: "all .3s",
                      cursor: "pointer",
                      animation: `slideInRight .6s ease forwards`,
                      animationDelay: `${i * 0.05}s`,
                      opacity: 0,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--gold)";
                      e.currentTarget.style.background = "rgba(201,168,76,.15)";
                      e.currentTarget.style.color = "var(--gold)";
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow =
                        "0 8px 20px rgba(201,168,76,.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.background = "rgba(201,168,76,.04)";
                      e.currentTarget.style.color = "var(--text-muted)";
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <span style={{ fontSize: 16, lineHeight: 1 }}>
                      {skill.icon}
                    </span>
                    {skill.name}
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 32,
                  border: "1px solid var(--border)",
                  padding: "24px",
                  background: "var(--dark3)",
                }}
              >
                <p
                  style={{
                    fontSize: 12,
                    color: "var(--gold)",
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  Kami juga menerima
                </p>
                {[
                  "Maintenance & bug fixing",
                  "Redesign & UI refresh",
                  "Code review & audit",
                  "Tech consultation",
                ].map((s) => (
                  <div
                    key={s}
                    style={{
                      display: "flex",
                      gap: 10,
                      marginBottom: 8,
                      alignItems: "center",
                    }}
                  >
                    <span style={{ color: "var(--gold-dim)", fontSize: 10 }}>
                      ✦
                    </span>
                    <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
                      {s}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PROCESS SECTION (CARD GRID - MIRIP TESTI) ──────────────────────── */}
      <section
        id="proses"
        style={{ padding: "120px 60px", background: "var(--dark2)" }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 80 }}>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginBottom: 16,
                }}
              >
                — Cara Kerja —
              </p>
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(32px,4vw,52px)",
                  fontWeight: 300,
                  color: "var(--cream)",
                  lineHeight: 1.15,
                }}
              >
                Dari Ide Hingga <em style={{ fontStyle: "italic" }}>Go Live</em>
              </h2>
            </div>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: 20,
            }}
          >
            {PROCESS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08}>
                <div className="process-card" data-number={p.n}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 14,
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        background:
                          "linear-gradient(135deg,var(--gold-dim),var(--gold))",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 16,
                        fontFamily: "Cormorant Garamond,serif",
                        color: "#0a0a08",
                        fontWeight: 600,
                        flexShrink: 0,
                      }}
                    >
                      {p.n}
                    </div>
                    <h3
                      className="serif"
                      style={{
                        fontSize: 18,
                        fontWeight: 400,
                        color: "var(--cream)",
                      }}
                    >
                      {p.title}
                    </h3>
                  </div>

                  <p
                    style={{
                      color: "var(--text-muted)",
                      lineHeight: 1.7,
                      fontSize: 13,
                      marginBottom: 16,
                    }}
                  >
                    {p.desc}
                  </p>

                  {i === 2 && (
                    <div
                      style={{
                        display: "inline-block",
                        border: "1px solid var(--gold-dim)",
                        padding: "6px 12px",
                        fontSize: 10,
                        color: "var(--gold)",
                        letterSpacing: ".08em",
                        textTransform: "uppercase",
                        background: "rgba(201,168,76,.08)",
                      }}
                    >
                      DP 50%
                    </div>
                  )}
                  {i === 4 && (
                    <div
                      style={{
                        display: "inline-block",
                        border: "1px solid var(--gold-dim)",
                        padding: "6px 12px",
                        fontSize: 10,
                        color: "var(--gold)",
                        letterSpacing: ".08em",
                        textTransform: "uppercase",
                        background: "rgba(201,168,76,.08)",
                      }}
                    >
                      Pelunasan 50%
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section id="testimoni" style={{ padding: "120px 60px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 80 }}>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginBottom: 16,
                }}
              >
                — Klien Bicara —
              </p>
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(32px,4vw,52px)",
                  fontWeight: 300,
                  color: "var(--cream)",
                  lineHeight: 1.15,
                }}
              >
                Kepercayaan adalah{" "}
                <em style={{ fontStyle: "italic" }}>Segalanya</em>
              </h2>
            </div>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: 20,
            }}
          >
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <div className="testi-card">
                  <div
                    style={{
                      display: "flex",
                      gap: 4,
                      marginBottom: 20,
                      paddingTop: 20,
                    }}
                  >
                    {Array(t.rating)
                      .fill(0)
                      .map((_, j) => (
                        <span
                          key={j}
                          style={{ color: "var(--gold)", fontSize: 14 }}
                        >
                          ★
                        </span>
                      ))}
                  </div>
                  <p
                    style={{
                      fontSize: 14,
                      color: "var(--text-muted)",
                      lineHeight: 1.8,
                      marginBottom: 24,
                      fontStyle: "italic",
                    }}
                  >
                    "{t.text}"
                  </p>
                  <div
                    style={{
                      display: "flex",
                      gap: 14,
                      alignItems: "center",
                      borderTop: "1px solid var(--border)",
                      paddingTop: 20,
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        background:
                          "linear-gradient(135deg,var(--gold-dim),var(--gold))",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#0a0a08",
                      }}
                    >
                      {t.init}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 500,
                          color: "var(--cream)",
                        }}
                      >
                        {t.name}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "var(--text-faint)",
                          marginTop: 2,
                        }}
                      >
                        {t.role}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────── */}
      <section
        id="harga"
        style={{ padding: "120px 60px", background: "var(--dark2)" }}
      >
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 60 }}>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginBottom: 16,
                }}
              >
                — Harga Langganan —
              </p>
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(32px,4vw,52px)",
                  fontWeight: 300,
                  color: "var(--cream)",
                  lineHeight: 1.15,
                  marginBottom: 16,
                }}
              >
                Investasi yang <em style={{ fontStyle: "italic" }}>Sepadan</em>
              </h2>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: 14,
                  marginBottom: 36,
                }}
              >
                Paket maintenance & layanan bulanan untuk bisnis yang ingin
                terus berkembang
              </p>
              {/* Toggle */}
              <div
                style={{
                  display: "inline-flex",
                  border: "1px solid var(--border)",
                  padding: 4,
                  gap: 4,
                }}
              >
                {["monthly", "yearly"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setBillingCycle(c)}
                    style={{
                      padding: "8px 24px",
                      fontSize: 12,
                      letterSpacing: ".08em",
                      textTransform: "uppercase",
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "Jost,sans-serif",
                      transition: "all .2s",
                      background:
                        billingCycle === c ? "var(--gold)" : "transparent",
                      color:
                        billingCycle === c ? "#0a0a08" : "var(--text-muted)",
                    }}
                  >
                    {c === "monthly" ? "Bulanan" : "Tahunan"}
                    {c === "yearly" && (
                      <span
                        style={{
                          fontSize: 10,
                          marginLeft: 4,
                          color:
                            billingCycle === c ? "#0a0a08" : "var(--gold-dim)",
                        }}
                      >
                        (Hemat 20%)
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: 20,
              alignItems: "start",
            }}
          >
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div
                  className={`plan-card${p.color === "gold" ? " featured" : ""}`}
                >
                  {p.badge && (
                    <div
                      style={{
                        position: "absolute",
                        top: -12,
                        left: "50%",
                        transform: "translateX(-50%)",
                        background:
                          p.color === "gold" ? "var(--gold)" : "var(--dark3)",
                        border: "1px solid var(--border)",
                        padding: "4px 16px",
                        fontSize: 11,
                        letterSpacing: ".1em",
                        textTransform: "uppercase",
                        color: p.color === "gold" ? "#0a0a08" : "var(--gold)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.badge}
                    </div>
                  )}
                  <div
                    style={{
                      marginBottom: 8,
                      fontSize: 11,
                      letterSpacing: ".15em",
                      textTransform: "uppercase",
                      color: "var(--gold-dim)",
                    }}
                  >
                    {p.name}
                  </div>
                  {p.price ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: 4,
                        marginBottom: 8,
                      }}
                    >
                      <span
                        className="serif"
                        style={{
                          fontSize: 42,
                          fontWeight: 300,
                          color: "var(--cream)",
                        }}
                      >
                        {fmt(
                          billingCycle === "yearly"
                            ? Math.round(p.price * 0.8)
                            : p.price,
                        )}
                      </span>
                      <span
                        style={{ fontSize: 13, color: "var(--text-faint)" }}
                      >
                        {p.period}
                      </span>
                    </div>
                  ) : (
                    <div
                      className="serif"
                      style={{
                        fontSize: 42,
                        fontWeight: 300,
                        color: "var(--cream)",
                        marginBottom: 8,
                      }}
                    >
                      Custom
                    </div>
                  )}
                  {billingCycle === "yearly" && p.price && (
                    <div
                      style={{
                        fontSize: 11,
                        color: "var(--gold)",
                        marginBottom: 16,
                      }}
                    >
                      Hemat {fmt(Math.round(p.price * 0.2 * 12))}/tahun
                    </div>
                  )}
                  <div
                    style={{
                      height: 1,
                      background: "var(--border)",
                      margin: "20px 0",
                    }}
                  />
                  <ul style={{ listStyle: "none", marginBottom: 32 }}>
                    {p.features.map((f) => (
                      <li
                        key={f}
                        style={{
                          display: "flex",
                          gap: 10,
                          alignItems: "flex-start",
                          marginBottom: 12,
                          fontSize: 13,
                          color: "var(--text-muted)",
                        }}
                      >
                        <span
                          style={{
                            color: "var(--gold)",
                            fontSize: 11,
                            marginTop: 2,
                          }}
                        >
                          ✦
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    className={
                      p.color === "gold" ? "btn-gold" : "btn-outline-gold"
                    }
                    style={{
                      width: "100%",
                      justifyContent: "center",
                      padding: "13px",
                      fontSize: 12,
                    }}
                  >
                    {p.price ? "Mulai Sekarang" : "Hubungi Tim Kami"}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div
              style={{
                marginTop: 60,
                border: "1px solid var(--border)",
                padding: "32px 40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 20,
              }}
            >
              <div>
                <p
                  className="serif"
                  style={{
                    fontSize: 22,
                    fontWeight: 300,
                    color: "var(--cream)",
                    marginBottom: 6,
                  }}
                >
                  Butuh proyek satu kali tanpa langganan?
                </p>
                <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                  Hubungi kami langsung untuk mendapatkan penawaran custom
                  sesuai kebutuhan spesifik Anda.
                </p>
              </div>
              <button
                className="btn-gold"
                onClick={() => setOrder(SERVICES[0])}
              >
                Konsultasi Gratis ✦
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────── */}
      <section
        style={{
          padding: "120px 60px",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(201,168,76,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,.03) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 600,
            height: 400,
            background:
              "radial-gradient(ellipse,rgba(201,168,76,.07) 0%,transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <Reveal>
          <div
            style={{
              maxWidth: 700,
              margin: "0 auto",
              position: "relative",
              zIndex: 1,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
                marginBottom: 32,
              }}
            >
              <div
                style={{ width: 60, height: 1, background: "var(--gold-dim)" }}
              />
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: ".2em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                }}
              >
                Mulai Hari Ini
              </span>
              <div
                style={{ width: 60, height: 1, background: "var(--gold-dim)" }}
              />
            </div>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(36px,5vw,68px)",
                fontWeight: 300,
                color: "var(--cream)",
                lineHeight: 1.1,
                letterSpacing: "-.02em",
                marginBottom: 24,
              }}
            >
              Wujudkan Impian Digital Anda Bersama Kami
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: 16,
                lineHeight: 1.8,
                marginBottom: 48,
                fontWeight: 300,
              }}
            >
              Konsultasi gratis, tanpa komitmen. Tim kami siap membantu Anda
              menemukan solusi terbaik.
            </p>
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                className="btn-gold"
                style={{ fontSize: 14, padding: "18px 48px" }}
                onClick={() => setOrder(SERVICES[0])}
              >
                Mulai Proyek Sekarang ✦
              </button>
              <a
                href="https://wa.me/6281234567890"
                className="btn-outline-gold"
                style={{
                  fontSize: 14,
                  padding: "18px 40px",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                💬 Chat WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "60px 60px 40px",
          background: "var(--dark2)",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr 1fr",
              gap: 48,
              marginBottom: 60,
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    border: "1px solid var(--gold-dim)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Cormorant Garamond,serif",
                      fontSize: 16,
                      color: "var(--gold)",
                    }}
                  >
                    V
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: "Cormorant Garamond,serif",
                    fontSize: 18,
                    color: "var(--cream)",
                  }}
                >
                  VERTEX Studio
                </span>
              </div>
              <p
                style={{
                  fontSize: 13,
                  color: "var(--text-faint)",
                  lineHeight: 1.8,
                  maxWidth: 260,
                }}
              >
                Crafting premium digital experiences — websites, games, and
                mobile apps that stand out from the crowd.
              </p>
            </div>
            {[
              [
                "Layanan",
                [
                  "Website Premium",
                  "Game Development",
                  "Aplikasi Mobile",
                  "UI/UX Design",
                ],
              ],
              ["Perusahaan", ["Tentang Kami", "Portfolio", "Blog", "Karir"]],
              [
                "Kontak",
                [
                  "hello@vertexstudio.id",
                  "0812-3456-7890",
                  "Jakarta, Indonesia",
                  "Mon–Sat 09:00–18:00",
                ],
              ],
            ].map(([title, items]) => (
              <div key={title}>
                <h4
                  style={{
                    fontSize: 11,
                    letterSpacing: ".15em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                    marginBottom: 20,
                  }}
                >
                  {title}
                </h4>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  {items.map((item) => (
                    <li
                      key={item}
                      style={{ fontSize: 13, color: "var(--text-faint)" }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div
            style={{
              borderTop: "1px solid var(--border)",
              paddingTop: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <p style={{ fontSize: 12, color: "var(--text-faint)" }}>
              © 2026 Vertex Studio. All rights reserved.
            </p>
            <div style={{ display: "flex", gap: 24 }}>
              {["Privasi", "Syarat", "Cookies"].map((l) => (
                <span
                  key={l}
                  style={{
                    fontSize: 12,
                    color: "var(--text-faint)",
                    cursor: "pointer",
                  }}
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}