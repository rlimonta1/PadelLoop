import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShoppingBag,
  QrCode,
  ArrowRight,
  ArrowDown,
  Check,
  X,
  Plus,
  Minus,
  Trash2,
  MapPin,
  ChevronDown,
  Building2,
  Menu
} from 'lucide-react';

/**
 * ============================================================================
 * 1. IMMAGINI REALI (COLLEGAMENTI DIRETTI AD ALTA RISOLUZIONE)
 * ============================================================================
 */
const ASSETS = {
  heroBg: 'https://i.postimg.cc/85mrPNQ7/Hero-Padel-Loop.jpg',
  logoPadelLoop: 'https://i.postimg.cc/sgWdh262/Logo-Padel-Loop-bianco.png',
  logoReBounce: 'https://i.postimg.cc/3xG5vwLV/Logo-Re-Bounce-bianco.png',
  binPhoto: 'https://i.postimg.cc/jj6pMFYh/Cestino-Padel-Loop.jpg',
  products: {
    'eco-single': 'https://i.postimg.cc/4NmTXPpX/Padel-Loop-Eco.jpg',
    'pro-single': 'https://i.postimg.cc/fTJhMCYw/Padel-Loop-Pro.jpg',
    'eco-pack3': 'https://i.postimg.cc/Kc92Xw3Z/3Tube-Eco.jpg',
    'pro-pack3': 'https://i.postimg.cc/wT7d92LZ/3Tube-Pro.jpg',
    'discovery-4': 'https://i.postimg.cc/zXV1q7Tm/Mix-Bundle.jpg',
    'eco-box12': 'https://i.postimg.cc/tRrj0wZ2/Padel-Loop-Eco-BOX12.jpg',
    'pro-box12': 'https://i.postimg.cc/qMzdpw2d/Padel-Loop-Pro-BOX12.jpg'
  }
};

/**
 * ============================================================================
 * 2. CATALOGO PRODOTTI PADEL LOOP (7 Referenze Complete)
 * ============================================================================
 */
