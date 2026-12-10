import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Check,
  ArrowRight,
  ArrowDown,
  Recycle,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  Building2,
  MapPin,
  Mail,
  QrCode,
  Tag,
  Globe,
  CheckCircle2,
  Info
} from 'lucide-react';

const ASSETS = {
  heroBg: 'https://i.postimg.cc/85mrPNQ7/Hero-Padel-Loop.jpg',
  logoPadelLoop: 'https://i.postimg.cc/sgWdh262/Logo-Padel-Loop-bianco.png',
  logoReBounce: 'https://i.postimg.cc/3xG5vwLV/Logo-Re-Bounce-bianco.png',
  binPhoto: 'https://i.postimg.cc/jj6pMFYh/Cestino-Padel-Loop.jpg',
  products: {
    ecoSingle: 'https://i.postimg.cc/4NmTXPpX/Padel-Loop-Eco.jpg',
    proSingle: 'https://i.postimg.cc/fTJhMCYw/Padel-Loop-Pro.jpg',
    ecoPack3: 'https://i.postimg.cc/Kc92Xw3Z/3Tube-Eco.jpg',
    proPack3: 'https://i.postimg.cc/wT7d92LZ/3Tube-Pro.jpg',
    mixBundle: 'https://i.postimg.cc/zXV1q7Tm/Mix-Bundle.jpg',
    ecoBox12: 'https://i.postimg.cc/tRrj0wZ2/Padel-Loop-Eco-BOX12.jpg',
    proBox12: 'https://i.postimg.cc/qMzdpw2d/Padel-Loop-Pro-BOX12.jpg',
  }
};

const PRODUCTS = [
  {
    id: 'eco-single',
    line: 'ECO',
    isMultipack: false,
    price: 4.90,
    balls: 3,
    image: ASSETS.products.ecoSingle,
    badge: { it: '100% Rigenerata', en: '100% Regenerated' },
    name: {
      it: 'PadelLoop ECO — Tubo Singolo (3 palline)',
      en: 'PadelLoop ECO — Single Tube (3 balls)'
    },
    specs: {
      it: [
        'Palline ripressurizzate certificate',
        'Rimbalzo ufficiale e pressione stabile',
        'Tubo in rPET 100% riciclato'
      ],
      en: [
        'Certified repressurized balls',
        'Official bounce & consistent pressure',
        '100% recycled rPET tube'
      ]
    }
  },
  {
    id: 'pro-single',
    line: 'PRO',
    isMultipack: false,
    price: 6.90,
    balls: 3,
    image: ASSETS.products.proSingle,
    badge: { it: 'Nuova Gomma Riciclata', en: 'Recycled Rubber Core' },
    name: {
      it: 'PadelLoop PRO — Tubo Singolo (3 palline)',
      en: 'PadelLoop PRO — Single Tube (3 balls)'
    },
    specs: {
      it: [
        '25–30% gomma riciclata micronizzata',
        'Feltro ad alta densità & Pressure Lock',
        'Tubo in rPET 100% riciclato'
      ],
      en: [
        '25–30% micronized recycled rubber core',
        'High-density felt & Pressure Lock',
        '100% recycled rPET tube'
      ]
    }
  },
  {
    id: 'eco-pack3',
    line: 'ECO',
    isMultipack: true,
    price: 14.50,
    balls: 9,
    image: ASSETS.products.ecoPack3,
    badge: { it: 'Più Scelto', en: 'Best Seller' },
    name: {
      it: 'PadelLoop ECO — Pack 3 Tubi (9 palline)',
      en: 'PadelLoop ECO — 3-Tube Pack (9 balls)'
    },
    specs: {
      it: [
        'Ideale per allenamenti e partite settimanali',
        'Rimbalzo certificato e pressione costante',
        '~30% di risparmio rispetto ai brand tradizionali'
      ],
      en: [
        'Ideal for weekly training & social games',
        'Certified bounce & consistent pressure',
        '~30% savings vs legacy brands'
      ]
    }
  },
  {
    id: 'pro-pack3',
    line: 'PRO',
    isMultipack: true,
    price: 19.90,
    balls: 9,
    image: ASSETS.products.proPack3,
    badge: { it: 'Performance Tornei', en: 'Tournament Grade' },
    name: {
      it: 'PadelLoop PRO — Pack 3 Tubi (9 palline)',
      en: 'PadelLoop PRO — 3-Tube Pack (9 balls)'
    },
    specs: {
      it: [
        'Massima velocità e controllo di palla',
        '25–30% gomma riciclata da recupero',
        'Zero rifiuti in discarica'
      ],
      en: [
        'Maximum ball speed and control',
        '25–30% reclaimed recycled rubber',
        'Zero landfill waste'
      ]
    }
  },
  {
    id: 'mix-bundle',
    line: 'MIX',
    isMultipack: true,
    price: 22.90,
    balls: 12,
    image: ASSETS.products.mixBundle,
    badge: { it: 'Prova Entrambe le Linee', en: 'Try Both Lines' },
    name: {
      it: 'Discovery Bundle — 4 Tubi (2 PRO + 2 ECO)',
      en: 'Discovery Bundle — 4 Tubes (2 PRO + 2 ECO)'
    },
    specs: {
      it: [
        '6 palline PRO + 6 palline ECO rigenerate',
        'Perfetto per confrontare feeling e rimbalzo',
        'Sconto codice LOOP50 applicabile'
      ],
      en: [
        '6 PRO balls + 6 regenerated ECO balls',
        'Perfect to test feel and bounce side-by-side',
        'Eligible for LOOP50 promo code'
      ]
    }
  },
  {
    id: 'eco-box12',
    line: 'ECO',
    isMultipack: true,
    price: 54.00,
    balls: 36,
    image: ASSETS.products.ecoBox12,
    badge: { it: 'Spedizione Gratuita', en: 'Free Shipping' },
    name: {
      it: 'PadelLoop ECO — Box 12 Tubi (36 palline)',
      en: 'PadelLoop ECO — 12-Tube Box (36 balls)'
    },
    specs: {
      it: [
        'Scorta team, maestri e partite frequenti',
        '€4,50 a tubo — massimo risparmio sostenibile',
        'Consegna gratuita inclusa'
      ],
      en: [
        'Stock for teams, coaches & frequent play',
        '€4.50 per tube — maximum sustainable value',
        'Free shipping included'
      ]
    }
  },
  {
    id: 'pro-box12',
    line: 'PRO',
    isMultipack: true,
    price: 75.00,
    balls: 36,
    image: ASSETS.products.proBox12,
    badge: { it: 'Spedizione Gratuita', en: 'Free Shipping' },
    name: {
      it: 'PadelLoop PRO — Box 12 Tubi (36 palline)',
      en: 'PadelLoop PRO — 12-Tube Box (36 balls)'
    },
    specs: {
      it: [
        'Scorta agonistica per club e giocatori PRO',
        '€6,25 a tubo con nucleo in gomma riciclata',
        'Consegna gratuita inclusa'
      ],
      en: [
        'Competitive stock for clubs & PRO players',
        '€6.25 per tube with recycled rubber core',
        'Free shipping included'
      ]
    }
  }
];

