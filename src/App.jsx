import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  ArrowDown,
  Recycle,
  Award,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  X,
  Plus,
  Minus,
  ChevronRight,
  Globe,
  Leaf,
  Building2,
  Sparkles,
  QrCode
} from 'lucide-react';

const ASSETS = {
  hero: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=2000&q=80',
  cestino: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1000&q=80',
  ecoSingle: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80',
  proSingle: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80',
  ecoPack3: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80',
  proPack3: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80',
  mixBundle: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=800&q=80',
  ecoBox12: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80',
  proBox12: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80'
};

const PRODUCTS = [
  {
    id: 'eco-single',
    line: 'ECO',
    name: { it: 'PadelLoop Eco — Tubo Singolo (3 Palline)', en: 'PadelLoop Eco — Single Can (3 Balls)' },
    subtitle: { it: 'Ideale per allenamenti e partite amatoriali', en: 'Ideal for training and casual matches' },
    price: 5.90,
    co2Saved: '0.45 kg',
    image: ASSETS.ecoSingle,
    badge: { it: '100% Riciclata', en: '100% Recycled' }
  },
  {
    id: 'pro-single',
    line: 'PRO',
    name: { it: 'PadelLoop Pro — Tubo Singolo (3 Palline)', en: 'PadelLoop Pro — Single Can (3 Balls)' },
    subtitle: { it: 'Rimbalzo certificato torneo e alta durata', en: 'Tournament certified bounce & high durability' },
    price: 7.50,
    co2Saved: '0.42 kg',
    image: ASSETS.proSingle,
    badge: { it: 'Pro Performance', en: 'Pro Performance' }
  },
  {
    id: 'eco-pack3',
    line: 'ECO',
    name: { it: 'PadelLoop Eco — Pack 3 Tubi (9 Palline)', en: 'PadelLoop Eco — 3-Can Pack (9 Balls)' },
    subtitle: { it: 'Scorta settimanale sostenibile', en: 'Sustainable weekly supply' },
    price: 16.50,
    co2Saved: '1.35 kg',
    image: ASSETS.ecoPack3,
    badge: { it: 'Risparmio 7%', en: 'Save 7%' }
  },
  {
    id: 'pro-pack3',
    line: 'PRO',
    name: { it: 'PadelLoop Pro — Pack 3 Tubi (9 Palline)', en: 'PadelLoop Pro — 3-Can Pack (9 Balls)' },
    subtitle: { it: 'Per giocatori agonisti e tornei weekend', en: 'For competitive players & weekend tournaments' },
    price: 21.00,
    co2Saved: '1.26 kg',
    image: ASSETS.proPack3,
    badge: { it: 'Più Scelto', en: 'Best Seller' }
  },
  {
    id: 'mix-bundle',
    line: 'MIX',
    name: { it: 'Starter Bundle Mix — 2 Pro + 2 Eco', en: 'Starter Mix Bundle — 2 Pro + 2 Eco' },
    subtitle: { it: 'Prova entrambe le linee in campo', en: 'Test both lines on court' },
    price: 24.90,
    co2Saved: '1.74 kg',
    image: ASSETS.mixBundle,
    badge: { it: 'Edizione Lancio', en: 'Launch Edition' }
  },
  {
    id: 'eco-box12',
    line: 'ECO',
    name: { it: 'Club & Academy Box Eco — 12 Tubi (36 Palline)', en: 'Club & Academy Eco Box — 12 Cans (36 Balls)' },
    subtitle: { it: 'Perfetto per maestri e scuole padel', en: 'Perfect for coaches and padel academies' },
    price: 62.00,
    co2Saved: '5.40 kg',
    image: ASSETS.ecoBox12,
    badge: { it: 'Maestri & Scuole', en: 'Coaches & Schools' }
  },
  {
    id: 'pro-box12',
    line: 'PRO',
    name: { it: 'Tournament Box Pro — 12 Tubi (36 Palline)', en: 'Tournament Pro Box — 12 Cans (36 Balls)' },
    subtitle: { it: 'Massima costanza per tornei e circoli', en: 'Maximum consistency for tournaments & clubs' },
    price: 79.00,
    co2Saved: '5.04 kg',
    image: ASSETS.proBox12,
    badge: { it: 'Formato Club', en: 'Club Format' }
  }
];

const CLUBS = [
  { name: 'Bergamo Padel Arena', city: 'Bergamo', ballsCollected: '4.820', co2: '723 kg' },
  { name: 'Milano Zero-Waste Padel Club', city: 'Milano', ballsCollected: '7.410', co2: '1.111 kg' },
  { name: 'Brescia Green Court', city: 'Brescia', ballsCollected: '3.290', co2: '493 kg' },
  { name: 'Monza & Brianza Padel Hub', city: 'Monza', ballsCollected: '5.150', co2: '772 kg' }
];