const PRODUCTS = [
  {
    id: 'eco-single',
    line: 'eco',
    type: 'single',
    isPack: false,
    tubesCount: 1,
    price: 4.9,
    badge: { it: '76% Meno CO₂', en: '76% Less CO₂' },
    name: {
      it: 'PadelLoop ECO — Tubo Singolo (3 palline)',
      en: 'PadelLoop ECO — Single Tube (3 balls)'
    },
    specs: {
      it: [
        'Palline ripressurizzate certificate',
        'Feltro rigenerato ad alta resistenza',
        'Ideale per provare la linea circolare'
      ],
      en: [
        'Certified repressurized padel balls',
        'High-durability regenerated felt',
        'Ideal to test the circular line'
      ]
    }
  },
  {
    id: 'pro-single',
    line: 'pro',
    type: 'single',
    isPack: false,
    tubesCount: 1,
    price: 6.9,
    badge: { it: 'Livello Torneo', en: 'Tournament Grade' },
    name: {
      it: 'PadelLoop PRO — Tubo Singolo (3 palline)',
      en: 'PadelLoop PRO — Single Tube (3 balls)'
    },
    specs: {
      it: [
        '25–30% gomma riciclata micronizzata',
        'Feltro ad alta densità e Pressure Lock',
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
    line: 'eco',
    type: 'pack',
    isPack: true,
    tubesCount: 3,
    price: 14.5,
    badge: { it: 'Scelta Club & Allenamento', en: 'Club & Training Choice' },
    name: {
      it: 'PadelLoop ECO — Pack 3 Tubi (9 palline)',
      en: 'PadelLoop ECO — 3-Tube Pack (9 balls)'
    },
    specs: {
      it: [
        'Ideale per allenamenti e partite settimanali',
        'Rimbalzo certificato e pressione costante',
        'Risparmio fino al 30% vs brand tradizionali'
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
    line: 'pro',
    type: 'pack',
    isPack: true,
    tubesCount: 3,
    price: 19.9,
    badge: { it: 'Alta Velocità & Controllo', en: 'Max Speed & Control' },
    name: {
      it: 'PadelLoop PRO — Pack 3 Tubi (9 palline)',
      en: 'PadelLoop PRO — 3-Tube Pack (9 balls)'
    },
    specs: {
      it: [
        'Massima reattività per match competitivi',
        'Tenuta di pressione prolungata su 3+ match',
        'Tubi in rPET rigenerato e riciclabile'
      ],
      en: [
        'Maximum responsiveness for competitive matches',
        'Extended pressure retention across 3+ matches',
        'Regenerated & recyclable rPET tubes'
      ]
    }
  },
  {
    id: 'discovery-4',
    line: 'mixed',
    type: 'bundle',
    isPack: true,
    tubesCount: 4,
    price: 21.9,
    badge: { it: 'Prova Entrambe le Linee', en: 'Try Both Lines' },
    name: {
      it: 'Discovery Bundle — 4 Tubi (2 PRO + 2 ECO)',
      en: 'Discovery Bundle — 4 Tubes (2 PRO + 2 ECO)'
    },
    specs: {
      it: [
        '6 palline PadelLoop PRO per le sfide decisive',
        '6 palline PadelLoop ECO per il riscaldamento',
        'Packaging spedizione 100% plastic-free'
      ],
      en: [
        '6 PadelLoop PRO balls for competitive matches',
        '6 PadelLoop ECO balls for warm-ups & drills',
        '100% plastic-free shipping box'
      ]
    }
  },
  {
    id: 'eco-box12',
    line: 'eco',
    type: 'bundle',
    isPack: true,
    tubesCount: 12,
    price: 54.0,
    badge: { it: 'Spedizione Gratuita', en: 'Free Shipping' },
    name: {
      it: 'PadelLoop ECO — Box 12 Tubi (36 palline)',
      en: 'PadelLoop ECO — 12-Tube Box (36 balls)'
    },
    specs: {
      it: [
        'Scorta trimestrale per giocatori assidui',
        'Oltre 2,1 kg di rifiuti evitati in discarica',
        'Spedizione gratuita inclusa nel prezzo'
      ],
      en: [
        'Quarterly supply for frequent players',
        'Over 2.1 kg of landfill waste diverted',
        'Free express shipping included'
      ]
    }
  },
  {
    id: 'pro-box12',
    line: 'pro',
    type: 'bundle',
    isPack: true,
    tubesCount: 12,
    price: 74.0,
    badge: { it: 'Spedizione Gratuita', en: 'Free Shipping' },
    name: {
      it: 'PadelLoop PRO — Box 12 Tubi (36 palline)',
      en: 'PadelLoop PRO — 12-Tube Box (36 balls)'
    },
    specs: {
      it: [
        'Scorta torneo per team e circoli',
        'Prestazioni costanti dal primo all’ultimo tubo',
        'Spedizione gratuita inclusa nel prezzo'
      ],
      en: [
        'Tournament supply for teams & clubs',
        'Consistent performance from first to last tube',
        'Free express shipping included'
      ]
    }
  }
];

/**
 * ============================================================================
 * 3. SLOT SEGNAPOSTO CIRCOLI (Nessun nome di club reale)
 * ============================================================================
 */
const PARTNER_CLUB_SLOTS = [
  { name: 'Club 1', city: 'Bergamo', province: 'Bergamo', courts: 6 },
  { name: 'Club 2', city: 'Bergamo', province: 'Bergamo', courts: 4 },
  { name: 'Club 3', city: 'Milano', province: 'Milano', courts: 8 },
  { name: 'Club 4', city: 'Milano', province: 'Milano', courts: 5 },
  { name: 'Club 5', city: 'Brescia', province: 'Brescia', courts: 6 },
  { name: 'Club 6', city: 'Monza', province: 'Monza-Brianza', courts: 4 }
];

/**
 * ============================================================================
 * 4. TESTI & TRADUZIONI CENTRALIZZATE (IT | EN)
 * ============================================================================
 */
const TRANSLATIONS = {
  it: {
    nav: {
      shop: 'Shop',
      loop: 'Il Ciclo Circolare',
      clubs: 'Circoli Partner',
      b2b: 'Per i Club',
      about: 'Chi Siamo',
      qrBtn: 'Hai trovato un QR?',
      cart: 'Carrello'
    },
    hero: {
      line1: 'PROTECTING OUR PLANET,',
      line2: 'WITHOUT COMPROMISING THE GAME.',
      microLines: [
        'Economia circolare per il padel.',
        'Zero rifiuti in discarica.',
        'Rimbalzo ufficiale certificato.'
      ],
      scrollHint: 'Scroll to explore',
      cornerTag: 'PADEL LOOP — ZERO-WASTE CIRCULAR SYSTEM'
    },
    marquee: [
      'ZERO WASTE IN LANDFILL',
      '76% LESS CO₂ IMPACT',
      'CERTIFIED OFFICIAL BOUNCE',
      '100% RECYCLED rPET TUBES',
      'BERGAMO CIRCULAR INNOVATION'
    ],
    metrics: [
      { value: '76%', label: 'Riduzione emissioni CO₂ rispetto a palline vergini' },
      { value: '100%', label: 'Materiali recuperati e valorizzati nel loop' },
      { value: '30%', label: 'Risparmio medio rispetto ai marchi tradizionali' }
    ],
    shop: {
      eyebrow: 'COLLEZIONE CIRCOLARE',
      title: 'Scegli la tua pallina da padel.',
      subtitle:
        'Dalle partite amatoriali ai tornei agonistici: prestazioni certificate e zero sprechi.',
      filters: {
        all: 'Tutti i Prodotti',
        eco: 'Linea ECO',
        pro: 'Linea PRO',
        bundles: 'Multi-Pack & Box'
      },
      vatIncluded: 'IVA incl.',
      addToCart: 'Aggiungi al carrello',
      added: 'Aggiunto!',
      qrNoteTitle: 'Hai scansionato il QR sul bidone PadelLoop al circolo?',
      qrNoteDesc:
        'Sblocca il codice LOOP50 per ottenere il 50% di sconto sul tuo primo Multi-Pack o Box.',
      reviewsEyebrow: 'ESEMPI ILLUSTRATIVI',
      reviewsTitle: 'Feedback dal campo (Esempi)',
      reviewsDisclaimer:
        'Nota: le testimonianze seguenti sono esempi dimostrativi in attesa dei primi feedback certificati dei giocatori.',
      reviews: [
        {
          quote:
            '“Rimbalzo identico alle palline nuove di fascia alta, ma con la soddisfazione di non buttare via nulla a fine partita.”',
          author: 'Giocatore Esempio 1',
          role: 'Test Dimostrativo — Livello Intermedio'
        },
        {
          quote:
            '“Con il Discovery Bundle abbiamo provato sia ECO che PRO: le PRO tengono una pressione incredibile anche dopo tre set tirati.”',
          author: 'Giocatore Esempio 2',
          role: 'Test Dimostrativo — Giocatore Agonista'
        },
        {
          quote:
            '“Comodissimo lasciare i tubi vuoti nel bidone a bordo campo e ordinare il Box da 12 direttamente online.”',
          author: 'Maestro Esempio 3',
          role: 'Test Dimostrativo — Istruttore Padel'
        }
      ]
    },
    loop: {
      eyebrow: 'COME FUNZIONA',
      title: 'Dal campo al campo. Senza fine.',
      subtitle:
        'Abbiamo riprogettato l’intero ciclo di vita della pallina da padel trasformando un rifiuto indifferenziato in una risorsa industriale certificata.',
      highlights: [
        { value: '0%', label: 'Scarto destinato in discarica' },
        { value: '2,8 bar', label: 'Pressione calibrata in laboratorio' },
        { value: '100% rPET', label: 'Tubi rigenerati a circuito chiuso' }
      ],
      steps: [
        {
          num: '01',
          title: 'Raccolta differenziata a bordo campo',
          desc: 'I giocatori depositano palline esauste e tubi vuoti nei nostri raccoglitori a doppio scomparto installati direttamente nei circoli partner.'
        },
        {
          num: '02',
          title: 'Selezione ottica e controllo strutturale',
          desc: 'Ogni pallina viene testata su integrità del nucleo in gomma, tenuta interna e usura del feltro tramite protocolli di controllo qualità.'
        },
        {
          num: '03',
          title: 'Rigenerazione ECO & Produzione PRO',
          desc: 'Le palline integre vengono ripressurizzate e rifinite (PadelLoop ECO); le altre diventano gomma micronizzata per produrre nuove palline ad alte prestazioni (PadelLoop PRO).'
        },
        {
          num: '04',
          title: 'Materie prime secondarie europee',
          desc: 'I materiali non più idonei al gioco vengono trasformati in granulato di gomma e scaglie rPET certificate per l’industria manifatturiera europea.'
        }
      ]
    },
    b2b: {
      eyebrow: 'PER I CIRCOLI SPORTIVI',
      title: 'Trasforma il tuo circolo in un hub circolare.',
      subtitle:
        'Installiamo i punti di raccolta a doppio scomparto direttamente a bordo campo, gestiamo i ritiri periodici e certifichiamo l’impatto ambientale del tuo centro.',
      planBadge: 'PROGRAMMA PARTNER ALL-INCLUSIVE',
      planPrice: '€49',
      planPeriod: '/ mese per circolo',
      features: [
        'Bidoni PadelLoop a doppio scomparto personalizzati',
        'Ritiro periodico programmato di palline e tubi in PET',
        'Report trimestrale certificato di CO₂ e rifiuti evitati',
        'Fornitura prioritaria PadelLoop ECO & PRO a tariffa club'
      ],
      simulateQrBtn: 'Simula scansione QR bidone',
      formTitle: 'Diventa un Circolo Partner',
      formClub: 'Nome del Circolo',
      formCity: 'Città e Provincia',
      formCourts: 'Numero di campi',
      formContact: 'Email o Telefono referente',
      formSubmit: 'Richiedi attivazione',
      formSuccessTitle: 'Richiesta inviata con successo!',
      formSuccessDesc:
        'Il nostro team di Bergamo ti contatterà entro 24 ore lavorative per pianificare l’installazione.',
      finderTitle: 'Rete Circoli Partner (Slot Attivazione)',
      finderSubtitle:
        'Spazi riservati ai circoli aderenti al network PadelLoop sul territorio lombardo.',
      filterAllProvinces: 'Tutte le province',
      slotBadge: 'SLOT DISPONIBILE'
    },
    about: {
      eyebrow: 'CHI SIAMO',
      title: 'L’infrastruttura circolare dietro PadelLoop.',
      p1: 'ReBounce è la startup nata per rivoluzionare la gestione dei materiali nel mondo del padel. PadelLoop è il nostro sistema circolare a impatto zero pensato per i circoli e i giocatori. Tutto parte dai nostri punti di raccolta a doppio scomparto installati direttamente a bordo campo: recuperiamo palline esauste e tubi in PET alla fonte, rigeneriamo le palline ancora strutturalmente integre (PadelLoop Eco), produciamo nuove palline ad alte prestazioni con gomma riciclata (PadelLoop Pro) e trasformiamo i materiali non più rigenerabili in materie prime secondarie certificate (gomma granulare e rPET) destinate all’industria europea.',
      missionLabel: 'LA NOSTRA MISSIONE',
      missionQuote: '“Proteggere il pianeta su cui giochiamo, senza compromettere il gioco.”',
      p2: 'Il padel è lo sport in più rapida crescita al mondo, eppure ogni anno milioni di palline non riciclabili finiscono in discarica. ReBounce trasforma questo peso ambientale in un ecosistema circolare: eliminiamo i rifiuti usa-e-getta nel padel trasformando palline pressurizzate e tubi in PET scartati in palline circolari ad alte prestazioni e materie prime certificate. ReBounce dà alle palline una seconda vita, riducendo l’impatto carbonico e permettendo a circoli e giocatori di farsi promotori di uno sport più pulito e accessibile.',
      originTitle: 'Nati a Bergamo',
      p3: 'Il progetto nasce a Bergamo dall’iniziativa di 6 studenti dell’Università degli Studi di Bergamo, uniti dalla passione per il padel e dalla volontà di risolvere un problema ambientale concreto sotto gli occhi di ogni giocatore. Mettendo a sistema competenze diverse lavoriamo ogni giorno per dimostrare che lo sport più dinamico del momento può diventare anche un modello virtuoso di economia circolare.',
      valuesTitle: 'I NOSTRI QUATTRO VALORI FONDAMENTALI',
      values: [
        {
          num: '01',
          title: 'Circolarità reale',
          desc: 'Valorizziamo il 100% dei materiali raccolti senza sprecare nulla.'
        },
        {
          num: '02',
          title: 'Performance senza compromessi',
          desc: 'Garantiamo rimbalzo e durata di livello agonistico in ogni partita e allenamento.'
        },
        {
          num: '03',
          title: 'Sostenibilità accessibile',
          desc: 'Abbattiamo il sovrapprezzo ecologico offrendo soluzioni circolari fino al 30% più convenienti.'
        },
        {
          num: '04',
          title: 'Trasparenza misurabile',
          desc: 'Certifichiamo l’impatto ambientale con dati reali sui rifiuti evitati e sulla CO₂ risparmiata.'
        }
      ]
    },
    faq: {
      eyebrow: 'DOMANDE FREQUENTI',
      title: 'Tutto quello che c’è da sapere.',
      items: [
        {
          q: 'Che differenza c’è tra PadelLoop ECO e PadelLoop PRO?',
          a: 'PadelLoop ECO sono palline selezionate e ripressurizzate con feltro rigenerato, ideali per allenamenti e partite settimanali con una riduzione del 76% di CO₂. PadelLoop PRO sono palline nuove prodotte con il 25–30% di gomma riciclata micronizzata e feltro ad alta densità per tornei e match ad alta velocità.'
        },
        {
          q: 'Il rimbalzo è davvero paragonabile alle palline tradizionali?',
          a: 'Sì. Ogni lotto viene testato in laboratorio secondo gli standard ufficiali di rimbalzo, peso e pressione interna prima del confezionamento in tubi rPET.'
        },
        {
          q: 'Come funziona lo sconto del 50% con il codice QR del bidone?',
          a: 'Quando depositi le tue palline usate in un raccoglitore PadelLoop al circolo, puoi scansionare il QR code sul bidone per ottenere il codice promozionale LOOP50, valido per il 50% di sconto su un Multi-Pack o Box.'
        },
        {
          q: 'A quanto ammontano le spese di spedizione?',
          a: 'La spedizione costa €5,90 ed è completamente gratuita per tutti gli ordini a partire da €39,00 (inclusi tutti i Box da 12 tubi).'
        }
      ]
    },
    footer: {
      tagline:
        'Sistema circolare a impatto zero per il padel. Progettato a Bergamo per giocatori e circoli.',
      linksTitle: 'Navigazione',
      legalTitle: 'Informazioni',
      privacy: 'Privacy Policy',
      terms: 'Termini e Condizioni',
      shipping: 'Spedizioni & Resi',
      newsletterTitle: 'Resta nel Loop',
      newsletterDesc: 'Aggiornamenti sui nuovi circoli aderenti e lanci di prodotto.',
      newsletterPlaceholder: 'La tua email',
      newsletterBtn: 'Iscriviti',
      newsletterThanks: 'Iscrizione confermata!',
      rights: '© 2026 PadelLoop — Un progetto circolare ReBounce. Tutti i diritti riservati.'
    },
    qrModal: {
      badge: 'PREMIO RICICLO AL CIRCOLO',
      title: 'Sblocca il tuo 50% di sconto.',
      desc: 'Inserisci la tua email per attivare il codice LOOP50 da usare subito nel carrello su qualsiasi Multi-Pack o Box.',
      placeholder: 'nome@email.it',
      cta: 'Sblocca Codice LOOP50',
      unlockedTitle: 'Codice sbloccato!',
      unlockedDesc: 'Applica questo codice nel carrello per ricevere il 50% di sconto su un Pack o Box:',
      copyBtn: 'Copia',
      copiedBtn: 'Copiato!'
    },
    cart: {
      title: 'Il tuo Carrello',
      empty: 'Il tuo carrello è vuoto.',
      emptyCta: 'Esplora lo Shop',
      freeShipMissing: 'Aggiungi {amount} per la spedizione gratuita',
      freeShipUnlocked: 'Hai sbloccato la spedizione gratuita!',
      promoLabel: 'Codice promozionale (es. LOOP50)',
      promoApply: 'Applica',
      promoApplied: 'Codice LOOP50 applicato (-50% su un Pack/Box)!',
      promoOnlyPacks: 'Il codice LOOP50 è valido solo sui Multi-Pack (3+ tubi) e Box.',
      promoInvalid: 'Codice non valido. Prova con LOOP50.',
      subtotal: 'Subtotale',
      discount: 'Sconto LOOP50',
      shipping: 'Spedizione',
      shippingFree: 'Gratuita',
      total: 'Totale',
      checkoutBtn: 'Procedi all’ordine',
      checkoutTitle: 'Dati di spedizione',
      checkoutBack: 'Torna al carrello',
      checkoutName: 'Nome e Cognome',
      checkoutAddress: 'Indirizzo completo',
      checkoutEmail: 'Email per conferma',
      checkoutConfirm: 'Conferma Ordine',
      orderConfirmedTitle: 'Ordine confermato!',
      orderConfirmedDesc:
        'Grazie per aver scelto il padel circolare. Riceverai a breve il riepilogo via email.'
    }
  },
  en: {
    nav: {
      shop: 'Shop',
      loop: 'The Loop',
      clubs: 'Partner Clubs',
      b2b: 'For Clubs',
      about: 'About Us',
      qrBtn: 'Found a QR?',
      cart: 'Cart'
    },
    hero: {
      line1: 'PROTECTING OUR PLANET,',
      line2: 'WITHOUT COMPROMISING THE GAME.',
      microLines: [
        'Circular economy for padel.',
        'Zero landfill waste.',
        'Certified official bounce.'
      ],
      scrollHint: 'Scroll to explore',
      cornerTag: 'PADEL LOOP — ZERO-WASTE CIRCULAR SYSTEM'
    },
    marquee: [
      'ZERO WASTE IN LANDFILL',
      '76% LESS CO₂ IMPACT',
      'CERTIFIED OFFICIAL BOUNCE',
      '100% RECYCLED rPET TUBES',
      'BERGAMO CIRCULAR INNOVATION'
    ],
    metrics: [
      { value: '76%', label: 'CO₂ emission reduction compared to virgin balls' },
      { value: '100%', label: 'Collected materials valorized in the loop' },
      { value: '30%', label: 'Average savings compared to legacy brands' }
    ],
    shop: {
      eyebrow: 'CIRCULAR COLLECTION',
      title: 'Choose your padel ball.',
      subtitle:
        'From weekly club sessions to competitive tournaments: certified performance with zero waste.',
      filters: {
        all: 'All Products',
        eco: 'ECO Line',
        pro: 'PRO Line',
        bundles: 'Multi-Packs & Boxes'
      },
      vatIncluded: 'VAT incl.',
      addToCart: 'Add to Cart',
      added: 'Added!',
      qrNoteTitle: 'Scanned the QR code on a PadelLoop court-side bin?',
      qrNoteDesc:
        'Unlock promo code LOOP50 to get 50% off your first Multi-Pack or 12-Tube Box.',
      reviewsEyebrow: 'ILLUSTRATIVE EXAMPLES',
      reviewsTitle: 'Court Feedback (Sample Placeholders)',
      reviewsDisclaimer:
        'Note: the testimonials below are illustrative placeholders awaiting verified player reviews.',
      reviews: [
        {
          quote:
            '“Bounce feels identical to top-tier virgin balls, with the satisfaction of generating zero waste after every match.”',
          author: 'Sample Player 1',
          role: 'Illustrative Example — Intermediate Level'
        },
        {
          quote:
            '“With the Discovery Bundle we tested both ECO and PRO: the PRO balls hold remarkable pressure even after three tight sets.”',
          author: 'Sample Player 2',
          role: 'Illustrative Example — Competitive Player'
        },
        {
          quote:
            '“Super convenient to drop empty tubes in the court-side bin and order the 12-tube box straight online.”',
          author: 'Sample Coach 3',
          role: 'Illustrative Example — Padel Instructor'
        }
      ]
    },
    loop: {
      eyebrow: 'HOW IT WORKS',
      title: 'Court to court. Endlessly.',
      subtitle:
        'We redesigned the entire lifecycle of the padel ball, turning single-use waste into certified industrial resources.',
      highlights: [
        { value: '0%', label: 'Waste sent to landfills' },
        { value: '2.8 bar', label: 'Lab-calibrated pressure' },
        { value: '100% rPET', label: 'Closed-loop regenerated tubes' }
      ],
      steps: [
        {
          num: '01',
          title: 'Court-side dual-compartment collection',
          desc: 'Players drop used balls and empty PET tubes into our dual-compartment bins installed directly at partner clubs.'
        },
        {
          num: '02',
          title: 'Optical sorting & structural inspection',
          desc: 'Every ball is tested for rubber core integrity, internal pressure retention, and felt condition through strict quality checks.'
        },
        {
          num: '03',
          title: 'ECO Regeneration & PRO Manufacturing',
          desc: 'Structurally sound balls are repressurized and refinished (PadelLoop ECO); others become micronized rubber for new high-performance balls (PadelLoop PRO).'
        },
        {
          num: '04',
          title: 'Certified European secondary raw materials',
          desc: 'Materials beyond playable standards are processed into certified crumb rubber and rPET flakes for European manufacturing.'
        }
      ]
    },
    b2b: {
      eyebrow: 'FOR PADEL CLUBS',
      title: 'Turn your club into a circular hub.',
      subtitle:
        'We install dual-compartment collection bins right court-side, schedule regular pickups, and certify your facility’s environmental impact.',
      planBadge: 'ALL-INCLUSIVE PARTNER PROGRAM',
      planPrice: '€49',
      planPeriod: '/ month per club',
      features: [
        'Custom PadelLoop dual-compartment collection bins',
        'Scheduled pickup of used padel balls and PET tubes',
        'Quarterly certified CO₂ & diverted waste report',
        'Priority PadelLoop ECO & PRO supply at club rates'
      ],
      simulateQrBtn: 'Simulate Bin QR Scan',
      formTitle: 'Become a Partner Club',
      formClub: 'Club Name',
      formCity: 'City & Province',
      formCourts: 'Number of courts',
      formContact: 'Contact Email or Phone',
      formSubmit: 'Request Activation',
      formSuccessTitle: 'Request submitted successfully!',
      formSuccessDesc:
        'Our team in Bergamo will reach out within 24 business hours to schedule installation.',
      finderTitle: 'Partner Club Network (Activation Slots)',
      finderSubtitle:
        'Dedicated activation slots for partner clubs joining the PadelLoop network.',
      filterAllProvinces: 'All provinces',
      slotBadge: 'AVAILABLE SLOT'
    },
    about: {
      eyebrow: 'ABOUT US',
      title: 'The circular infrastructure behind PadelLoop.',
      p1: 'ReBounce is the startup founded to revolutionize material management in padel. PadelLoop is our zero-waste circular system designed for clubs and players. Everything starts with our dual-compartment collection bins installed right court-side: we recover used balls and PET tubes at the source, regenerate structurally sound balls (PadelLoop Eco), manufacture new high-performance balls using recycled rubber (PadelLoop Pro), and transform non-repressurizable materials into certified secondary raw materials (crumb rubber and rPET) for European industry.',
      missionLabel: 'OUR MISSION',
      missionQuote: '“Protecting the planet we play on, without compromising the game.”',
      p2: 'Padel is the fastest-growing sport, yet millions of non-recyclable balls end up in landfills every year. ReBounce turns this environmental burden into a circular ecosystem: we eliminate single-use waste in padel by transforming discarded pressurized balls and PET tubes into high-performance circular balls and certified raw materials. ReBounce gives balls a second life, cutting carbon impact, and empowering clubs and players to champion a cleaner, more accessible sport.',
      originTitle: 'Born in Bergamo',
      p3: 'The project was born in Bergamo from the initiative of 6 students from the University of Bergamo, united by a passion for padel and a determination to solve a tangible environmental problem visible to every player. Combining complementary skills we work every day to prove that today’s fastest-growing sport can also become a benchmark for the circular economy.',
      valuesTitle: 'OUR FOUR CORE VALUES',
      values: [
        {
          num: '01',
          title: 'True circularity',
          desc: 'We valorize 100% of collected materials with zero waste.'
        },
        {
          num: '02',
          title: 'Uncompromising performance',
          desc: 'We guarantee tour-grade bounce and durability in every match and training session.'
        },
        {
          num: '03',
          title: 'Accessible sustainability',
          desc: 'We eliminate the green price penalty by offering circular solutions up to 30% more affordable.'
        },
        {
          num: '04',
          title: 'Measurable transparency',
          desc: 'We certify environmental impact with verifiable data on diverted waste and CO₂ saved.'
        }
      ]
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Everything you need to know.',
      items: [
        {
          q: 'What is the difference between PadelLoop ECO and PadelLoop PRO?',
          a: 'PadelLoop ECO are carefully selected, repressurized balls with regenerated felt—ideal for training and weekly matches with 76% less CO₂. PadelLoop PRO are newly manufactured balls using 25–30% micronized recycled rubber and high-density felt for tournaments and high-speed matches.'
        },
        {
          q: 'Does the bounce really match traditional padel balls?',
          a: 'Yes. Every batch is lab-tested to meet official standards for bounce, weight, and internal pressure before being sealed in rPET tubes.'
        },
        {
          q: 'How does the 50% QR bin discount work?',
          a: 'When you drop used balls into a PadelLoop court-side bin, scan the QR code on the bin to unlock promo code LOOP50, valid for 50% off any Multi-Pack or 12-Tube Box.'
        },
        {
          q: 'How much does shipping cost?',
          a: 'Standard shipping is €5.90 and completely free on all orders over €39.00 (including all 12-tube boxes).'
        }
      ]
    },
    footer: {
      tagline:
        'Zero-waste circular system for padel. Engineered in Bergamo for players and clubs.',
      linksTitle: 'Navigation',
      legalTitle: 'Information',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      shipping: 'Shipping & Returns',
      newsletterTitle: 'Stay in the Loop',
      newsletterDesc: 'Updates on new partner clubs and circular product drops.',
      newsletterPlaceholder: 'Your email',
      newsletterBtn: 'Join',
      newsletterThanks: 'You are in the loop!',
      rights: '© 2026 PadelLoop — A ReBounce circular venture. All rights reserved.'
    },
    qrModal: {
      badge: 'COURT-SIDE RECYCLING REWARD',
      title: 'Unlock your 50% discount.',
      desc: 'Enter your email to activate promo code LOOP50 and apply it at checkout on any Multi-Pack or Box.',
      placeholder: 'name@email.com',
      cta: 'Unlock Code LOOP50',
      unlockedTitle: 'Code unlocked!',
      unlockedDesc: 'Apply this code in your cart to get 50% off a Multi-Pack or Box:',
      copyBtn: 'Copy',
      copiedBtn: 'Copied!'
    },
    cart: {
      title: 'Your Cart',
      empty: 'Your cart is currently empty.',
      emptyCta: 'Explore Shop',
      freeShipMissing: 'Add {amount} more for free shipping',
      freeShipUnlocked: 'You unlocked free shipping!',
      promoLabel: 'Promo code (e.g. LOOP50)',
      promoApply: 'Apply',
      promoApplied: 'Code LOOP50 applied (-50% on one Pack/Box)!',
      promoOnlyPacks: 'Promo code LOOP50 is valid only on Multi-Packs (3+ tubes) and Boxes.',
      promoInvalid: 'Invalid promo code. Try LOOP50.',
      subtotal: 'Subtotal',
      discount: 'LOOP50 Discount',
      shipping: 'Shipping',
      shippingFree: 'Free',
      total: 'Total',
      checkoutBtn: 'Proceed to Checkout',
      checkoutTitle: 'Shipping Details',
      checkoutBack: 'Back to Cart',
      checkoutName: 'Full Name',
      checkoutAddress: 'Full Shipping Address',
      checkoutEmail: 'Confirmation Email',
      checkoutConfirm: 'Confirm Order',
      orderConfirmedTitle: 'Order Confirmed!',
      orderConfirmedDesc:
        'Thank you for choosing circular padel. You will receive your order summary via email shortly.'
    }
  }
};

/**
 * ============================================================================
 * 5. COMPONENTI VISIVI (SMART IMAGE CON RETRY & LOGHI PROPORZIONATI)
 * ============================================================================
 */
const SmartImage = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  fallbackLabel = ''
}) => {
  const [attempt, setAttempt] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    setAttempt(0);
    setIsLoaded(false);
    setHasFailed(false);
  }, [src]);

  const activeSrc = useMemo(() => {
    if (!src) return '';
    if (attempt === 0) return src;
    const separator = src.includes('?') ? '&' : '?';
    return `${src}${separator}retry=${attempt}`;
  }, [src, attempt]);

  const handleError = () => {
    if (attempt < 3) {
      const delays = [600, 1400, 2500];
      const delay = delays[attempt] || 2000;
      setTimeout(() => {
        setAttempt((prev) => prev + 1);
      }, delay);
    } else {
      setHasFailed(true);
    }
  };

  if (hasFailed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#ECEAE2] text-[#132A21]/60 text-xs font-semibold p-4 text-center rounded-xl ${containerClassName}`}
      >
        <span>{fallbackLabel || alt || 'PadelLoop'}</span>
      </div>
    );
  }

  return (
    <div className={`relative ${containerClassName}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#ECEAE2]/60 animate-pulse rounded-xl pointer-events-none"
        />
      )}
      <img
        src={activeSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={loading}
        onLoad={() => setIsLoaded(true)}
        onError={handleError}
        className={`transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
};

const PadelLoopLogo = ({ variant = 'hero' }) => {
  if (variant === 'navbar') {
    return (
      <span className="inline-flex items-center bg-[#132A21] px-4 py-1.5 rounded-full">
        <SmartImage
          src={ASSETS.logoPadelLoop}
          alt="PadelLoop"
          loading="eager"
          fallbackLabel="PadelLoop"
          containerClassName="inline-flex items-center"
          className="h-12 w-auto object-contain max-w-none"
        />
      </span>
    );
  }

  if (variant === 'footer') {
    return (
      <div className="inline-flex items-center">
        <SmartImage
          src={ASSETS.logoPadelLoop}
          alt="PadelLoop"
          loading="lazy"
          fallbackLabel="PadelLoop"
          containerClassName="inline-flex items-center"
          className="h-16 w-auto object-contain max-w-none"
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center">
      <SmartImage
        src={ASSETS.logoPadelLoop}
        alt="PadelLoop"
        loading="eager"
        fallbackLabel="PadelLoop"
        containerClassName="inline-flex items-center"
        className="h-24 md:h-28 w-auto object-contain max-w-none drop-shadow-md"
      />
    </div>
  );
};

const ReBounceLogo = () => (
  <div className="inline-flex items-center justify-start md:justify-end">
    <SmartImage
      src={ASSETS.logoReBounce}
      alt="ReBounce"
      loading="lazy"
      fallbackLabel="ReBounce"
      containerClassName="inline-flex items-center"
      className="h-16 md:h-20 w-auto object-contain max-w-none"
    />
  </div>
);

const ProductArtwork = ({ product, lang }) => {
  const imgUrl = ASSETS.products[product.id];
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F2F1EC] flex items-center justify-center p-4">
      <SmartImage
        src={imgUrl}
        alt={product.name[lang]}
        fallbackLabel={product.name[lang]}
        containerClassName="w-full h-full flex items-center justify-center"
        className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
    </div>
  );
};