const PARTNER_CLUB_SLOTS = [
  { id: 'Club 1', zone: 'Area Nord', courts: '—', bins: '—' },
  { id: 'Club 2', zone: 'Area Centro', courts: '—', bins: '—' },
  { id: 'Club 3', zone: 'Area Est', courts: '—', bins: '—' },
  { id: 'Club 4', zone: 'Area Ovest', courts: '—', bins: '—' },
  { id: 'Club 5', zone: 'Area Sud', courts: '—', bins: '—' },
  { id: 'Club 6', zone: 'Area Metropolitana', courts: '—', bins: '—' }
];

const TRANSLATIONS = {
  it: {
    nav: {
      shop: 'Shop',
      loop: 'Il Ciclo Circolare',
      clubs: 'Circoli Partner',
      forClubs: 'Per i Club',
      about: 'Chi Siamo'
    },
    hero: {
      sub1: 'Economia circolare per il padel.',
      sub2: 'Zero rifiuti in discarica.',
      sub3: 'Rimbalzo ufficiale certificato.',
      scroll: 'Scorri per esplorare',
      tag: 'PADEL LOOP — SISTEMA CIRCOLARE ZERO-WASTE'
    },
    marquee: [
      'RIMBALZO UFFICIALE CERTIFICATO',
      'ZERO RIFIUTI IN DISCARICA',
      '25–30% GOMMA RICICLATA MICRONIZZATA',
      'TUBI 100% rPET',
      'ECONOMIA CIRCOLARE REBOUNCE'
    ],
    shop: {
      eyebrow: 'CATALOGO CIRCOLARE',
      title: 'Scegli la tua pallina.',
      subtitle: 'Due linee tecniche, un unico ciclo chiuso: ECO rigenerate ad alta pressione per il gioco quotidiano e PRO prodotte con gomma riciclata per i tornei.',
      filters: {
        all: 'Tutti i Prodotti (7)',
        eco: 'Linea ECO',
        pro: 'Linea PRO',
        boxes: 'Pack & Box Risparmio'
      },
      vat: 'IVA incl.',
      addToCart: 'Aggiungi al Carrello',
      added: 'Aggiunto',
      promoBanner: 'Usa il codice LOOP50 per il 50% di sconto su Pack da 3, Bundle e Box da 12 • Spedizione gratuita sopra €39'
    },
    loop: {
      eyebrow: 'COME FUNZIONA IL SISTEMA',
      title: 'Dal campo al campo. Senza mai toccare una discarica.',
      lead: 'Ogni anno in Italia milioni di palline da padel diventano rifiuti indifferenziati non riciclabili. ReBounce trasforma questo scarto in nuova materia prima attraverso un processo industriale tracciato.',
      steps: [
        {
          num: '01',
          title: 'Raccolta a Bordo Campo',
          desc: 'I giocatori depositano palline esauste e tubi in plastica nei bidoni intelligenti PadelLoop a doppio scomparto installati nei circoli partner.'
        },
        {
          num: '02',
          title: 'Selezione & Ripressurizzazione (ECO)',
          desc: 'Le palline con feltro integro vengono sanificate e riportate alla pressione regolamentare tramite camere iperbariche certificate.'
        },
        {
          num: '03',
          title: 'Micronizzazione & Stampaggio (PRO)',
          desc: 'Le palline a fine vita vengono separate dal feltro, micronizzate in polvere di gomma e fuse al 25–30% nelle nuove mescole PRO.'
        },
        {
          num: '04',
          title: 'Ritorno in Campo con QR Gamification',
          desc: 'Scansionando il QR sul bidone, i giocatori tracciano la CO₂ risparmiata e sbloccano sconti immediati sui nuovi tubi PadelLoop.'
        }
      ]
    },
    clubs: {
      eyebrow: 'RETE CIRCOLI & FEEDBACK',
      title: 'Dove ci trovi & prime impressioni sul campo.',
      slotsTitle: 'Rete Circoli Partner (Slot Attivazione)',
      slotsNote: 'Spazi predisposti per l’installazione dei bidoni a doppio scomparto ReBounce.',
      statusOpen: 'Slot Disponibile',
      reviewsTitle: 'Feedback di Test (Esempi Illustrativi)',
      reviewsDisclaimer: 'Nota: le seguenti recensioni sono esempi illustrativi a scopo dimostrativo del progetto universitario e non rappresentano recensioni di utenti reali.',
      reviews: [
        {
          role: 'Giocatore Agonista — Test Linea PRO',
          quote: '“Rimbalzo rapido e costante anche dopo due ore di partita intensa. Impossibile distinguerle da una pallina vergine di fascia alta.”',
          rating: '5.0 / 5'
        },
        {
          role: 'Maestro Nazionale — Test Linea ECO',
          quote: '“Per i cesti d’allenamento e le partite settimanali le ECO garantiscono una pressione sorprendente a un costo nettamente inferiore.”',
          rating: '4.9 / 5'
        },
        {
          role: 'Gestore Circolo — Pilot Raccolta',
          quote: '“Il bidone a doppio scomparto ha azzerato i sacchi di palline nell’indifferenziato e coinvolto subito i soci grazie al QR code.”',
          rating: '5.0 / 5'
        }
      ]
    },
    b2b: {
      eyebrow: 'AREA B2B — PER I CIRCOLI',
      title: 'Trasforma il tuo circolo in un hub circolare a costo zero.',
      desc: 'Forniamo gratuitamente i bidoni a doppio scomparto PadelLoop, gestiamo il ritiro programmato e rilasciamo il Report ESG certificato per valorizzare la sostenibilità del tuo club.',
      binCaption: 'Bidone PadelLoop a doppio scomparto: raccolta differenziata di palline esauste e tubi in rPET direttamente a bordo campo.',
      bullets: [
        'Fornitura e ritiro periodico inclusi nel programma partner',
        'Report ESG annuale con kg di gomma recuperata e CO₂ evitata',
        'Listino dedicato B2B per maestri, tornei e pro-shop del circolo'
      ],
      form: {
        clubName: 'Nome del Circolo',
        city: 'Città / Provincia',
        courts: 'Numero di campi',
        email: 'Email di riferimento',
        submit: 'Richiedi Kit Partner & Listino B2B',
        success: 'Richiesta registrata. Il team B2B di ReBounce ti ricontatterà entro 24 ore.'
      }
    },
    about: {
      eyebrow: 'LA STARTUP DIETRO PADELLOOP',
      title: 'ReBounce: ripensare il ciclo di vita dello sport.',
      p1: 'ReBounce è la startup nata con l’obiettivo di eliminare lo spreco silenzioso delle palline da padel. Ogni anno, decine di milioni di palline e tubi in plastica finiscono in discarica o negli inceneritori dopo appena poche ore di gioco, generando un impatto ambientale enorme e costi sempre più alti per giocatori e circoli.',
      p2: 'Con il brand PadelLoop abbiamo progettato un ecosistema circolare completo: installiamo bidoni intelligenti a doppio scomparto direttamente nei circoli partner, recuperiamo palline e tubi esausti e li trasformiamo in due linee ad alte prestazioni — ECO (palline selezionate e ripressurizzate) e PRO (nuove palline realizzate con gomma riciclata da recupero).',
      p3: 'Il progetto nasce dall’iniziativa di 6 studenti dell’Università degli Studi di Bergamo, uniti dalla passione per il padel e dalla volontà di dimostrare che performance sportive e sostenibilità industriale possono convivere senza compromessi.',
      valuesTitle: 'I Nostri 4 Valori Fondamentali',
      values: [
        {
          num: '01',
          title: 'Circolarità Reale',
          desc: 'Non ci limitiamo a compensare le emissioni: chiudiamo fisicamente il ciclo dei materiali recuperando gomma e plastica dai campi da gioco.'
        },
        {
          num: '02',
          title: 'Performance Senza Compromessi',
          desc: 'Ogni pallina ECO e PRO rispetta rigorosi standard di pressione, peso e rimbalzo per garantire sensazioni di gioco professionali.'
        },
        {
          num: '03',
          title: 'Sostenibilità Accessibile',
          desc: 'Rendiamo la scelta ecologica anche la più conveniente per giocatori, maestri e circoli sportivi.'
        },
        {
          num: '04',
          title: 'Trasparenza Misurabile',
          desc: 'Tracciamo ogni kg di rifiuto evitato trasformandolo in dati concreti per i giocatori e in report ESG certificati per i circoli partner.'
        }
      ]
    },
    cart: {
      title: 'Il Tuo Carrello',
      empty: 'Il carrello è vuoto.',
      emptySub: 'Esplora le linee ECO e PRO per iniziare.',
      promoPlaceholder: 'Codice promo (es. LOOP50)',
      apply: 'Applica',
      promoApplied: 'Codice LOOP50 attivo: -50% su Pack & Box',
      promoInvalid: 'Codice valido solo su Pack da 3, Bundle e Box da 12',
      subtotal: 'Subtotale',
      discount: 'Sconto LOOP50',
      shipping: 'Spedizione',
      free: 'GRATUITA',
      freeShippingProgress: 'Aggiungi €{amount} per la spedizione gratuita',
      total: 'Totale',
      checkout: 'Procedi all’Ordine',
      orderDoneTitle: 'Ordine Simulato Confermato!',
      orderDoneDesc: 'Grazie per aver scelto PadelLoop. Questo e-commerce è un prototipo dimostrativo del progetto ReBounce.'
    },
    footer: {
      tagline: 'Economia circolare per il padel. Un progetto ReBounce — Università degli Studi di Bergamo.',
      rights: '© 2026 ReBounce / PadelLoop. Prototipo universitario dimostrativo.'
    }
  },
  en: {
    nav: {
      shop: 'Shop',
      loop: 'The Circular Loop',
      clubs: 'Partner Clubs',
      forClubs: 'For Clubs',
      about: 'About Us'
    },
    hero: {
      sub1: 'Circular economy for padel.',
      sub2: 'Zero landfill waste.',
      sub3: 'Certified official bounce.',
      scroll: 'Scroll to explore',
      tag: 'PADEL LOOP — ZERO-WASTE CIRCULAR SYSTEM'
    },
    marquee: [
      'CERTIFIED OFFICIAL BOUNCE',
      'ZERO LANDFILL WASTE',
      '25–30% MICRONIZED RECYCLED RUBBER',
      '100% rPET TUBES',
      'REBOUNCE CIRCULAR ECONOMY'
    ],
    shop: {
      eyebrow: 'CIRCULAR CATALOG',
      title: 'Choose your ball.',
      subtitle: 'Two technical lines, one closed loop: high-pressure regenerated ECO balls for everyday play and recycled-rubber PRO balls engineered for tournaments.',
      filters: {
        all: 'All Products (7)',
        eco: 'ECO Line',
        pro: 'PRO Line',
        boxes: 'Value Packs & Boxes'
      },
      vat: 'VAT incl.',
      addToCart: 'Add to Cart',
      added: 'Added',
      promoBanner: 'Use code LOOP50 for 50% off 3-Tube Packs, Bundles & 12-Tube Boxes • Free shipping over €39'
    },
    loop: {
      eyebrow: 'HOW THE SYSTEM WORKS',
      title: 'From court to court. Without ever touching a landfill.',
      lead: 'Every year millions of padel balls end up as non-recyclable general waste. ReBounce turns this waste stream into high-grade raw material through a traceable industrial loop.',
      steps: [
        {
          num: '01',
          title: 'Courtside Collection',
          desc: 'Players drop used balls and plastic tubes into smart dual-compartment PadelLoop bins installed directly at partner clubs.'
        },
        {
          num: '02',
          title: 'Sorting & Repressurization (ECO)',
          desc: 'Balls with intact felt are sanitized and restored to official regulation pressure inside certified hyperbaric chambers.'
        },
        {
          num: '03',
          title: 'Micronization & Molding (PRO)',
          desc: 'End-of-life balls have their felt separated, are micronized into rubber powder, and blended at 25–30% into new PRO compounds.'
        },
        {
          num: '04',
          title: 'Back on Court with QR Gamification',
          desc: 'Scanning the QR code on the bin lets players track saved CO₂ and unlock instant discounts on fresh PadelLoop tubes.'
        }
      ]
    },
    clubs: {
      eyebrow: 'CLUB NETWORK & FEEDBACK',
      title: 'Where to find us & early court impressions.',
      slotsTitle: 'Partner Club Network (Activation Slots)',
      slotsNote: 'Designated slots for ReBounce dual-compartment collection bins.',
      statusOpen: 'Slot Available',
      reviewsTitle: 'Test Feedback (Illustrative Examples)',
      reviewsDisclaimer: 'Note: the following reviews are illustrative examples for university project demonstration purposes and do not represent real customer reviews.',
      reviews: [
        {
          role: 'Competitive Player — PRO Line Test',
          quote: '“Fast, consistent bounce even after two hours of intense match play. Indistinguishable from a premium virgin ball.”',
          rating: '5.0 / 5'
        },
        {
          role: 'Certified Coach — ECO Line Test',
          quote: '“For coaching baskets and weekly matches, ECO balls deliver surprising pressure retention at a fraction of the cost.”',
          rating: '4.9 / 5'
        },
        {
          role: 'Club Manager — Collection Pilot',
          quote: '“The dual-compartment bin eliminated bags of dead balls from general waste and immediately engaged members via QR.”',
          rating: '5.0 / 5'
        }
      ]
    },
    b2b: {
      eyebrow: 'B2B AREA — FOR CLUBS',
      title: 'Turn your club into a zero-cost circular hub.',
      desc: 'We provide dual-compartment PadelLoop bins free of charge, handle scheduled pickups, and issue certified ESG Reports highlighting your club’s environmental impact.',
      binCaption: 'PadelLoop dual-compartment bin: separate collection of used balls and rPET tubes right next to the court.',
      bullets: [
        'Bin supply and scheduled collection included in the partner program',
        'Annual ESG Report tracking kg of reclaimed rubber and avoided CO₂',
        'Dedicated B2B pricing for coaches, tournaments, and club pro-shops'
      ],
      form: {
        clubName: 'Club Name',
        city: 'City / Region',
        courts: 'Number of courts',
        email: 'Contact Email',
        submit: 'Request Partner Kit & B2B Price List',
        success: 'Request received. The ReBounce B2B team will reach out within 24 hours.'
      }
    },
    about: {
      eyebrow: 'THE STARTUP BEHIND PADELLOOP',
      title: 'ReBounce: rethinking the lifecycle of sport.',
      p1: 'ReBounce is the startup founded to eliminate the silent waste of padel balls. Every year, tens of millions of balls and plastic tubes end up in landfills or incinerators after just a few hours of play, creating a massive environmental footprint and rising costs for players and clubs.',
      p2: 'Through the PadelLoop brand, we designed a complete circular ecosystem: we install smart dual-compartment bins directly at partner clubs, recover used balls and tubes, and transform them into two high-performance lines — ECO (sorted and repressurized balls) and PRO (new balls manufactured with reclaimed recycled rubber).',
      p3: 'The project was born from the initiative of 6 students at the University of Bergamo, united by a passion for padel and the drive to prove that athletic performance and industrial sustainability can coexist without compromise.',
      valuesTitle: 'Our 4 Core Values',
      values: [
        {
          num: '01',
          title: 'True Circularity',
          desc: 'We do not just offset emissions: we physically close the material loop by recovering rubber and plastic directly from padel courts.'
        },
        {
          num: '02',
          title: 'Uncompromised Performance',
          desc: 'Every ECO and PRO ball meets strict pressure, weight, and bounce standards to deliver professional playing feel.'
        },
        {
          num: '03',
          title: 'Accessible Sustainability',
          desc: 'We make the eco-friendly choice the smartest economic choice for players, coaches, and sports clubs.'
        },
        {
          num: '04',
          title: 'Measurable Transparency',
          desc: 'We track every kg of avoided waste, turning it into actionable insights for players and certified ESG reports for partner clubs.'
        }
      ]
    },
    cart: {
      title: 'Your Cart',
      empty: 'Your cart is empty.',
      emptySub: 'Explore ECO and PRO lines to get started.',
      promoPlaceholder: 'Promo code (e.g. LOOP50)',
      apply: 'Apply',
      promoApplied: 'Code LOOP50 active: 50% off Packs & Boxes',
      promoInvalid: 'Code valid only on 3-Tube Packs, Bundles & 12-Tube Boxes',
      subtotal: 'Subtotal',
      discount: 'LOOP50 Discount',
      shipping: 'Shipping',
      free: 'FREE',
      freeShippingProgress: 'Add €{amount} more for free shipping',
      total: 'Total',
      checkout: 'Proceed to Checkout',
      orderDoneTitle: 'Simulated Order Confirmed!',
      orderDoneDesc: 'Thank you for choosing PadelLoop. This storefront is a demonstrative prototype for the ReBounce project.'
    },
    footer: {
      tagline: 'Circular economy for padel. A ReBounce project — University of Bergamo.',
      rights: '© 2026 ReBounce / PadelLoop. University demonstrative prototype.'
    }
  }
};