export default function App() {
  const [lang, setLang] = useState('it');
  const [filter, setFilter] = useState('ALL');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [clubFormSent, setClubFormSent] = useState(false);

  const filteredProducts = filter === 'ALL'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.line === filter);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  useEffect(() => {
    document.title = 'PadelLoop — Economia Circolare per il Padel | by ReBounce';
  }, []);

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: '#071324', color: '#F8FAFC', fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
      {/* HERO SECTION */}
      <header
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundImage: `linear-gradient(180deg, rgba(6, 18, 36, 0.72) 0%, rgba(6, 18, 36, 0.55) 50%, rgba(7, 19, 36, 0.96) 100%), url(${ASSETS.hero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '28px clamp(20px, 5vw, 72px)'
        }}
      >
        {/* TOP NAVBAR */}
        <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', width: '100%' }}>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: '#FFFFFF', fontWeight: 900, fontSize: '24px', letterSpacing: '-0.03em' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '10px', backgroundColor: '#C6F432', color: '#071324' }}>
              <Recycle size={22} strokeWidth={2.5} />
            </span>
            <span>Padel<span style={{ color: '#C6F432' }}>Loop</span></span>
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(14px, 2.5vw, 32px)', flexWrap: 'wrap' }}>
            <a href="#shop" style={{ color: '#F1F5F9', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>Shop</a>
            <a href="#ciclo" style={{ color: '#F1F5F9', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>{lang === 'it' ? 'Il Ciclo Circolare' : 'Circular Loop'}</a>
            <a href="#circoli" style={{ color: '#F1F5F9', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>{lang === 'it' ? 'Circoli Partner' : 'Partner Clubs'}</a>
            <a href="#club-b2b" style={{ color: '#F1F5F9', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>{lang === 'it' ? 'Per i Club' : 'For Clubs'}</a>
            <a href="#chi-siamo" style={{ color: '#F1F5F9', textDecoration: 'none', fontWeight: 600, fontSize: '15px' }}>{lang === 'it' ? 'Chi Siamo' : 'About Us'}</a>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700 }}>
              <button onClick={() => setLang('it')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: lang === 'it' ? '#C6F432' : '#94A3B8', fontWeight: 800 }}>IT</button>
              <span style={{ color: '#475569' }}>|</span>
              <button onClick={() => setLang('en')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: lang === 'en' ? '#C6F432' : '#94A3B8', fontWeight: 800 }}>EN</button>
            </div>

            <button
              onClick={() => setCartOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                borderRadius: '999px',
                border: '1px solid #C6F432',
                backgroundColor: 'rgba(198, 244, 50, 0.12)',
                color: '#C6F432',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              <ShoppingBag size={18} />
              <span>{totalItems}</span>
            </button>
          </div>
        </nav>

        {/* HERO HEADLINE */}
        <div style={{ maxWidth: '1280px', width: '100%', margin: '48px auto' }}>
          <h1
            style={{
              fontSize: 'clamp(2.4rem, 6.2vw, 5.4rem)',
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              color: '#F8FAFC',
              margin: 0
            }}
          >
            PROTECTING OUR PLANET,<br />
            WITHOUT COMPROMISING<br />
            <span style={{ color: '#C6F432' }}>THE GAME.</span>
          </h1>
        </div>

        {/* HERO BOTTOM BAR */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px', width: '100%' }}>
          <div>
            <p style={{ margin: '0 0 4px', fontSize: '17px', fontWeight: 600, color: '#E2E8F0' }}>
              {lang === 'it' ? 'Economia circolare per il padel.' : 'Circular economy for padel.'}
            </p>
            <p style={{ margin: '0 0 4px', fontSize: '17px', fontWeight: 600, color: '#E2E8F0' }}>
              {lang === 'it' ? 'Zero rifiuti in discarica.' : 'Zero landfill waste.'}
            </p>
            <p style={{ margin: '0 0 16px', fontSize: '17px', fontWeight: 800, color: '#C6F432' }}>
              {lang === 'it' ? 'Rimbalzo ufficiale certificato.' : 'Certified official bounce.'}
            </p>
            <a href="#shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#F8FAFC', textDecoration: 'none', fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em' }}>
              <ArrowDown size={16} color="#C6F432" />
              <span>{lang === 'it' ? 'SCORRI PER ESPLORARE' : 'SCROLL TO EXPLORE'}</span>
            </a>
          </div>

          <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.15em', color: '#94A3B8' }}>
            PADEL LOOP — SISTEMA CIRCOLARE ZERO-WASTE
          </div>
        </div>
      </header>

      {/* SHOP SECTION */}
      <section id="shop" style={{ padding: '88px clamp(20px, 5vw, 72px)', maxWidth: '1360px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '40px' }}>
          <div>
            <span style={{ color: '#C6F432', fontWeight: 800, fontSize: '13px', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              SHOP CIRCOLARE
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 900, margin: '8px 0 0', letterSpacing: '-0.02em' }}>
              {lang === 'it' ? 'Scegli le tue palline rigenerate' : 'Choose your regenerated balls'}
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['ALL', 'PRO', 'ECO', 'MIX'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '999px',
                  border: filter === cat ? '1px solid #C6F432' : '1px solid #1E293B',
                  backgroundColor: filter === cat ? '#C6F432' : '#0F1E36',
                  color: filter === cat ? '#071324' : '#E2E8F0',
                  fontWeight: 800,
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                {cat === 'ALL' ? (lang === 'it' ? 'Tutte (7)' : 'All (7)') : `PadelLoop ${cat}`}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '24px' }}>
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              style={{
                backgroundColor: '#0D1C33',
                border: '1px solid #1E3252',
                borderRadius: '20px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ position: 'relative', height: '210px', overflow: 'hidden' }}>
                  <img src={prod.image} alt={prod.name[lang]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span style={{ position: 'absolute', top: '14px', left: '14px', backgroundColor: '#C6F432', color: '#071324', fontWeight: 800, fontSize: '12px', padding: '5px 12px', borderRadius: '999px' }}>
                    {prod.badge[lang]}
                  </span>
                  <span style={{ position: 'absolute', bottom: '14px', right: '14px', backgroundColor: 'rgba(7,19,36,0.85)', color: '#C6F432', fontWeight: 700, fontSize: '12px', padding: '4px 10px', borderRadius: '8px' }}>
                    -{prod.co2Saved} CO₂
                  </span>
                </div>

                <div style={{ padding: '22px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 800, color: '#C6F432', letterSpacing: '0.1em', marginBottom: '6px' }}>
                    LINEA {prod.line}
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '0 0 8px', lineHeight: 1.3 }}>
                    {prod.name[lang]}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#94A3B8', margin: 0 }}>
                    {prod.subtitle[lang]}
                  </p>
                </div>
              </div>

              <div style={{ padding: '0 22px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '22px', fontWeight: 900, color: '#FFFFFF' }}>
                  €{prod.price.toFixed(2)}
                </span>
                <button
                  onClick={() => addToCart(prod)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: '#C6F432',
                    color: '#071324',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '10px 18px',
                    fontWeight: 800,
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}
                >
                  <Plus size={16} strokeWidth={2.5} />
                  <span>{lang === 'it' ? 'Aggiungi' : 'Add'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* IL CICLO CIRCOLARE */}
      <section id="ciclo" style={{ backgroundColor: '#0B192E', padding: '88px clamp(20px, 5vw, 72px)', borderTop: '1px solid #1E3252', borderBottom: '1px solid #1E3252' }}>
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <span style={{ color: '#C6F432', fontWeight: 800, fontSize: '13px', letterSpacing: '0.14em' }}>
            COME FUNZIONA
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 900, margin: '8px 0 40px' }}>
            {lang === 'it' ? 'Il Ciclo Circolare PadelLoop in 4 fasi' : 'The 4-Step PadelLoop Circular Cycle'}
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {[
              { step: '01', icon: <Recycle size={26} color="#C6F432" />, title: 'Raccolta nei Circoli', desc: 'Deposita le palline esauste negli Smart Bin dual-compartment installati a bordo campo.' },
              { step: '02', icon: <QrCode size={26} color="#C6F432" />, title: 'Scansione & Punti Green', desc: 'Inquadra il QR sul contenitore, registra il conferimento e accumula sconti sui prossimi tubi.' },
              { step: '03', icon: <Sparkles size={26} color="#C6F432" />, title: 'Rigenerazione Pressione', desc: 'Ripressurizzazione certificata e rinnovo del feltro per garantire rimbalzo pari al nuovo.' },
              { step: '04', icon: <Award size={26} color="#C6F432" />, title: 'Ritorno in Campo', desc: 'Le palline tornano nei circoli e nello shop online riducendo fino al 75% le emissioni di CO₂.' }
            ].map((item) => (
              <div key={item.step} style={{ backgroundColor: '#071324', border: '1px solid #1E3252', borderRadius: '20px', padding: '28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                  {item.icon}
                  <span style={{ fontSize: '14px', fontWeight: 900, color: '#475569' }}>{item.step}</span>
                </div>
                <h3 style={{ fontSize: '19px', fontWeight: 800, margin: '0 0 10px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: '#94A3B8', margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CIRCOLI PARTNER */}
      <section id="circoli" style={{ padding: '88px clamp(20px, 5vw, 72px)', maxWidth: '1360px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', alignItems: 'center' }}>
          <div>
            <span style={{ color: '#C6F432', fontWeight: 800, fontSize: '13px', letterSpacing: '0.14em' }}>
              RETE RACCOLTA ATTIVA
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 900, margin: '8px 0 16px' }}>
              {lang === 'it' ? 'Circoli Partner & Smart Bin' : 'Partner Clubs & Smart Bins'}
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '16px', lineHeight: 1.6, marginBottom: '28px' }}>
              {lang === 'it'
                ? 'Ogni circolo aderente riceve i nostri contenitori di raccolta differenziata per palline e tubi PET, con report ESG mensile certificato.'
                : 'Every partner club receives our dual-compartment bins for balls and PET cans, complete with a certified monthly ESG report.'}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {CLUBS.map((club) => (
                <div key={club.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0D1C33', border: '1px solid #1E3252', borderRadius: '14px', padding: '14px 18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <MapPin size={18} color="#C6F432" />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '15px' }}>{club.name}</div>
                      <div style={{ fontSize: '12px', color: '#94A3B8' }}>{club.city}</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 800, color: '#C6F432', fontSize: '14px' }}>{club.ballsCollected} palline</div>
                    <div style={{ fontSize: '12px', color: '#94A3B8' }}>-{club.co2} CO₂</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderRadius: '24px', overflow: 'hidden', border: '1px solid #1E3252', backgroundColor: '#0D1C33' }}>
            <img src={ASSETS.cestino} alt="PadelLoop Smart Bin" style={{ width: '100%', height: '380px', objectFit: 'cover' }} />
            <div style={{ padding: '24px' }}>
              <div style={{ fontWeight: 800, fontSize: '18px', marginBottom: '6px' }}>PadelLoop Dual-Compartment Bin</div>
              <p style={{ color: '#94A3B8', fontSize: '14px', margin: 0 }}>
                Separazione immediata tra palline pressurizzate e tubi in plastica/alluminio con tracciamento QR integrato.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PER I CLUB B2B */}
      <section id="club-b2b" style={{ backgroundColor: '#0B192E', padding: '88px clamp(20px, 5vw, 72px)', borderTop: '1px solid #1E3252' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: '#071324', border: '1px solid #1E3252', borderRadius: '24px', padding: 'clamp(24px, 5vw, 48px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#C6F432', fontWeight: 800, fontSize: '13px', letterSpacing: '0.12em', marginBottom: '10px' }}>
            <Building2 size={18} />
            <span>PROGRAMMA B2B CIRCOLI & SPONSOR</span>
          </div>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 900, margin: '0 0 12px' }}>
            Porta PadelLoop nel tuo Circolo
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '15px', marginBottom: '28px' }}>
            Installazione Smart Bin, ritiro periodico programmato, fornitura palline Pro/Eco a listino club e Bilancio di Sostenibilità ESG per i tuoi sponsor.
          </p>

          {clubFormSent ? (
            <div style={{ padding: '20px', borderRadius: '14px', backgroundColor: 'rgba(198,244,50,0.12)', border: '1px solid #C6F432', color: '#C6F432', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '12px' }}>
              <CheckCircle2 size={22} />
              <span>Richiesta inviata! Il team B2B ReBounce ti contatterà entro 24 ore.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setClubFormSent(true);
              }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}
            >
              <input required placeholder="Nome del Circolo" style={{ padding: '14px 16px', borderRadius: '12px', border: '1px solid #1E3252', backgroundColor: '#0D1C33', color: '#FFF' }} />
              <input required placeholder="Città / Provincia" style={{ padding: '14px 16px', borderRadius: '12px', border: '1px solid #1E3252', backgroundColor: '#0D1C33', color: '#FFF' }} />
              <input required type="email" placeholder="Email referente" style={{ padding: '14px 16px', borderRadius: '12px', border: '1px solid #1E3252', backgroundColor: '#0D1C33', color: '#FFF' }} />
              <button type="submit" style={{ padding: '14px 24px', borderRadius: '12px', border: 'none', backgroundColor: '#C6F432', color: '#071324', fontWeight: 900, cursor: 'pointer' }}>
                Richiedi Kit Circolo
              </button>
            </form>
          )}
        </div>
      </section>

      {/* CHI SIAMO & FOOTER */}
      <footer id="chi-siamo" style={{ padding: '64px clamp(20px, 5vw, 72px) 40px', maxWidth: '1360px', margin: '0 auto', borderTop: '1px solid #1E3252' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '32px', marginBottom: '40px' }}>
          <div style={{ maxWidth: '460px' }}>
            <div style={{ fontSize: '22px', fontWeight: 900, marginBottom: '12px' }}>
              Padel<span style={{ color: '#C6F432' }}>Loop</span> <span style={{ fontSize: '13px', color: '#94A3B8', fontWeight: 600 }}>by ReBounce</span>
            </div>
            <p style={{ color: '#94A3B8', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
              Startup italiana dedicata all&apos;economia circolare negli sport di racchetta. Trasformiamo un rifiuto sportivo ad alto impatto ambientale in una risorsa certificata per giocatori e circoli.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', fontSize: '14px', color: '#94A3B8' }}>
            <div>
              <div style={{ color: '#FFF', fontWeight: 800, marginBottom: '10px' }}>Certificazioni</div>
              <div>Rimbalzo Standard FIP/ITF</div>
              <div>Tracciabilità ESG QR</div>
              <div>Zero-Landfill Supply Chain</div>
            </div>
            <div>
              <div style={{ color: '#FFF', fontWeight: 800, marginBottom: '10px' }}>Contatti</div>
              <div>info@padelloop.it</div>
              <div>Bergamo — Milano, Italia</div>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '12px', color: '#64748B', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <span>© {new Date().getFullYear()} ReBounce S.r.l. — Tutti i diritti riservati.</span>
          <span>PadelLoop Circular System</span>
        </div>
      </footer>

      {/* DRAWER CARRELLO */}
      {cartOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.65)', zIndex: 50, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '100%', maxWidth: '420px', backgroundColor: '#0B192E', height: '100%', padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '1px solid #1E3252' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 900 }}>Il tuo Carrello ({totalItems})</h3>
                <button onClick={() => { setCartOpen(false); setCheckoutDone(false); }} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
                  <X size={24} />
                </button>
              </div>

              {checkoutDone ? (
                <div style={{ padding: '24px', borderRadius: '16px', backgroundColor: 'rgba(198,244,50,0.12)', border: '1px solid #C6F432', color: '#C6F432', textAlign: 'center' }}>
                  <CheckCircle2 size={36} style={{ marginBottom: '10px' }} />
                  <div style={{ fontWeight: 900, fontSize: '18px', marginBottom: '6px' }}>Ordine confermato!</div>
                  <div style={{ fontSize: '14px', color: '#E2E8F0' }}>Grazie per aver scelto PadelLoop. Riceverai i dettagli via email.</div>
                </div>
              ) : cart.length === 0 ? (
                <p style={{ color: '#94A3B8', fontSize: '15px' }}>Il carrello è vuoto. Aggiungi i tubi PadelLoop Pro o Eco dallo shop.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '62vh', overflowY: 'auto' }}>
                  {cart.map((item) => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#071324', padding: '14px', borderRadius: '12px', border: '1px solid #1E3252' }}>
                      <div style={{ maxWidth: '210px' }}>
                        <div style={{ fontWeight: 800, fontSize: '14px' }}>{item.name[lang]}</div>
                        <div style={{ color: '#C6F432', fontWeight: 700, fontSize: '13px', marginTop: '4px' }}>€{(item.price * item.qty).toFixed(2)}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button onClick={() => updateQty(item.id, -1)} style={{ width: '28px', height: '28px', borderRadius: '8px', border: '1px solid #1E3252', backgroundColor: '#0D1C33', color: '#FFF', cursor: 'pointer' }}><Minus size={14} /></button>
                        <span style={{ fontWeight: 800 }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} style={{ width: '28px', height: '28px', borderRadius: '8px', border: '1px solid #1E3252', backgroundColor: '#0D1C33', color: '#FFF', cursor: 'pointer' }}><Plus size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && !checkoutDone && (
              <div style={{ borderTop: '1px solid #1E3252', paddingTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 900, marginBottom: '16px' }}>
                  <span>Totale</span>
                  <span style={{ color: '#C6F432' }}>€{totalPrice.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => { setCheckoutDone(true); setCart([]); }}
                  style={{ width: '100%', padding: '14px', borderRadius: '12px', border: 'none', backgroundColor: '#C6F432', color: '#071324', fontWeight: 900, fontSize: '15px', cursor: 'pointer' }}
                >
                  Completa Ordine
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