/**
 * ============================================================================
 * 6. COMPONENTE PRINCIPALE APP
 * ============================================================================
 */
export default function App() {
  const [lang, setLang] = useState('it');
  const t = TRANSLATIONS[lang];

  // Progress scroll della Hero (0 -> 1) per effetto Orizzontale + Zoom
  const heroWrapperRef = useRef(null);
  const [heroProgress, setHeroProgress] = useState(0);
  const [showFloatingNav, setShowFloatingNav] = useState(false);

  // Menu mobile
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filtri shop
  const [activeFilter, setActiveFilter] = useState('all');
  const [justAddedId, setJustAddedId] = useState(null);

  // Carrello
  const [cart, setCart] = useState([{ productId: 'eco-pack3', quantity: 1 }]);
  const [cartOpen, setCartOpen] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoMessage, setPromoMessage] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [checkoutData, setCheckoutData] = useState({ name: '', address: '', email: '' });

  // Modale QR
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrEmail, setQrEmail] = useState('');
  const [qrUnlocked, setQrUnlocked] = useState(false);
  const [qrCopied, setQrCopied] = useState(false);

  // Filtro circoli segnaposto
  const [selectedProvince, setSelectedProvince] = useState('all');

  // Form B2B Circoli
  const [clubForm, setClubForm] = useState({ clubName: '', city: '', courts: '4-6', contact: '' });
  const [clubSubmitted, setClubSubmitted] = useState(false);

  // FAQ
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Newsletter
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  // Caricamento Google Fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Anton&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  // Listener Scroll fluido tramite requestAnimationFrame per Hero (Orizzontale + Zoom)
  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      if (heroWrapperRef.current) {
        const rect = heroWrapperRef.current.getBoundingClientRect();
        const scrollableDistance = rect.height - window.innerHeight;
        if (scrollableDistance > 0) {
          const scrolled = Math.min(Math.max(-rect.top, 0), scrollableDistance);
          setHeroProgress(scrolled / scrollableDistance);
        }
      }
      setShowFloatingNav(window.scrollY > window.innerHeight * 0.9);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return PRODUCTS;
    if (activeFilter === 'eco') return PRODUCTS.filter((p) => p.line === 'eco');
    if (activeFilter === 'pro') return PRODUCTS.filter((p) => p.line === 'pro');
    if (activeFilter === 'bundles') return PRODUCTS.filter((p) => p.type === 'bundle');
    return PRODUCTS;
  }, [activeFilter]);

  const filteredClubs = useMemo(() => {
    if (selectedProvince === 'all') return PARTNER_CLUB_SLOTS;
    return PARTNER_CLUB_SLOTS.filter((c) => c.province === selectedProvince);
  }, [selectedProvince]);

  const cartDetails = useMemo(() => {
    const items = cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        return product ? { ...product, quantity: entry.quantity } : null;
      })
      .filter(Boolean);

    const totalItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const eligiblePacks = items.filter((item) => item.isPack);
    let discountAmount = 0;

    if (appliedPromo === 'LOOP50' && eligiblePacks.length > 0) {
      discountAmount = eligiblePacks[0].price * 0.5;
    }

    const discountedSubtotal = Math.max(0, subtotal - discountAmount);
    const freeShippingThreshold = 39.0;
    const isFreeShipping = discountedSubtotal >= freeShippingThreshold || discountedSubtotal === 0;
    const shippingCost = discountedSubtotal === 0 ? 0 : isFreeShipping ? 0 : 5.9;
    const missingForFreeShipping = Math.max(0, freeShippingThreshold - discountedSubtotal);
    const total = discountedSubtotal + shippingCost;

    return {
      items,
      totalItemsCount,
      subtotal,
      discountAmount,
      discountedSubtotal,
      isFreeShipping,
      shippingCost,
      missingForFreeShipping,
      total,
      hasEligiblePack: eligiblePacks.length > 0
    };
  }, [cart, appliedPromo]);

  const handleAddToCart = (productId) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
    setJustAddedId(productId);
    setTimeout(() => setJustAddedId(null), 1100);
    setCheckoutStep('cart');
    setCartOpen(true);
  };

  const handleUpdateQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code !== 'LOOP50') {
      setAppliedPromo(null);
      setPromoMessage({ type: 'error', text: t.cart.promoInvalid });
      return;
    }
    if (!cartDetails.hasEligiblePack) {
      setAppliedPromo(null);
      setPromoMessage({ type: 'warning', text: t.cart.promoOnlyPacks });
      return;
    }
    setAppliedPromo('LOOP50');
    setPromoMessage({ type: 'success', text: t.cart.promoApplied });
  };

  const formatPrice = (val) => `€${val.toFixed(2).replace('.', ',')}`;

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const line1TranslateX = -heroProgress * 28;
  const line2TranslateX = heroProgress * 28;
  const courtScale = 1 + heroProgress * 0.14;
  const heroContentOpacity = Math.max(0, 1 - heroProgress * 1.15);

  return (
    <div
      className="min-h-screen bg-[#F6F5F0] text-[#132A21] selection:bg-[#C5D82E] selection:text-[#132A21]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* STICKY COMPACT HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          showFloatingNav
            ? 'translate-y-0 opacity-100 bg-[#F6F5F0]/92 backdrop-blur-md border-b border-[#132A21]/10'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center shrink-0"
          >
            <PadelLoopLogo variant="navbar" />
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#132A21]/80">
            <button onClick={() => scrollToSection('shop')} className="hover:text-[#132A21] cursor-pointer">
              {t.nav.shop}
            </button>
            <button onClick={() => scrollToSection('loop')} className="hover:text-[#132A21] cursor-pointer">
              {t.nav.loop}
            </button>
            <button onClick={() => scrollToSection('clubs-finder')} className="hover:text-[#132A21] cursor-pointer">
              {t.nav.clubs}
            </button>
            <button onClick={() => scrollToSection('b2b')} className="hover:text-[#132A21] cursor-pointer">
              {t.nav.b2b}
            </button>
            <button onClick={() => scrollToSection('about')} className="hover:text-[#132A21] cursor-pointer">
              {t.nav.about}
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center bg-[#ECEAE2] rounded-full p-1 border border-[#132A21]/10 text-xs font-bold">
              <button
                onClick={() => setLang('it')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  lang === 'it' ? 'bg-[#132A21] text-[#F6F5F0]' : 'text-[#132A21]/65'
                }`}
              >
                IT
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  lang === 'en' ? 'bg-[#132A21] text-[#F6F5F0]' : 'text-[#132A21]/65'
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setQrModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#132A21]/20 text-xs font-semibold hover:bg-[#ECEAE2] cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5 text-[#2E5A44]" />
              <span>{t.nav.qrBtn}</span>
            </button>

            <button
              onClick={() => {
                setCheckoutStep('cart');
                setCartOpen(true);
              }}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#132A21] text-[#F6F5F0] cursor-pointer"
              aria-label={t.nav.cart}
            >
              <ShoppingBag className="w-4 h-4" />
              {cartDetails.totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C5D82E] text-[#132A21] text-[11px] font-extrabold flex items-center justify-center border border-[#132A21]">
                  {cartDetails.totalItemsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#132A21]/15"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F6F5F0] border-b border-[#132A21]/10 px-6 py-4 space-y-2.5">
            {['shop', 'loop', 'clubs-finder', 'b2b', 'about'].map((secId, idx) => {
              const labels = [t.nav.shop, t.nav.loop, t.nav.clubs, t.nav.b2b, t.nav.about];
              return (
                <button
                  key={secId}
                  onClick={() => scrollToSection(secId)}
                  className="block w-full text-left py-1.5 text-sm font-bold"
                >
                  {labels[idx]}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* =====================================================================
          1. HERO SECTION ZENITALE BLU + SCROLL DINAMICO (ORIZZONTALE + ZOOM)
         ===================================================================== */}
      <section id="top" ref={heroWrapperRef} className="relative min-h-[135vh] bg-[#061830]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between select-none">
          <div
            className="absolute inset-0 w-full h-full will-change-transform"
            style={{
              transform: `scale(${courtScale})`,
              transformOrigin: 'center center'
            }}
          >
            <SmartImage
              src={ASSETS.heroBg}
              alt="PadelLoop circular padel court"
              loading="eager"
              fallbackLabel="PadelLoop Circular Padel Court"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45 pointer-events-none" />
          </div>

          <div
            className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 pt-5 sm:pt-7 flex items-start justify-between"
            style={{ opacity: heroContentOpacity }}
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="focus:outline-none shrink-0"
            >
              <PadelLoopLogo variant="hero" />
            </a>

            <div className="flex flex-col items-end space-y-1.5 text-right text-sm sm:text-base font-semibold text-[#F6F5F0] drop-shadow">
              <button
                onClick={() => scrollToSection('shop')}
                className="hover:text-[#C5D82E] transition-colors cursor-pointer"
              >
                {t.nav.shop}
              </button>
              <button
                onClick={() => scrollToSection('loop')}
                className="text-[#F6F5F0]/85 hover:text-[#C5D82E] transition-colors cursor-pointer"
              >
                {t.nav.loop}
              </button>
              <button
                onClick={() => scrollToSection('clubs-finder')}
                className="text-[#F6F5F0]/85 hover:text-[#C5D82E] transition-colors cursor-pointer"
              >
                {t.nav.clubs}
              </button>
              <button
                onClick={() => scrollToSection('b2b')}
                className="text-[#F6F5F0]/85 hover:text-[#C5D82E] transition-colors cursor-pointer"
              >
                {t.nav.b2b}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-[#F6F5F0]/85 hover:text-[#C5D82E] transition-colors cursor-pointer"
              >
                {t.nav.about}
              </button>

              <div className="pt-2 flex items-center gap-2 text-xs font-extrabold tracking-wider">
                <button
                  onClick={() => setLang('it')}
                  className={`cursor-pointer transition-colors ${
                    lang === 'it' ? 'text-[#C5D82E]' : 'text-[#F6F5F0]/60 hover:text-[#F6F5F0]'
                  }`}
                >
                  IT
                </button>
                <span className="text-[#F6F5F0]/40">|</span>
                <button
                  onClick={() => setLang('en')}
                  className={`cursor-pointer transition-colors ${
                    lang === 'en' ? 'text-[#C5D82E]' : 'text-[#F6F5F0]/60 hover:text-[#F6F5F0]'
                  }`}
                >
                  EN
                </button>
              </div>

              <div className="pt-1 flex items-center gap-3">
                <button
                  onClick={() => setQrModalOpen(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-xs border border-[#F6F5F0]/25 text-[#F6F5F0] hover:border-[#C5D82E] hover:text-[#C5D82E] transition-colors cursor-pointer"
                >
                  <QrCode className="w-3 h-3 text-[#C5D82E]" />
                  <span>QR</span>
                </button>
                <button
                  onClick={() => {
                    setCheckoutStep('cart');
                    setCartOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F6F5F0] hover:text-[#C5D82E] cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="px-2 py-0.5 rounded-full bg-[#C5D82E] text-[#132A21] text-[11px] font-extrabold">
                    {cartDetails.totalItemsCount}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="relative z-10 w-full px-4 sm:px-8 my-auto pointer-events-none">
            <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
              <div
                className="will-change-transform sm:whitespace-nowrap"
                style={{
                  transform: `translate3d(${line1TranslateX}%, 0, 0)`,
                  opacity: heroContentOpacity
                }}
              >
                <span
                  className="block text-[9vw] sm:text-[6.8vw] lg:text-[6.4vw] leading-[0.94] tracking-tight uppercase font-black text-[#F6F5F0] drop-shadow-[0_4px_20px_rgba(0,0,0,0.35)]"
                  style={{ fontFamily: "'Anton', sans-serif" }}
                >
                  {t.hero.line1}
                </span>
              </div>

              <div
                className="will-change-transform sm:whitespace-nowrap mt-1 sm:mt-2"
                style={{
                  transform: `translate3d(${line2TranslateX}%, 0, 0)`,
                  opacity: heroContentOpacity
                }}
              >
                <span
                  className="block text-[8.5vw] sm:text-[6.1vw] lg:text-[5.8vw] leading-[0.95] tracking-tight uppercase font-black text-[#F6F5F0] drop-shadow-[0_4px_20px_rgba(0,0,0,0.35)]"
                  style={{ fontFamily: "'Anton', sans-serif" }}
                >
                  {t.hero.line2}
                </span>
              </div>
            </div>
          </div>

          <div
            className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 pb-6 sm:pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            style={{ opacity: heroContentOpacity }}
          >
            <div className="space-y-3.5">
              <div className="text-sm sm:text-base leading-snug font-medium drop-shadow">
                <p className="text-[#F6F5F0]/80">{t.hero.microLines[0]}</p>
                <p className="text-[#F6F5F0]/80">{t.hero.microLines[1]}</p>
                <p className="text-[#F6F5F0] font-bold">{t.hero.microLines[2]}</p>
              </div>
              <button
                onClick={() => scrollToSection('shop')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#F6F5F0]/85 hover:text-[#C5D82E] transition-colors cursor-pointer"
              >
                <ArrowDown className="w-3.5 h-3.5 text-[#C5D82E]" />
                <span>{t.hero.scrollHint}</span>
              </button>
            </div>

            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-[#F6F5F0]/75 drop-shadow">
              {t.hero.cornerTag}
            </span>
          </div>
        </div>
      </section>

      {/* INFINITE KINETIC MARQUEE BANNER */}
      <div className="bg-[#132A21] text-[#C5D82E] py-3.5 overflow-hidden border-y border-[#F6F5F0]/10">
        <div className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite] gap-10 text-xs font-extrabold tracking-[0.22em] uppercase">
          {[...t.marquee, ...t.marquee, ...t.marquee].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#F6F5F0]/40" />
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-33.33%); }
          }
        `}</style>
      </div>

      {/* Fascia Metriche Impatto Editoriale */}
      <div className="bg-[#ECEAE2] border-b border-[#132A21]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#132A21]/15">
          {t.metrics.map((metric, idx) => (
            <div key={idx} className="py-4 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0">
              <p
                className="text-3xl sm:text-4xl font-semibold text-[#132A21]"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-[#132A21]/70 mt-1">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================================
          2. E-COMMERCE SHOP & BUNDLE
         ===================================================================== */}
      <section id="shop" className="py-20 lg:py-28 bg-[#F6F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-widest uppercase text-[#2E5A44]">
                {t.shop.eyebrow}
              </span>
              <h2
                className="text-3xl sm:text-5xl font-semibold text-[#132A21] mt-2 leading-tight"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {t.shop.title}
              </h2>
              <p className="text-base text-[#132A21]/75 mt-4 leading-relaxed">{t.shop.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'all', label: t.shop.filters.all },
                { key: 'eco', label: t.shop.filters.eco },
                { key: 'pro', label: t.shop.filters.pro },
                { key: 'bundles', label: t.shop.filters.bundles }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeFilter === tab.key
                      ? 'bg-[#132A21] text-[#F6F5F0]'
                      : 'bg-[#ECEAE2] text-[#132A21]/75 hover:text-[#132A21]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mt-14 pt-10 border-t border-[#132A21]/12">
            {filteredProducts.map((product) => {
              const isAdded = justAddedId === product.id;
              return (
                <div key={product.id} className="group flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[11px] font-bold px-3 py-1 rounded-full ${
                          product.line === 'pro'
                            ? 'bg-[#141618] text-[#D4B856]'
                            : product.line === 'eco'
                            ? 'bg-[#2E5A44]/12 text-[#2E5A44]'
                            : 'bg-[#C5D82E]/40 text-[#132A21]'
                        }`}
                      >
                        {product.badge[lang]}
                      </span>
                      <span className="text-[11px] font-semibold text-[#132A21]/45">
                        {product.tubesCount * 3} {lang === 'it' ? 'palline' : 'balls'}
                      </span>
                    </div>

                    <ProductArtwork product={product} lang={lang} />

                    <div className="mt-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-2xl font-bold text-[#132A21]">
                          {formatPrice(product.price)}
                        </span>
                        <span className="text-[11px] text-[#132A21]/50">{t.shop.vatIncluded}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#132A21] mt-1 leading-snug">
                        {product.name[lang]}
                      </h3>
                    </div>

                    <ul className="mt-3.5 space-y-1.5 border-t border-[#132A21]/10 pt-3.5">
                      {product.specs[lang].map((spec, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-[#132A21]/75 leading-relaxed"
                        >
                          <Check className="w-3.5 h-3.5 text-[#2E5A44] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleAddToCart(product.id)}
                    className={`mt-6 w-full py-3.5 px-5 rounded-full text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isAdded
                        ? 'bg-[#2E5A44] text-[#F6F5F0]'
                        : 'bg-[#132A21] text-[#F6F5F0] hover:bg-[#1E3F32]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4 text-[#C5D82E]" />
                        <span>{t.shop.added}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 text-[#C5D82E]" />
                        <span>{t.shop.addToCart}</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-16 py-7 px-6 sm:px-9 rounded-3xl bg-[#ECEAE2] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#132A21] text-[#C5D82E] flex items-center justify-center shrink-0">
                <QrCode className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-[#132A21]">
                  {t.shop.qrNoteTitle}
                </h4>
                <p className="text-xs sm:text-sm text-[#132A21]/75 mt-0.5">{t.shop.qrNoteDesc}</p>
              </div>
            </div>
            <button
              onClick={() => setQrModalOpen(true)}
              className="shrink-0 px-6 py-3 rounded-full bg-[#132A21] text-[#F6F5F0] text-xs sm:text-sm font-semibold hover:bg-[#1E3F32] transition-colors cursor-pointer"
            >
              {t.nav.qrBtn}
            </button>
          </div>

          <div className="mt-20 pt-14 border-t border-[#132A21]/12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#D95D24]">
                  {t.shop.reviewsEyebrow}
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-[#132A21] mt-1"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {t.shop.reviewsTitle}
                </h3>
              </div>
              <p className="text-xs text-[#132A21]/55 max-w-md">{t.shop.reviewsDisclaimer}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.shop.reviews.map((rev, idx) => (
                <div
                  key={idx}
                  className="border-t border-[#132A21]/15 pt-5 flex flex-col justify-between"
                >
                  <p className="text-sm text-[#132A21]/80 leading-relaxed italic">{rev.quote}</p>
                  <div className="mt-4">
                    <p className="text-xs font-bold text-[#132A21]">{rev.author}</p>
                    <p className="text-[11px] text-[#132A21]/55">{rev.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. IL CICLO CIRCOLARE
         ===================================================================== */}
      <section id="loop" className="py-20 lg:py-28 bg-[#ECEAE2]/70 border-y border-[#132A21]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-[#2E5A44]">
                  {t.loop.eyebrow}
                </span>
                <h2
                  className="text-3xl sm:text-5xl font-semibold text-[#132A21] mt-2 leading-tight"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {t.loop.title}
                </h2>
                <p className="text-base text-[#132A21]/75 mt-4 leading-relaxed">{t.loop.subtitle}</p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#132A21]/15">
                {t.loop.highlights.map((item, i) => (
                  <div key={i}>
                    <p
                      className="text-xl sm:text-2xl font-semibold text-[#132A21]"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {item.value}
                    </p>
                    <p className="text-[11px] text-[#132A21]/65 mt-0.5 leading-snug">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#132A21]/15 border-t border-b border-[#132A21]/15">
              {t.loop.steps.map((step) => (
                <div key={step.num} className="py-7 sm:py-9 flex items-start gap-6 sm:gap-8">
                  <span
                    className="text-3xl sm:text-4xl font-semibold text-[#2E5A44] shrink-0"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#132A21]">{step.title}</h3>
                    <p className="text-sm sm:text-base text-[#132A21]/75 mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. AREA CIRCOLI B2B & SLOT PARTNER
         ===================================================================== */}
      <section id="b2b" className="py-20 lg:py-28 bg-[#132A21] text-[#F6F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-xs font-bold tracking-widest uppercase text-[#C5D82E]">
                  {t.b2b.eyebrow}
                </span>
                <h2
                  className="text-3xl sm:text-5xl font-semibold mt-2 leading-tight"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {t.b2b.title}
                </h2>
                <p className="text-base text-[#F6F5F0]/75 mt-4 leading-relaxed">{t.b2b.subtitle}</p>
              </div>

              <div className="bg-[#1A372B] rounded-3xl p-6 sm:p-8 border border-[#F6F5F0]/12 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-7 space-y-4">
                  <span className="inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-[#C5D82E] text-[#132A21]">
                    {t.b2b.planBadge}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span
                      className="text-4xl sm:text-5xl font-semibold text-[#F6F5F0]"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {t.b2b.planPrice}
                    </span>
                    <span className="text-xs text-[#F6F5F0]/70">{t.b2b.planPeriod}</span>
                  </div>
                  <ul className="space-y-2.5 pt-2">
                    {t.b2b.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F6F5F0]/85">
                        <Check className="w-4 h-4 text-[#C5D82E] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <button
                      onClick={() => setQrModalOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#C5D82E] text-[#132A21] text-xs font-extrabold hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      <QrCode className="w-4 h-4" />
                      <span>{t.b2b.simulateQrBtn}</span>
                    </button>
                  </div>
                </div>

                <div className="sm:col-span-5">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#F6F5F0]/15 shadow-lg">
                    <SmartImage
                      src={ASSETS.binPhoto}
                      alt="PadelLoop Dual Compartment Bin"
                      fallbackLabel="PadelLoop Dual Compartment Bin"
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F6F5F0] text-[#132A21] rounded-3xl p-7 sm:p-9">
                <div className="flex items-center gap-2.5 mb-4">
                  <Building2 className="w-5 h-5 text-[#2E5A44]" />
                  <h3
                    className="text-xl sm:text-2xl font-semibold"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {t.b2b.formTitle}
                  </h3>
                </div>

                {clubSubmitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#2E5A44] text-[#F6F5F0] flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold">{t.b2b.formSuccessTitle}</h4>
                    <p className="text-sm text-[#132A21]/75 leading-relaxed">
                      {t.b2b.formSuccessDesc}
                    </p>
                    <button
                      onClick={() => {
                        setClubSubmitted(false);
                        setClubForm({ clubName: '', city: '', courts: '4-6', contact: '' });
                      }}
                      className="text-xs font-bold underline text-[#2E5A44] cursor-pointer"
                    >
                      {lang === 'it' ? 'Invia un’altra richiesta' : 'Submit another request'}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (clubForm.clubName && clubForm.contact) setClubSubmitted(true);
                    }}
                    className="space-y-4 mt-5"
                  >
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#132A21]/70 mb-1.5">
                        {t.b2b.formClub} *
                      </label>
                      <input
                        type="text"
                        required
                        value={clubForm.clubName}
                        onChange={(e) => setClubForm({ ...clubForm, clubName: e.target.value })}
                        placeholder="Nome Centro Sportivo"
                        className="w-full px-4 py-3 rounded-xl bg-[#ECEAE2]/70 border border-[#132A21]/15 text-sm focus:outline-none focus:border-[#132A21]"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#132A21]/70 mb-1.5">
                          {t.b2b.formCity} *
                        </label>
                        <input
                          type="text"
                          required
                          value={clubForm.city}
                          onChange={(e) => setClubForm({ ...clubForm, city: e.target.value })}
                          placeholder="Bergamo (BG)"
                          className="w-full px-4 py-3 rounded-xl bg-[#ECEAE2]/70 border border-[#132A21]/15 text-sm focus:outline-none focus:border-[#132A21]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#132A21]/70 mb-1.5">
                          {t.b2b.formCourts}
                        </label>
                        <select
                          value={clubForm.courts}
                          onChange={(e) => setClubForm({ ...clubForm, courts: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#ECEAE2]/70 border border-[#132A21]/15 text-sm focus:outline-none focus:border-[#132A21]"
                        >
                          <option value="1-3">1 – 3 campi</option>
                          <option value="4-6">4 – 6 campi</option>
                          <option value="7+">7+ campi</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#132A21]/70 mb-1.5">
                        {t.b2b.formContact} *
                      </label>
                      <input
                        type="text"
                        required
                        value={clubForm.contact}
                        onChange={(e) => setClubForm({ ...clubForm, contact: e.target.value })}
                        placeholder="email@circolo.it / +39..."
                        className="w-full px-4 py-3 rounded-xl bg-[#ECEAE2]/70 border border-[#132A21]/15 text-sm focus:outline-none focus:border-[#132A21]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-[#132A21] text-[#F6F5F0] text-sm font-bold hover:bg-[#1E3F32] transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2"
                    >
                      <span>{t.b2b.formSubmit}</span>
                      <ArrowRight className="w-4 h-4 text-[#C5D82E]" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div id="clubs-finder" className="mt-20 pt-16 border-t border-[#F6F5F0]/12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-[#F6F5F0]"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {t.b2b.finderTitle}
                </h3>
                <p className="text-sm text-[#F6F5F0]/70 mt-2 max-w-xl">{t.b2b.finderSubtitle}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {['all', 'Bergamo', 'Milano', 'Brescia', 'Monza-Brianza'].map((prov) => (
                  <button
                    key={prov}
                    onClick={() => setSelectedProvince(prov)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      selectedProvince === prov
                        ? 'bg-[#C5D82E] text-[#132A21]'
                        : 'bg-[#1A372B] text-[#F6F5F0]/80 hover:bg-[#234738]'
                    }`}
                  >
                    {prov === 'all' ? t.b2b.filterAllProvinces : prov}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              {filteredClubs.map((club, idx) => (
                <div
                  key={idx}
                  className="bg-[#1A372B] rounded-2xl p-5 border border-[#F6F5F0]/10 flex items-start justify-between gap-3"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5D82E]">
                      {t.b2b.slotBadge}
                    </span>
                    <h4 className="font-bold text-base text-[#F6F5F0] mt-1">
                      {club.name} — {club.city}
                    </h4>
                    <p className="text-xs text-[#F6F5F0]/65 mt-0.5">
                      {club.courts} {lang === 'it' ? 'campi' : 'courts'}
                    </p>
                  </div>
                  <MapPin className="w-4 h-4 text-[#C5D82E] shrink-0 mt-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. CHI SIAMO — REBOUNCE
         ===================================================================== */}
      <section
        id="about"
        className="py-24 lg:py-32 bg-[#0E1F18] text-[#F6F5F0] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-[#D95D24]">
                {t.about.eyebrow}
              </span>
              <h2
                className="text-4xl sm:text-6xl font-semibold text-[#F6F5F0] mt-2"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                {t.about.title}
              </h2>
            </div>
            <ReBounceLogo />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12">
            <div className="lg:col-span-7 space-y-8">
              <p className="text-base sm:text-lg text-[#F6F5F0]/88 leading-relaxed">{t.about.p1}</p>

              <div className="py-7 border-y border-white/15">
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#C5D82E] block mb-2">
                  {t.about.missionLabel}
                </span>
                <blockquote
                  className="text-2xl sm:text-3xl italic text-[#F6F5F0] leading-snug"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {t.about.missionQuote}
                </blockquote>
              </div>

              <p className="text-base text-[#F6F5F0]/80 leading-relaxed">{t.about.p2}</p>

              <div className="pt-4">
                <h3
                  className="text-xl sm:text-2xl font-semibold text-[#C5D82E] mb-3"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {t.about.originTitle}
                </h3>
                <p className="text-base text-[#F6F5F0]/80 leading-relaxed">{t.about.p3}</p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-widest uppercase text-[#F6F5F0]/55 block mb-6">
                {t.about.valuesTitle}
              </span>
              <div
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.15)',
                  borderBottom: '1px solid rgba(255,255,255,0.15)'
                }}
              >
                {t.about.values.map((val, idx) => (
                  <div
                    key={val.num}
                    style={{
                      borderTop: idx > 0 ? '1px solid rgba(255,255,255,0.15)' : 'none'
                    }}
                    className="py-6 flex items-start gap-5"
                  >
                    <span
                      className="text-2xl font-semibold text-[#D95D24] shrink-0"
                      style={{ fontFamily: "'Fraunces', serif" }}
                    >
                      {val.num}
                    </span>
                    <div>
                      <h4 className="text-lg font-bold text-[#F6F5F0]">{val.title}</h4>
                      <p className="text-sm text-[#F6F5F0]/75 mt-1.5 leading-relaxed">{val.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. FAQ & FOOTER
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-[#F6F5F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest uppercase text-[#2E5A44]">
              {t.faq.eyebrow}
            </span>
            <h2
              className="text-3xl sm:text-4xl font-semibold text-[#132A21] mt-2"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {t.faq.title}
            </h2>
          </div>

          <div className="divide-y divide-[#132A21]/15 border-t border-b border-[#132A21]/15">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-1">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#132A21]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#132A21]/70 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-[#132A21]/75 leading-relaxed">{item.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-[#132A21] text-[#F6F5F0] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F6F5F0]/12">
            <div className="md:col-span-5 space-y-4">
              <PadelLoopLogo variant="footer" />
              <p className="text-sm text-[#F6F5F0]/70 max-w-sm leading-relaxed">
                {t.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-2 space-y-2.5 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C5D82E]">
                {t.footer.linksTitle}
              </p>
              <button
                onClick={() => scrollToSection('shop')}
                className="block text-[#F6F5F0]/75 hover:text-[#F6F5F0] cursor-pointer"
              >
                {t.nav.shop}
              </button>
              <button
                onClick={() => scrollToSection('loop')}
                className="block text-[#F6F5F0]/75 hover:text-[#F6F5F0] cursor-pointer"
              >
                {t.nav.loop}
              </button>
              <button
                onClick={() => scrollToSection('b2b')}
                className="block text-[#F6F5F0]/75 hover:text-[#F6F5F0] cursor-pointer"
              >
                {t.nav.b2b}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block text-[#F6F5F0]/75 hover:text-[#F6F5F0] cursor-pointer"
              >
                {t.nav.about}
              </button>
            </div>

            <div className="md:col-span-2 space-y-2.5 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C5D82E]">
                {t.footer.legalTitle}
              </p>
              <p className="text-[#F6F5F0]/75">{t.footer.privacy}</p>
              <p className="text-[#F6F5F0]/75">{t.footer.terms}</p>
              <p className="text-[#F6F5F0]/75">{t.footer.shipping}</p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C5D82E]">
                {t.footer.newsletterTitle}
              </p>
              <p className="text-xs text-[#F6F5F0]/70 leading-relaxed">
                {t.footer.newsletterDesc}
              </p>
              {newsletterSent ? (
                <p className="text-xs font-bold text-[#C5D82E]">{t.footer.newsletterThanks}</p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail) setNewsletterSent(true);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={t.footer.newsletterPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-full bg-[#1A372B] border border-[#F6F5F0]/15 text-xs text-[#F6F5F0] placeholder:text-[#F6F5F0]/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-full bg-[#C5D82E] text-[#132A21] text-xs font-bold shrink-0 cursor-pointer"
                  >
                    {t.footer.newsletterBtn}
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6F5F0]/55">
            <p>{t.footer.rights}</p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLang('it')}
                className={`cursor-pointer ${lang === 'it' ? 'text-[#C5D82E] font-bold' : ''}`}
              >
                Italiano
              </button>
              <span>•</span>
              <button
                onClick={() => setLang('en')}
                className={`cursor-pointer ${lang === 'en' ? 'text-[#C5D82E] font-bold' : ''}`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* MODALE CODICE QR BIDONE */}
      {qrModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#132A21]/60 backdrop-blur-xs">
          <div className="bg-[#F6F5F0] text-[#132A21] rounded-3xl max-w-md w-full p-7 sm:p-8 border border-[#132A21]/15 shadow-xl relative">
            <button
              onClick={() => setQrModalOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#ECEAE2] flex items-center justify-center text-[#132A21] cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#2E5A44]/12 text-[#2E5A44]">
              <QrCode className="w-3.5 h-3.5" />
              {t.qrModal.badge}
            </span>

            {!qrUnlocked ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (qrEmail) setQrUnlocked(true);
                }}
                className="mt-4 space-y-4"
              >
                <h3
                  className="text-2xl font-semibold leading-snug"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {t.qrModal.title}
                </h3>
                <p className="text-sm text-[#132A21]/75 leading-relaxed">{t.qrModal.desc}</p>
                <input
                  type="email"
                  required
                  value={qrEmail}
                  onChange={(e) => setQrEmail(e.target.value)}
                  placeholder={t.qrModal.placeholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#ECEAE2] border border-[#132A21]/15 text-sm focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#132A21] text-[#F6F5F0] text-sm font-bold hover:bg-[#1E3F32] cursor-pointer"
                >
                  {t.qrModal.cta}
                </button>
              </form>
            ) : (
              <div className="mt-4 space-y-4 text-center py-2">
                <div className="w-12 h-12 rounded-full bg-[#C5D82E] text-[#132A21] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3
                  className="text-2xl font-semibold"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {t.qrModal.unlockedTitle}
                </h3>
                <p className="text-sm text-[#132A21]/75">{t.qrModal.unlockedDesc}</p>
                <div className="bg-[#ECEAE2] border border-dashed border-[#132A21]/30 rounded-2xl p-4 flex items-center justify-between">
                  <span className="font-mono font-extrabold text-lg tracking-wider text-[#132A21]">
                    LOOP50
                  </span>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText('LOOP50');
                      setPromoInput('LOOP50');
                      setQrCopied(true);
                      setTimeout(() => setQrCopied(false), 2000);
                    }}
                    className="px-4 py-2 rounded-full bg-[#132A21] text-[#F6F5F0] text-xs font-bold cursor-pointer"
                  >
                    {qrCopied ? t.qrModal.copiedBtn : t.qrModal.copyBtn}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CARRELLO SLIDE-OVER INTERATTIVO */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#132A21]/55 backdrop-blur-xs">
          <div className="bg-[#F6F5F0] text-[#132A21] w-full max-w-md h-full flex flex-col justify-between shadow-2xl border-l border-[#132A21]/10">
            <div className="p-6 border-b border-[#132A21]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#2E5A44]" />
                <h3
                  className="text-xl font-semibold"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  {checkoutStep === 'form' ? t.cart.checkoutTitle : t.cart.title}
                </h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-9 h-9 rounded-full bg-[#ECEAE2] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {cartDetails.items.length > 0 && checkoutStep !== 'confirmed' && (
              <div className="px-6 py-3.5 bg-[#ECEAE2]/75 border-b border-[#132A21]/10">
                <p className="text-xs font-semibold text-[#132A21] mb-2">
                  {cartDetails.isFreeShipping
                    ? t.cart.freeShipUnlocked
                    : t.cart.freeShipMissing.replace(
                        '{amount}',
                        formatPrice(cartDetails.missingForFreeShipping)
                      )}
                </p>
                <div className="w-full h-2 rounded-full bg-[#132A21]/10 overflow-hidden">
                  <div
                    className="h-full bg-[#2E5A44] transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (cartDetails.discountedSubtotal / 39) * 100)}%`
                    }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6">
              {checkoutStep === 'confirmed' ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-10">
                  <div className="w-14 h-14 rounded-full bg-[#2E5A44] text-[#F6F5F0] flex items-center justify-center">
                    <Check className="w-7 h-7" />
                  </div>
                  <h4
                    className="text-2xl font-semibold"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {t.cart.orderConfirmedTitle}
                  </h4>
                  <p className="text-sm text-[#132A21]/75 max-w-xs leading-relaxed">
                    {t.cart.orderConfirmedDesc}
                  </p>
                  <button
                    onClick={() => {
                      setCart([]);
                      setAppliedPromo(null);
                      setPromoMessage(null);
                      setCheckoutStep('cart');
                      setCartOpen(false);
                    }}
                    className="mt-4 px-6 py-3 rounded-full bg-[#132A21] text-[#F6F5F0] text-xs font-bold cursor-pointer"
                  >
                    {t.cart.emptyCta}
                  </button>
                </div>
              ) : checkoutStep === 'form' ? (
                <form
                  id="demo-checkout-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCheckoutStep('confirmed');
                  }}
                  className="space-y-4"
                >
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="text-xs font-bold text-[#2E5A44] underline cursor-pointer"
                  >
                    ← {t.cart.checkoutBack}
                  </button>
                  <h4 className="text-lg font-bold">{t.cart.checkoutTitle}</h4>
                  <div>
                    <label className="block text-xs font-bold mb-1">{t.cart.checkoutName} *</label>
                    <input
                      type="text"
                      required
                      value={checkoutData.name}
                      onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#ECEAE2] border border-[#132A21]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.cart.checkoutAddress} *
                    </label>
                    <input
                      type="text"
                      required
                      value={checkoutData.address}
                      onChange={(e) =>
                        setCheckoutData({ ...checkoutData, address: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#ECEAE2] border border-[#132A21]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {t.cart.checkoutEmail} *
                    </label>
                    <input
                      type="email"
                      required
                      value={checkoutData.email}
                      onChange={(e) => setCheckoutData({ ...checkoutData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#ECEAE2] border border-[#132A21]/15 text-sm"
                    />
                  </div>
                </form>
              ) : cartDetails.items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <p className="text-sm text-[#132A21]/65">{t.cart.empty}</p>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      scrollToSection('shop');
                    }}
                    className="px-6 py-3 rounded-full bg-[#132A21] text-[#F6F5F0] text-xs font-bold cursor-pointer"
                  >
                    {t.cart.emptyCta}
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {cartDetails.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 pb-4 border-b border-[#132A21]/10"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-[#132A21] leading-snug">
                          {item.name[lang]}
                        </p>
                        <p className="text-xs text-[#132A21]/65 mt-0.5">
                          {formatPrice(item.price)}
                        </p>
                        <div className="inline-flex items-center gap-3 mt-2.5 bg-[#ECEAE2] rounded-full px-2.5 py-1">
                          <button
                            onClick={() => handleUpdateQty(item.id, -1)}
                            className="p-0.5 text-[#132A21] cursor-pointer"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQty(item.id, 1)}
                            className="p-0.5 text-[#132A21] cursor-pointer"
                            aria-label="Increase"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-3">
                        <span className="text-sm font-bold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-[#132A21]/45 hover:text-[#D95D24] cursor-pointer"
                          aria-label="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <label className="block text-xs font-bold text-[#132A21]/75 mb-1.5">
                      {t.cart.promoLabel}
                    </label>
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="LOOP50"
                        className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#ECEAE2] border border-[#132A21]/15 text-xs font-mono uppercase focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 rounded-xl bg-[#132A21] text-[#F6F5F0] text-xs font-bold cursor-pointer"
                      >
                        {t.cart.promoApply}
                      </button>
                    </form>
                    {promoMessage && (
                      <p
                        className={`text-xs mt-2 leading-relaxed font-medium ${
                          promoMessage.type === 'success'
                            ? 'text-[#2E5A44]'
                            : promoMessage.type === 'warning'
                            ? 'text-[#D95D24]'
                            : 'text-red-600'
                        }`}
                      >
                        {promoMessage.text}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {cartDetails.items.length > 0 && checkoutStep !== 'confirmed' && (
              <div className="p-6 bg-[#ECEAE2] border-t border-[#132A21]/10 space-y-3">
                <div className="flex justify-between text-xs text-[#132A21]/75">
                  <span>{t.cart.subtotal}</span>
                  <span>{formatPrice(cartDetails.subtotal)}</span>
                </div>
                {cartDetails.discountAmount > 0 && (
                  <div className="flex justify-between text-xs font-bold text-[#2E5A44]">
                    <span>{t.cart.discount}</span>
                    <span>-{formatPrice(cartDetails.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-xs text-[#132A21]/75">
                  <span>{t.cart.shipping}</span>
                  <span>
                    {cartDetails.isFreeShipping
                      ? t.cart.shippingFree
                      : formatPrice(cartDetails.shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold pt-2 border-t border-[#132A21]/12">
                  <span>{t.cart.total}</span>
                  <span>{formatPrice(cartDetails.total)}</span>
                </div>

                {checkoutStep === 'cart' ? (
                  <button
                    onClick={() => setCheckoutStep('form')}
                    className="w-full py-3.5 rounded-full bg-[#132A21] text-[#F6F5F0] text-sm font-bold hover:bg-[#1E3F32] transition-colors cursor-pointer"
                  >
                    {t.cart.checkoutBtn}
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="demo-checkout-form"
                    className="w-full py-3.5 rounded-full bg-[#2E5A44] text-[#F6F5F0] text-sm font-bold hover:bg-[#244735] transition-colors cursor-pointer"
                  >
                    {t.cart.checkoutConfirm}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