function SmartImage({ src, alt, className = '', wrapperClassName = '', fallbackBg = 'bg-[#EFECE6]' }) {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setAttempt(0);
    setLoaded(false);
    setFailed(false);
  }, [src]);

  const handleError = () => {
    if (attempt < 3) {
      const delays = [600, 1400, 2500];
      setTimeout(() => {
        setAttempt((prev) => prev + 1);
      }, delays[attempt]);
    } else {
      setFailed(true);
    }
  };

  const currentSrc = attempt === 0 ? src : `${src}${src.includes('?') ? '&' : '?'}retry=${attempt}`;

  return (
    <div className={`relative ${wrapperClassName}`}>
      {!loaded && !failed && (
        <div className={`absolute inset-0 animate-pulse ${fallbackBg}`} />
      )}
      {!failed ? (
        <img
          src={currentSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : (
        <div className={`w-full h-full flex items-center justify-center text-xs text-neutral-400 p-4 text-center ${fallbackBg}`}>
          {alt}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('it');
  const [filter, setFilter] = useState('all');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [b2bSubmitted, setB2bSubmitted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showStickyNav, setShowStickyNav] = useState(false);

  const heroContainerRef = useRef(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      setShowStickyNav(scrollY > vh * 0.85);

      if (heroContainerRef.current) {
        const rect = heroContainerRef.current.getBoundingClientRect();
        const totalScrollable = heroContainerRef.current.offsetHeight - vh;
        if (totalScrollable > 0) {
          const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
          setScrollProgress(scrolled / totalScrollable);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const addToCart = (product) => {
    setOrderComplete(false);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    const hasMultipack = cart.some((item) => item.isMultipack);
    if (code === 'LOOP50' && hasMultipack) {
      setPromoApplied(true);
      setPromoError(false);
    } else {
      setPromoApplied(false);
      setPromoError(true);
    }
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const multipackSubtotal = cart
    .filter((item) => item.isMultipack)
    .reduce((acc, item) => acc + item.price * item.qty, 0);

  const discount = promoApplied ? multipackSubtotal * 0.5 : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= 39 ? 0 : 4.90;
  const total = afterDiscount + shipping;
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

  const filteredProducts = PRODUCTS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'eco') return p.line === 'ECO';
    if (filter === 'pro') return p.line === 'PRO';
    if (filter === 'boxes') return p.isMultipack;
    return true;
  });

  const line1Translate = -scrollProgress * 260;
  const line2Translate = scrollProgress * 260;
  const heroScale = 1 + scrollProgress * 0.16;
  const heroContentOpacity = Math.max(0, 1 - scrollProgress * 1.45);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#111915] font-sans antialiased selection:bg-[#C6E832] selection:text-[#0F241B]">
      {/* Sticky Minimal Header after Hero */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          showStickyNav
            ? 'translate-y-0 opacity-100 bg-[#0F241B]/95 backdrop-blur-md border-b border-white/10 py-3'
            : '-translate-y-full opacity-0 pointer-events-none py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center focus:outline-none"
            aria-label="PadelLoop Home"
          >
            <img
              src={ASSETS.logoPadelLoop}
              alt="PadelLoop"
              referrerPolicy="no-referrer"
              className="h-12 md:h-14 w-auto object-contain max-w-none"
            />
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/85">
            <button onClick={() => scrollToSection('shop')} className="hover:text-[#C6E832] transition-colors">
              {t.nav.shop}
            </button>
            <button onClick={() => scrollToSection('loop')} className="hover:text-[#C6E832] transition-colors">
              {t.nav.loop}
            </button>
            <button onClick={() => scrollToSection('clubs')} className="hover:text-[#C6E832] transition-colors">
              {t.nav.clubs}
            </button>
            <button onClick={() => scrollToSection('for-clubs')} className="hover:text-[#C6E832] transition-colors">
              {t.nav.forClubs}
            </button>
            <button onClick={() => scrollToSection('about')} className="hover:text-[#C6E832] transition-colors">
              {t.nav.about}
            </button>
          </nav>

          <div className="flex items-center gap-5 text-white">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider">
              <button
                onClick={() => setLang('it')}
                className={lang === 'it' ? 'text-[#C6E832]' : 'text-white/50 hover:text-white'}
              >
                IT
              </button>
              <span className="text-white/30">|</span>
              <button
                onClick={() => setLang('en')}
                className={lang === 'en' ? 'text-[#C6E832]' : 'text-white/50 hover:text-white'}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3.5 py-2 rounded-full text-sm font-semibold transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-[#C6E832]" />
              <span>{totalItems}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ZENITHAL BLUE COURT HERO WITH DYNAMIC SCROLL */}
      <section ref={heroContainerRef} className="relative h-[165vh] bg-[#0B2239]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
          {/* Background Blue Court Photo */}
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `scale(${heroScale})`,
              transition: 'transform 60ms linear'
            }}
          >
            <SmartImage
              src={ASSETS.heroBg}
              alt="PadelLoop Blue Court Overhead"
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover object-center"
              fallbackBg="bg-[#0B2239]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#071829]/45 via-[#071829]/20 to-[#071829]/75" />
          </div>

          {/* Top Bar inside Hero: Logo Left, Vertical Stacked Menu Right */}
          <div
            className="relative z-20 w-full px-6 md:px-12 pt-6 md:pt-8 flex items-start justify-between"
            style={{ opacity: heroContentOpacity }}
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="block focus:outline-none"
            >
              <img
                src={ASSETS.logoPadelLoop}
                alt="PadelLoop"
                referrerPolicy="no-referrer"
                className="h-20 md:h-24 w-auto object-contain max-w-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
              />
            </a>

            <div className="flex flex-col items-end text-right gap-1.5 md:gap-2 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
              <button
                onClick={() => scrollToSection('shop')}
                className="text-sm md:text-base font-semibold tracking-tight hover:text-[#C6E832] transition-colors"
              >
                {t.nav.shop}
              </button>
              <button
                onClick={() => scrollToSection('loop')}
                className="text-sm md:text-base font-semibold tracking-tight hover:text-[#C6E832] transition-colors"
              >
                {t.nav.loop}
              </button>
              <button
                onClick={() => scrollToSection('clubs')}
                className="text-sm md:text-base font-semibold tracking-tight hover:text-[#C6E832] transition-colors"
              >
                {t.nav.clubs}
              </button>
              <button
                onClick={() => scrollToSection('for-clubs')}
                className="text-sm md:text-base font-semibold tracking-tight hover:text-[#C6E832] transition-colors"
              >
                {t.nav.forClubs}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-sm md:text-base font-semibold tracking-tight hover:text-[#C6E832] transition-colors"
              >
                {t.nav.about}
              </button>

              <div className="flex items-center gap-2 pt-1 text-xs md:text-sm font-bold tracking-wider">
                <button
                  onClick={() => setLang('it')}
                  className={lang === 'it' ? 'text-[#C6E832]' : 'text-white/75 hover:text-white'}
                >
                  IT
                </button>
                <span className="text-white/40">|</span>
                <button
                  onClick={() => setLang('en')}
                  className={lang === 'en' ? 'text-[#C6E832]' : 'text-white/75 hover:text-white'}
                >
                  EN
                </button>
              </div>

              <button
                onClick={() => setCartOpen(true)}
                className="mt-1 inline-flex items-center gap-2 bg-black/35 hover:bg-black/55 backdrop-blur-sm border border-white/25 px-3 py-1.5 rounded-full text-xs md:text-sm font-bold transition-all"
              >
                <ShoppingBag className="w-4 h-4 text-[#C6E832]" />
                <span>{totalItems}</span>
              </button>
            </div>
          </div>

          {/* Center Monumental Typography with Opposite Horizontal Scroll */}
          <div
            className="relative z-10 w-full px-4 md:px-10 select-none pointer-events-none my-auto"
            style={{ opacity: heroContentOpacity }}
          >
            <h1 className="font-black uppercase text-[#F7F5F0] tracking-[-0.03em] leading-[0.88] text-center drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
              <span
                className="block text-[10.5vw] md:text-[8.2vw] whitespace-nowrap will-change-transform"
                style={{ transform: `translate3d(${line1Translate}px, 0, 0)` }}
              >
                PROTECTING OUR PLANET,
              </span>
              <span
                className="block text-[9.6vw] md:text-[7.6vw] whitespace-nowrap will-change-transform"
                style={{ transform: `translate3d(${line2Translate}px, 0, 0)` }}
              >
                WITHOUT COMPROMISING THE GAME.
              </span>
            </h1>
          </div>

          {/* Bottom Micro-copy Bar */}
          <div
            className="relative z-20 w-full px-6 md:px-12 pb-7 md:pb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white"
            style={{ opacity: heroContentOpacity }}
          >
            <div className="space-y-0.5 text-sm md:text-base font-medium leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
              <p className="text-white/95">{t.hero.sub1}</p>
              <p className="text-white/95">{t.hero.sub2}</p>
              <p className="text-[#C6E832] font-bold">{t.hero.sub3}</p>
              <button
                onClick={() => scrollToSection('shop')}
                className="pt-3 inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-widest text-white/80 hover:text-[#C6E832] transition-colors"
              >
                <ArrowDown className="w-4 h-4 animate-bounce text-[#C6E832]" />
                <span>{t.hero.scroll}</span>
              </button>
            </div>

            <div className="text-[11px] md:text-xs font-bold tracking-[0.2em] uppercase text-white/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
              {t.hero.tag}
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL MARQUEE STRIP */}
      <div className="bg-[#0F241B] text-[#C6E832] py-3.5 overflow-hidden border-y border-white/10">
        <div className="flex whitespace-nowrap gap-10 animate-[marquee_28s_linear_infinite]">
          {[...t.marquee, ...t.marquee, ...t.marquee].map((item, i) => (
            <span key={i} className="text-xs md:text-sm font-extrabold tracking-[0.22em] uppercase inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            </span>
          ))}
        </div>
      </div>

      {/* E-COMMERCE SHOP SECTION */}
      <section id="shop" className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#111915]/15">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.22em] uppercase text-[#1A5632] mb-3">
              {t.shop.eyebrow}
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-[#111915] leading-[0.98]">
              {t.shop.title}
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#111915]/70 leading-relaxed">
              {t.shop.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: t.shop.filters.all },
              { id: 'eco', label: t.shop.filters.eco },
              { id: 'pro', label: t.shop.filters.pro },
              { id: 'boxes', label: t.shop.filters.boxes }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2.5 rounded-full text-xs md:text-sm font-bold transition-all ${
                  filter === tab.id
                    ? 'bg-[#0F241B] text-[#C6E832]'
                    : 'bg-[#EBE7DF] text-[#111915]/75 hover:bg-[#DFD9CE]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Promo Strip */}
        <div className="my-8 py-3.5 px-5 bg-[#EBE7DF] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs md:text-sm font-semibold text-[#111915]">
            <Tag className="w-4 h-4 text-[#1A5632] shrink-0" />
            <span>{t.shop.promoBanner}</span>
          </div>
          <span className="text-xs font-black tracking-widest uppercase bg-[#C6E832] text-[#0F241B] px-3 py-1 rounded-full">
            CODE: LOOP50
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 mt-10">
          {filteredProducts.map((product) => (
            <article key={product.id} className="group flex flex-col">
              {/* Top Meta */}
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                    product.line === 'PRO'
                      ? 'bg-[#111915] text-white'
                      : product.line === 'ECO'
                      ? 'bg-[#1A5632] text-white'
                      : 'bg-[#C6E832] text-[#0F241B]'
                  }`}
                >
                  {product.badge[lang]}
                </span>
                <span className="text-xs font-semibold text-[#111915]/50">
                  {product.balls} {lang === 'it' ? 'palline' : 'balls'}
                </span>
              </div>

              {/* Clean Product Image */}
              <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden bg-white mb-5">
                <SmartImage
                  src={product.image}
                  alt={product.name[lang]}
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                  fallbackBg="bg-white"
                />
              </div>

              {/* Price & Title */}
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-2xl md:text-3xl font-black tracking-tight text-[#111915]">
                  €{product.price.toFixed(2).replace('.', ',')}
                </span>
                <span className="text-xs text-[#111915]/45">{t.shop.vat}</span>
              </div>

              <h3 className="text-base md:text-lg font-bold text-[#111915] mt-1 pb-3 border-b border-[#111915]/10">
                {product.name[lang]}
              </h3>

              {/* Specs */}
              <ul className="mt-3.5 space-y-1.5 text-xs md:text-sm text-[#111915]/75 flex-1">
                {product.specs[lang].map((spec, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#1A5632] shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              {/* Add Button */}
              <button
                onClick={() => addToCart(product)}
                className={`mt-6 w-full py-3.5 px-6 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  addedId === product.id
                    ? 'bg-[#C6E832] text-[#0F241B]'
                    : 'bg-[#0F241B] text-white hover:bg-[#1A5632]'
                }`}
              >
                {addedId === product.id ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{t.shop.added}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#C6E832]" />
                    <span>{t.shop.addToCart}</span>
                  </>
                )}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* THE CIRCULAR LOOP (Editorial Numbered Rows, No Box Cards) */}
      <section id="loop" className="py-24 md:py-32 bg-[#0F241B] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
            <div className="lg:col-span-5">
              <p className="text-xs font-extrabold tracking-[0.22em] uppercase text-[#C6E832] mb-3">
                {t.loop.eyebrow}
              </p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.02]">
                {t.loop.title}
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-lg md:text-xl text-white/75 leading-relaxed">
                {t.loop.lead}
              </p>
            </div>
          </div>

          <div className="divide-y divide-white/15">
            {t.loop.steps.map((step) => (
              <div
                key={step.num}
                className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-2 text-3xl md:text-5xl font-black text-[#C6E832] tracking-tighter">
                  {step.num}
                </div>
                <div className="md:col-span-4 text-xl md:text-2xl font-bold text-white">
                  {step.title}
                </div>
                <div className="md:col-span-6 text-base text-white/70 leading-relaxed">
                  {step.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNER CLUB SLOTS & ILLUSTRATIVE REVIEWS */}
      <section id="clubs" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-extrabold tracking-[0.22em] uppercase text-[#1A5632] mb-3">
            {t.clubs.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-[#111915] leading-[1.02]">
            {t.clubs.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Neutral Partner Club Slots */}
          <div className="lg:col-span-6">
            <h3 className="text-xl font-bold text-[#111915] mb-2">{t.clubs.slotsTitle}</h3>
            <p className="text-sm text-[#111915]/60 mb-6">{t.clubs.slotsNote}</p>

            <div className="divide-y divide-[#111915]/12 border-y border-[#111915]/12">
              {PARTNER_CLUB_SLOTS.map((slot) => (
                <div key={slot.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#1A5632]" />
                    <div>
                      <span className="font-bold text-[#111915]">{slot.id}</span>
                      <span className="text-xs text-[#111915]/50 ml-3">{slot.zone}</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#EBE7DF] text-[#111915]/70">
                    {t.clubs.statusOpen}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Illustrative Reviews with Explicit Disclaimer */}
          <div className="lg:col-span-6">
            <h3 className="text-xl font-bold text-[#111915] mb-2">{t.clubs.reviewsTitle}</h3>
            <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#EBE7DF] text-xs text-[#111915]/75 mb-6">
              <Info className="w-4 h-4 text-[#1A5632] shrink-0 mt-0.5" />
              <span>{t.clubs.reviewsDisclaimer}</span>
            </div>

            <div className="space-y-8 divide-y divide-[#111915]/10">
              {t.clubs.reviews.map((rev, i) => (
                <div key={i} className={i > 0 ? 'pt-7' : ''}>
                  <p className="text-base md:text-lg font-medium text-[#111915] italic leading-relaxed">
                    {rev.quote}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#1A5632]">
                    <span>{rev.role}</span>
                    <span>{rev.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOR CLUBS (B2B + REAL BIN PHOTO) */}
      <section id="for-clubs" className="py-24 md:py-32 bg-[#EBE7DF]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden bg-white shadow-xl">
              <SmartImage
                src={ASSETS.binPhoto}
                alt="Bidone PadelLoop a Doppio Scomparto"
                wrapperClassName="aspect-[4/5] w-full"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-[#111915]/60 leading-relaxed">
              {t.b2b.binCaption}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold tracking-[0.22em] uppercase text-[#1A5632] mb-3">
              {t.b2b.eyebrow}
            </p>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-[#111915] leading-[1.04]">
              {t.b2b.title}
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#111915]/75 leading-relaxed">
              {t.b2b.desc}
            </p>

            <ul className="mt-6 space-y-2.5 text-sm md:text-base font-medium text-[#111915]">
              {t.b2b.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#1A5632] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {b2bSubmitted ? (
              <div className="mt-8 p-6 rounded-3xl bg-[#0F241B] text-white flex items-center gap-4">
                <CheckCircle2 className="w-7 h-7 text-[#C6E832] shrink-0" />
                <p className="text-sm md:text-base font-medium">{t.b2b.form.success}</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setB2bSubmitted(true);
                }}
                className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <input
                  type="text"
                  required
                  placeholder={t.b2b.form.clubName}
                  className="px-4 py-3.5 rounded-2xl bg-white border border-[#111915]/10 text-sm focus:outline-none focus:border-[#0F241B]"
                />
                <input
                  type="text"
                  required
                  placeholder={t.b2b.form.city}
                  className="px-4 py-3.5 rounded-2xl bg-white border border-[#111915]/10 text-sm focus:outline-none focus:border-[#0F241B]"
                />
                <input
                  type="number"
                  min="1"
                  required
                  placeholder={t.b2b.form.courts}
                  className="px-4 py-3.5 rounded-2xl bg-white border border-[#111915]/10 text-sm focus:outline-none focus:border-[#0F241B]"
                />
                <input
                  type="email"
                  required
                  placeholder={t.b2b.form.email}
                  className="px-4 py-3.5 rounded-2xl bg-white border border-[#111915]/10 text-sm focus:outline-none focus:border-[#0F241B]"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 py-4 px-6 rounded-full bg-[#0F241B] hover:bg-[#1A5632] text-[#C6E832] font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2"
                >
                  <span>{t.b2b.form.submit}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* CHI SIAMO — REBOUNCE STORY & 4 EDITORIAL VALUES */}
      <section id="about" className="py-24 md:py-32 bg-[#0F241B] text-[#F7F5F0]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-white/15">
            <div>
              <p className="text-xs font-extrabold tracking-[0.22em] uppercase text-[#C6E832] mb-3">
                {t.about.eyebrow}
              </p>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight max-w-3xl leading-[1.04]">
                {t.about.title}
              </h2>
            </div>

            <div className="shrink-0">
              <img
                src={ASSETS.logoReBounce}
                alt="ReBounce"
                referrerPolicy="no-referrer"
                className="h-16 md:h-20 w-auto object-contain max-w-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-14 border-b border-white/15 text-base md:text-lg text-white/80 leading-relaxed">
            <div className="lg:col-span-6 space-y-5">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <p className="text-white font-medium text-lg md:text-xl leading-relaxed border-l-2 border-[#C6E832] pl-6">
                {t.about.p3}
              </p>
              <div className="pl-6 text-xs font-bold uppercase tracking-[0.2em] text-[#C6E832]">
                UNIVERSITÀ DEGLI STUDI DI BERGAMO — STARTUP PROJECT
              </div>
            </div>
          </div>

          {/* 4 Core Values as Clean Editorial Rows */}
          <div className="pt-14">
            <h3 className="text-xs font-extrabold tracking-[0.22em] uppercase text-[#C6E832] mb-6">
              {t.about.valuesTitle}
            </h3>
            <div className="divide-y divide-white/15">
              {t.about.values.map((val) => (
                <div
                  key={val.num}
                  className="py-6 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-2 text-2xl md:text-3xl font-black text-[#C6E832]">
                    {val.num}
                  </div>
                  <div className="md:col-span-4 text-lg md:text-xl font-bold text-white">
                    {val.title}
                  </div>
                  <div className="md:col-span-6 text-sm md:text-base text-white/70 leading-relaxed">
                    {val.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="bg-[#091711] text-white/70 py-14 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3">
            <img
              src={ASSETS.logoPadelLoop}
              alt="PadelLoop"
              referrerPolicy="no-referrer"
              className="h-14 md:h-16 w-auto object-contain max-w-none"
            />
            <p className="text-sm text-white/60 max-w-md">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-wider text-white/80">
            <button onClick={() => scrollToSection('shop')} className="hover:text-[#C6E832]">
              {t.nav.shop}
            </button>
            <button onClick={() => scrollToSection('loop')} className="hover:text-[#C6E832]">
              {t.nav.loop}
            </button>
            <button onClick={() => scrollToSection('clubs')} className="hover:text-[#C6E832]">
              {t.nav.clubs}
            </button>
            <button onClick={() => scrollToSection('for-clubs')} className="hover:text-[#C6E832]">
              {t.nav.forClubs}
            </button>
            <button onClick={() => scrollToSection('about')} className="hover:text-[#C6E832]">
              {t.nav.about}
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-white/40">
          <span>{t.footer.rights}</span>
          <span>info@padelloop.it • Bergamo, Italy</span>
        </div>
      </footer>

      {/* SLIDE-OVER CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#F7F5F0] h-full flex flex-col justify-between p-6 md:p-8 overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#111915]/15">
                <h3 className="text-xl font-black text-[#111915] flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#1A5632]" />
                  <span>{t.cart.title} ({totalItems})</span>
                </h3>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-full hover:bg-black/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {orderComplete ? (
                <div className="py-16 text-center space-y-4">
                  <CheckCircle2 className="w-14 h-14 text-[#1A5632] mx-auto" />
                  <h4 className="text-2xl font-black text-[#111915]">{t.cart.orderDoneTitle}</h4>
                  <p className="text-sm text-[#111915]/70">{t.cart.orderDoneDesc}</p>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-20 text-center space-y-2">
                  <p className="text-lg font-bold text-[#111915]">{t.cart.empty}</p>
                  <p className="text-sm text-[#111915]/60">{t.cart.emptySub}</p>
                </div>
              ) : (
                <div className="divide-y divide-[#111915]/10 my-4">
                  {cart.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4 items-center">
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        referrerPolicy="no-referrer"
                        className="w-16 h-20 object-contain bg-white rounded-xl p-1 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-[#111915] truncate">
                          {item.name[lang]}
                        </p>
                        <p className="text-sm font-black text-[#1A5632] mt-0.5">
                          €{(item.price * item.qty).toFixed(2).replace('.', ',')}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="w-7 h-7 rounded-full bg-white border border-[#111915]/15 flex items-center justify-center"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-bold">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="w-7 h-7 rounded-full bg-white border border-[#111915]/15 flex items-center justify-center"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && !orderComplete && (
              <div className="pt-5 border-t border-[#111915]/15 space-y-4">
                {/* Free Shipping Bar */}
                {afterDiscount < 39 && (
                  <p className="text-xs font-semibold text-[#1A5632] bg-[#EBE7DF] px-3.5 py-2 rounded-xl">
                    {t.cart.freeShippingProgress.replace(
                      '{amount}',
                      (39 - afterDiscount).toFixed(2).replace('.', ',')
                    )}
                  </p>
                )}

                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={t.cart.promoPlaceholder}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#111915]/15 text-xs font-bold uppercase focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#111915] text-white text-xs font-bold"
                  >
                    {t.cart.apply}
                  </button>
                </form>

                {promoApplied && (
                  <p className="text-xs font-bold text-[#1A5632]">{t.cart.promoApplied}</p>
                )}
                {promoError && (
                  <p className="text-xs font-semibold text-red-600">{t.cart.promoInvalid}</p>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#111915]/70">
                    <span>{t.cart.subtotal}</span>
                    <span>€{subtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#1A5632] font-bold">
                      <span>{t.cart.discount}</span>
                      <span>-€{discount.toFixed(2).replace('.', ',')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#111915]/70">
                    <span>{t.cart.shipping}</span>
                    <span>
                      {shipping === 0
                        ? t.cart.free
                        : `€${shipping.toFixed(2).replace('.', ',')}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-black text-[#111915] pt-2 border-t border-[#111915]/10">
                    <span>{t.cart.total}</span>
                    <span>€{total.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setOrderComplete(true);
                    setCart([]);
                    setPromoApplied(false);
                    setPromoInput('');
                  }}
                  className="w-full py-4 rounded-full bg-[#0F241B] hover:bg-[#1A5632] text-[#C6E832] font-bold text-sm transition-colors"
                >
                  {t.cart.checkout}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
