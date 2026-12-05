/**
 * Aimine Meddeb — Personal Research Portfolio
 * Multi-page hash-routed Editorial Lab architecture (Home, Projects, Background, Internship & CV)
 * with EN/FR localization, cropped PointACT HTML poster preview, and anti-spam email protection.
 */

const USER_CODES = [97, 105, 109, 105, 110, 101, 50, 56];
const HOST_CODES = [103, 109, 97, 105, 108];
const TLD_CODES = [99, 111, 109];
const GITHUB_URL = 'https://github.com/Squenger';
const LINKEDIN_URL = 'https://linkedin.com/in/aimine-meddeb-a2b352248/';

function decodeCodes(codes) {
  return String.fromCharCode(...codes);
}

function decodeEmail() {
  return (
    decodeCodes(USER_CODES) +
    String.fromCharCode(64) +
    decodeCodes(HOST_CODES) +
    String.fromCharCode(46) +
    decodeCodes(TLD_CODES)
  );
}

function getMaskedEmail() {
  return `${decodeCodes(USER_CODES)} [at] ${decodeCodes(HOST_CODES)} [dot] ${decodeCodes(TLD_CODES)}`;
}

function openGmailCompose() {
  const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(decodeEmail())}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

const ICONS = {
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18.34H5.67V9.76h2.67v8.58ZM7 8.58a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1Zm11.34 9.76h-2.67v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25h-2.67V9.76h2.56v1.17h.04c.36-.68 1.23-1.39 2.53-1.39 2.7 0 3.2 1.78 3.2 4.09v4.71Z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a9 9 0 0 0-2.85 17.54c.45.08.62-.2.62-.43v-1.52c-2.51.55-3.04-1.21-3.04-1.21-.41-1.04-1-1.32-1-1.32-.82-.56.06-.55.06-.55.9.06 1.38.93 1.38.93.8 1.38 2.11.98 2.63.75.08-.58.31-.98.57-1.2-2-.23-4.11-1-4.11-4.46 0-.99.35-1.79.93-2.42-.09-.23-.4-1.15.09-2.39 0 0 .76-.24 2.48.92a8.6 8.6 0 0 1 4.52 0c1.72-1.16 2.48-.92 2.48-.92.49 1.24.18 2.16.09 2.39.58.63.93 1.43.93 2.42 0 3.47-2.11 4.23-4.12 4.45.32.28.61.83.61 1.67v2.48c0 .24.16.52.62.43A9 9 0 0 0 12 3Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
};

const LOGOS = {
  uqtr: { src: 'assets/logos/uqtr.png', alt: 'UQTR' },
  valeo: { src: 'assets/logos/valeo.svg', alt: 'VALEO' },
  aurea: { src: 'assets/logos/aurea.svg', alt: 'Aurea Technology' },
  vitaim: { src: 'assets/logos/vitaim.png', alt: 'VITAIM', darkBg: true },
  parcdesloges: { src: 'assets/logos/parc-des-loges.png', alt: 'Lycée du Parc des Loges' },
  ens: { src: 'assets/logos/ens.png', alt: 'ENS Paris-Saclay' },
  upsaclay: { src: 'assets/logos/upsaclay.svg', alt: 'Université Paris-Saclay' },
  iogs: { src: 'assets/logos/iogs.svg', alt: "Institut d'Optique (IOGS)" },
  saintlouis: { src: 'assets/logos/saint-louis.png', alt: 'Lycée Saint-Louis' },
};

const DATA = {
  en: {
    pageTitle: 'Aimine Meddeb — Computer Vision, Robotics & LLMs',
    nav: {
      home: 'Home',
      projects: 'Projects',
      background: 'Background',
      cv: 'Internship & CV',
    },
    home: {
      name: 'Aimine Meddeb',
      affiliation: "Master 2 MVA · ENS Paris-Saclay · Institut d'Optique (IOGS)",
      bio:
        "Final-year student in the Master MVA program at ENS Paris-Saclay and engineering student at Institut d'Optique. My research focuses on Computer Vision, Multimodal Vision Transformers, 3D Robotics, and Large Language Models.",
      internshipNote:
        'Seeking a 4–6 month research internship starting in April in Computer Vision, Multimodal ViTs, or 3D Robotics (Paris, Switzerland, Europe).',
      ctaProjects: 'Explore Projects →',
      ctaCv: 'Internship & CV →',
      gmailAria: 'Write via Gmail',
      copyEmailAria: 'Copy personal email address',
      copiedToast: 'Email copied',
    },
    projects: {
      title: 'Projects',
      sub: 'Research reproductions, benchmarks, and personal implementations in 3D robotics, multimodal vision, and generative modeling.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'robotics', label: 'Robotics & 3D' },
        { id: 'vision', label: 'Vision' },
        { id: 'nlp', label: 'NLP' },
      ],
      items: [
        {
          year: '2026',
          category: 'robotics',
          catLabel: 'Robotics & 3D',
          venue: 'Inria · RSS 2026',
          title: 'PointACT — 3D-Aware Vision-Language-Action Policy',
          desc:
            'Reproduction, experimental study, and extensions (Window Language Pooling, Gated 3D Grounding, test-time recovery) of a dual-system 3D VLA policy on LIBERO and RLBench.',
          poster: {
            url: 'posters/pointact/index.html',
            thumb: 'assets/poster/pointact-poster-thumb.webp',
            alt: 'Cropped preview of the PointACT research poster',
            label: 'Full poster (HTML) ↗',
          },
          links: [
            { label: 'Poster (HTML) ↗', url: 'posters/pointact/index.html', sameTab: true },
            { label: 'Paper (arXiv)', url: 'https://arxiv.org/abs/2605.21414' },
            { label: 'Code (GitHub)', url: 'https://github.com/Squenger/robot-PointAct' },
          ],
        },
        {
          year: '2025 – 2026',
          category: 'vision',
          catLabel: 'Vision & Multimodal',
          venue: 'NeurIPS 2025 · Datasets & Benchmarks',
          title: 'EgoBlind — Egocentric Visual Assistance for the Blind',
          desc:
            'Research study centered on the first egocentric VideoQA benchmark collected from blind and visually impaired users (1,392 videos, 5,311 questions), evaluating current MLLMs (~60%) against human performance (87.4%).',
          links: [
            { label: 'Paper (arXiv)', url: 'https://arxiv.org/abs/2503.08221' },
          ],
        },
        {
          year: '2026',
          category: 'nlp',
          catLabel: 'NLP & Generative',
          venue: null,
          title: 'AI-Driven Music Generator',
          desc:
            'Generative MIDI Transformer aligned via Direct Preference Optimization (DPO), repurposing a pre-trained MidiBert network into a reward-based music judge.',
          links: [
            { label: 'Music Model', url: 'https://github.com/Squenger/Music_Generation_Transformers' },
            { label: 'MidiBert Judge', url: 'https://github.com/Squenger/converting-MidiBERT-into-a-Judge' },
          ],
        },
        {
          year: '2026',
          category: 'vision',
          catLabel: 'Vision & Multimodal',
          venue: null,
          title: 'Deep Learning Facial Recognition System',
          desc:
            'End-to-end computer vision pipeline built with Convolutional Neural Networks and Triplet Loss, reaching 90% accuracy on facial embeddings for automated photo tagging.',
          links: [
            {
              label: 'Recognition System',
              url: 'https://github.com/Squenger/PAI_2025_Leonard_Aimine_Reconnaissance_faciale_automatisee',
            },
            {
              label: 'DL Model',
              url: 'https://github.com/Squenger/Face_recognition_Deep_Learning_triplet_loss',
            },
          ],
        },
        {
          year: '2026',
          category: 'nlp',
          catLabel: 'NLP & Generative',
          venue: null,
          title: 'Generative Literary Style Transfer',
          desc:
            'Decoder-only Transformer for stylistic text generation, trained on classical French poetry and Shakespearean plays to capture rhythmic meters and linguistic patterns.',
          links: [
            { label: 'Poem Generator', url: 'https://github.com/Squenger/French-poem-generator' },
          ],
        },
      ],
    },
    background: {
      title: 'Background',
      sub: 'Research and industrial experience in 3D deep learning, computer vision, and photonics alongside applied mathematics training.',
      cvLink: 'Internship & CV →',
      expHeading: 'Experience',
      eduHeading: 'Education',
      skillsHeading: 'Skills & Languages',
      experience: [
        {
          brand: 'uqtr',
          role: 'Research Internship',
          org: 'UQTR',
          period: 'Mar – Aug 2026',
          desc: 'Near real-time 3D reconstruction using deep learning for micro-CT integration into a 3D printing digital twin.',
        },
        {
          brand: 'valeo',
          role: 'Industrial Computer Vision',
          org: 'VALEO',
          period: 'Jan – Mar 2026',
          desc: 'Automated image registration and centering pipeline (ORB, RANSAC) for car logo quality control (< 0.5% error).',
        },
        {
          brand: 'aurea',
          role: 'Photonics Internship',
          org: 'Aurea Technology',
          period: 'May – Aug 2025',
          desc: 'Entangled photon source for satellite quantum communications (ESA TeQuantS); EDFA amplification achieving 10 dB gain.',
        },
        {
          brand: 'vitaim',
          role: 'Technical Co-founder',
          org: 'VITAIM',
          period: 'Sept 2024 – Jul 2025',
          desc: 'Technical lead in post-quantum cryptography (PQC); winner of the Paris-Saclay Entrepreneurship Pitch Competition.',
        },
        {
          brand: 'parcdesloges',
          role: 'Mathematics Oral Examiner (Colleur)',
          org: 'Lycée du Parc des Loges',
          period: 'Sept 2024 – Jun 2025',
          desc: 'Oral mathematics examiner for preparatory engineering classes (CPGE PSI).',
        },
      ],
      education: [
        {
          brand: 'ens',
          degree: 'Master 2 MVA',
          org: 'ENS Paris-Saclay',
          period: '2026 – present',
          desc: 'Applied Mathematics focusing on Machine Learning, Computer Vision, and AI.',
          courses:
            'Courses: Computer Vision · Deep Learning · Robotics · Foundations of LLMs · Advanced Text & Graph Learning · Optimization · Time Series · Computational Statistics',
        },
        {
          brand: 'upsaclay',
          degree: 'Master ATSI',
          org: 'Université Paris-Saclay',
          period: '2024 – 2026',
          desc: 'Computer Vision, Deep Learning architectures, and Applied Optimization.',
          courses: null,
        },
        {
          brand: 'iogs',
          degree: "Engineering Degree (Diplôme d'Ingénieur)",
          org: "Institut d'Optique (IOGS)",
          period: '2023 – 2026',
          desc: 'Mathematical modeling, Image Processing, Quantum Physics. GPA: 4/4.',
          courses: null,
        },
        {
          brand: 'upsaclay',
          degree: "Bachelor's in Mathematics",
          org: 'Université Paris-Saclay',
          period: '2023 – 2024',
          desc: null,
          courses: null,
        },
        {
          brand: 'saintlouis',
          degree: 'CPGE MPSI / MP*',
          org: 'Lycée Saint-Louis, Paris',
          period: '2021 – 2023',
          desc: null,
          courses: null,
        },
      ],
      skills: [
        { label: 'Machine Learning & AI', val: 'LLMs, MLLMs, Multimodal ViTs, DPO, Generative AI, PyTorch, Scikit-learn' },
        { label: 'Computer Vision & 3D', val: '3D Point Clouds, Volumetric Reconstruction, Image Registration, OpenCV' },
        { label: 'Robotics & Optimization', val: 'VLA Policies, Control Systems, Mathematical Modeling, Time Series, LaTeX' },
        { label: 'Languages', val: 'French (Native), English (TOEIC C1), German (Beginner)' },
      ],
    },
    cv: {
      title: 'Internship & CV',
      sub: 'Seeking a 4 to 6 month research internship starting from April in Computer Vision, Multimodal Vision Transformers, or 3D Robotics.',
      criteria: [
        { label: 'Research Focus', val: 'Computer Vision · Multimodal Vision Transformers · 3D Robotics' },
        { label: 'Duration', val: '4 to 6 months starting from April' },
        { label: 'Preferred Locations', val: 'Paris, Zurich, Lausanne, Geneva, Berlin, London, Barcelona' },
        { label: 'Program', val: "Master 2 MVA — ENS Paris-Saclay · Institut d'Optique (IOGS)" },
      ],
      cvTitle: 'Curriculum Vitae',
      downloadBtn: 'Download CV (PDF)',
      openBtn: 'Open in New Tab ↗',
      fallbackText: 'Your browser cannot display the PDF inline. You can open or download it using the buttons above.',
    },
    footer: {
      left: 'Aimine Meddeb · Master MVA, ENS Paris-Saclay',
      cv: 'CV (PDF)',
    },
  },

  fr: {
    pageTitle: 'Aimine Meddeb — Vision par Ordinateur, Robotique & LLM',
    nav: {
      home: 'Accueil',
      projects: 'Projets',
      background: 'Parcours',
      cv: 'Stage & CV',
    },
    home: {
      name: 'Aimine Meddeb',
      affiliation: "Master 2 MVA · ENS Paris-Saclay · Institut d'Optique (IOGS)",
      bio:
        "Étudiant en dernière année du Master MVA à l'ENS Paris-Saclay et élève-ingénieur à l'Institut d'Optique. Mes travaux portent sur la Vision par Ordinateur, les Multimodal Vision Transformers, la Robotique 3D et les LLM.",
      internshipNote:
        "Recherche un stage de recherche de 4 à 6 mois à partir d'avril en Vision par Ordinateur, ViT Multimodaux ou Robotique 3D (Paris, Suisse, Europe).",
      ctaProjects: 'Voir les projets →',
      ctaCv: 'Stage & CV →',
      gmailAria: 'Écrire via Gmail',
      copyEmailAria: "Copier l'adresse email personnelle",
      copiedToast: 'Email copié',
    },
    projects: {
      title: 'Projets',
      sub: 'Reproductions de papiers de recherche, benchmarks et implémentations en robotique 3D, vision multimodale et IA générative.',
      filters: [
        { id: 'all', label: 'Tous' },
        { id: 'robotics', label: 'Robotique & 3D' },
        { id: 'vision', label: 'Vision' },
        { id: 'nlp', label: 'NLP' },
      ],
      items: [
        {
          year: '2026',
          category: 'robotics',
          catLabel: 'Robotique & 3D',
          venue: 'Inria · RSS 2026',
          title: 'PointACT — Politique Vision-Langage-Action 3D',
          desc:
            "Reproduction, étude expérimentale et extensions (Window Language Pooling, ancrage 3D par portes, récupération en temps réel) d'une politique VLA 3D sur LIBERO et RLBench.",
          poster: {
            url: 'posters/pointact/index.html',
            thumb: 'assets/poster/pointact-poster-thumb.webp',
            alt: 'Aperçu recadré du poster de recherche PointACT',
            label: 'Poster complet (HTML) ↗',
          },
          links: [
            { label: 'Poster (HTML) ↗', url: 'posters/pointact/index.html', sameTab: true },
            { label: 'Article (arXiv)', url: 'https://arxiv.org/abs/2605.21414' },
            { label: 'Code (GitHub)', url: 'https://github.com/Squenger/robot-PointAct' },
          ],
        },
        {
          year: '2025 – 2026',
          category: 'vision',
          catLabel: 'Vision & Multimodal',
          venue: 'NeurIPS 2025 · Datasets & Benchmarks',
          title: 'EgoBlind — Assistance Visuelle Égocentrique',
          desc:
            'Étude autour du premier benchmark VideoQA égocentrique collecté auprès de personnes aveugles et malvoyantes (1 392 vidéos, 5 311 questions), évaluant les MLLM (~60 %) face aux humains (87,4 %).',
          links: [
            { label: 'Article (arXiv)', url: 'https://arxiv.org/abs/2503.08221' },
          ],
        },
        {
          year: '2026',
          category: 'nlp',
          catLabel: 'NLP & Génératif',
          venue: null,
          title: 'AI-Driven Music Generator',
          desc:
            'Modèle génératif MIDI basé sur Transformer aligné par Direct Preference Optimization (DPO), avec un réseau MidiBert pré-entraîné reconverti en juge musical.',
          links: [
            { label: 'Music Model', url: 'https://github.com/Squenger/Music_Generation_Transformers' },
            { label: 'MidiBert Judge', url: 'https://github.com/Squenger/converting-MidiBERT-into-a-Judge' },
          ],
        },
        {
          year: '2026',
          category: 'vision',
          catLabel: 'Vision & Multimodal',
          venue: null,
          title: 'Deep Learning Facial Recognition System',
          desc:
            "Pipeline de vision de bout en bout par CNN et Triplet Loss atteignant 90 % de précision pour l'apprentissage d'embeddings faciaux.",
          links: [
            {
              label: 'Système',
              url: 'https://github.com/Squenger/PAI_2025_Leonard_Aimine_Reconnaissance_faciale_automatisee',
            },
            {
              label: 'Modèle DL',
              url: 'https://github.com/Squenger/Face_recognition_Deep_Learning_triplet_loss',
            },
          ],
        },
        {
          year: '2026',
          category: 'nlp',
          catLabel: 'NLP & Génératif',
          venue: null,
          title: 'Generative Literary Style Transfer',
          desc:
            'Transformer Decoder-only pour la génération stylistique, entraîné sur la poésie classique française et le théâtre shakespearien.',
          links: [
            { label: 'Poem Generator', url: 'https://github.com/Squenger/French-poem-generator' },
          ],
        },
      ],
    },
    background: {
      title: 'Parcours',
      sub: 'Expériences de recherche et industrielles en deep learning 3D, vision par ordinateur et photonique, et formation en mathématiques appliquées.',
      cvLink: 'Stage & CV →',
      expHeading: 'Expériences',
      eduHeading: 'Formation',
      skillsHeading: 'Compétences & Langues',
      experience: [
        {
          brand: 'uqtr',
          role: 'Stage de Recherche',
          org: 'UQTR',
          period: 'Mars – Août 2026',
          desc: "Reconstruction 3D quasi temps réel par deep learning pour l'intégration micro-CT dans un jumeau numérique d'impression 3D.",
        },
        {
          brand: 'valeo',
          role: 'Vision Industrielle',
          org: 'VALEO',
          period: 'Janv. – Mars 2026',
          desc: "Pipeline de recalage et centrage automatisé d'images (ORB, RANSAC) pour le contrôle qualité de logos automobiles (< 0,5 % d'erreur).",
        },
        {
          brand: 'aurea',
          role: 'Stage Photonique',
          org: 'Aurea Technology',
          period: 'Mai – Août 2025',
          desc: 'Source de photons intriqués pour les communications quantiques par satellite (ESA TeQuantS) ; amplification EDFA à 10 dB.',
        },
        {
          brand: 'vitaim',
          role: 'Co-fondateur Technique',
          org: 'VITAIM',
          period: 'Sept. 2024 – Juil. 2025',
          desc: 'Direction technique en cryptographie post-quantique (PQC) ; lauréat du concours pitch Paris-Saclay.',
        },
        {
          brand: 'parcdesloges',
          role: 'Colleur en Mathématiques',
          org: 'Lycée du Parc des Loges',
          period: 'Sept. 2024 – Juin 2025',
          desc: 'Examinateur oral de mathématiques en classes préparatoires scientifiques (CPGE PSI).',
        },
      ],
      education: [
        {
          brand: 'ens',
          degree: 'Master 2 MVA',
          org: 'ENS Paris-Saclay',
          period: '2026 – présent',
          desc: "Mathématiques Appliquées orientées Machine Learning, Vision par Ordinateur et IA.",
          courses:
            'Cours : Computer Vision · Deep Learning · Robotics · Foundations of LLMs · Advanced Text & Graph Learning · Optimization · Time Series · Computational Statistics',
        },
        {
          brand: 'upsaclay',
          degree: 'Master ATSI',
          org: 'Université Paris-Saclay',
          period: '2024 – 2026',
          desc: 'Vision par ordinateur, architectures Deep Learning et optimisation appliquée.',
          courses: null,
        },
        {
          brand: 'iogs',
          degree: "Diplôme d'Ingénieur",
          org: "Institut d'Optique (IOGS)",
          period: '2023 – 2026',
          desc: "Modélisation mathématique, traitement d'images et physique quantique. GPA : 4/4.",
          courses: null,
        },
        {
          brand: 'upsaclay',
          degree: 'Licence de Mathématiques',
          org: 'Université Paris-Saclay',
          period: '2023 – 2024',
          desc: null,
          courses: null,
        },
        {
          brand: 'saintlouis',
          degree: 'CPGE MPSI / MP*',
          org: 'Lycée Saint-Louis, Paris',
          period: '2021 – 2023',
          desc: null,
          courses: null,
        },
      ],
      skills: [
        { label: 'Machine Learning & IA', val: 'LLM, MLLM, ViT Multimodaux, DPO, IA Générative, PyTorch, Scikit-learn' },
        { label: 'Vision & 3D', val: "Nuages de Points 3D, Reconstruction Volumétrique, Recalage d'Images, OpenCV" },
        { label: 'Robotique & Optimisation', val: 'Politiques VLA, Contrôle, Modélisation Mathématique, Séries Temporelles, LaTeX' },
        { label: 'Langues', val: 'Français (Natif), Anglais (TOEIC C1), Allemand (Débutant)' },
      ],
    },
    cv: {
      title: 'Stage & CV',
      sub: "À la recherche d'un stage de recherche de 4 à 6 mois à partir d'avril en Vision par Ordinateur, Multimodal Vision Transformers ou Robotique 3D.",
      criteria: [
        { label: 'Domaines', val: 'Vision par ordinateur · Multimodal Vision Transformers · Robotique 3D' },
        { label: 'Durée', val: "4 à 6 mois à partir d'avril" },
        { label: 'Lieux souhaités', val: 'Paris, Zurich, Lausanne, Genève, Berlin, Londres, Barcelone' },
        { label: 'Formation', val: "Master 2 MVA — ENS Paris-Saclay · Institut d'Optique (IOGS)" },
      ],
      cvTitle: 'Curriculum Vitae',
      downloadBtn: 'Télécharger le CV (PDF)',
      openBtn: 'Ouvrir dans un onglet ↗',
      fallbackText: "Votre navigateur ne peut pas afficher le PDF directement. Vous pouvez l'ouvrir ou le télécharger avec les boutons ci-dessus.",
    },
    footer: {
      left: 'Aimine Meddeb · Master MVA, ENS Paris-Saclay',
      cv: 'CV (PDF)',
    },
  },
};

function safeGetStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function safeSetStorage(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch (e) {
    // Ignore storage errors in restricted contexts
  }
}

const VALID_ROUTES = ['home', 'projects', 'background', 'cv'];
const ROUTE_ALIASES = {
  internship: 'cv',
  stage: 'cv',
  about: 'background',
  parcours: 'background',
  projets: 'projects',
};

let currentRoute = 'home';
let currentLang = safeGetStorage('aimine-lang') === 'fr' ? 'fr' : 'en';
let currentFilter = 'all';

function normalizeRoute(raw) {
  const clean = (raw || '').replace('#', '').trim().toLowerCase();
  const mapped = ROUTE_ALIASES[clean] || clean;
  return VALID_ROUTES.includes(mapped) ? mapped : 'home';
}

function getRouteFromHash() {
  try {
    return normalizeRoute(window.location.hash);
  } catch (e) {
    return 'home';
  }
}

function navigateTo(route, event) {
  if (event) event.preventDefault();
  const target = normalizeRoute(route);
  currentRoute = target;
  try {
    if (window.location.hash !== '#' + target) {
      window.history.pushState({ route: target }, '', '#' + target);
    }
  } catch (e) {
    // Sandboxed environments without history access
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderApp();
}

function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'fr') return;
  currentLang = lang;
  safeSetStorage('aimine-lang', currentLang);
  renderApp();
}

function setProjectFilter(filterId) {
  currentFilter = filterId;
  renderProjectsList();
  updateFilterTabs();
}

function updateHeaderAndFooter() {
  const t = DATA[currentLang];
  document.documentElement.lang = currentLang;
  document.title = t.pageTitle;

  document.querySelectorAll('.nav-link').forEach((el) => {
    const r = el.getAttribute('data-route');
    if (t.nav[r]) el.textContent = t.nav[r];
    el.classList.toggle('is-active', r === currentRoute);
  });

  const btnEn = document.getElementById('lang-en');
  const btnFr = document.getElementById('lang-fr');
  if (btnEn) btnEn.classList.toggle('is-active', currentLang === 'en');
  if (btnFr) btnFr.classList.toggle('is-active', currentLang === 'fr');

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="footer-inner">
        <span>${t.footer.left}</span>
        <div class="footer-links">
          <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="${LINKEDIN_URL}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#cv" onclick="navigateTo('cv', event)">${t.footer.cv}</a>
        </div>
      </div>
    `;
  }
}

function renderHomePage() {
  const h = DATA[currentLang].home;
  const maskedEmail = getMaskedEmail();

  return `
    <section class="hero--standalone">
      <div>
        <h1 class="hero-name">${h.name}</h1>
        <p class="hero-aff">${h.affiliation}</p>
        <p class="hero-bio">${h.bio}</p>
        <p class="hero-note">${h.internshipNote}</p>
        <div class="hero-actions">
          <a href="#projects" onclick="navigateTo('projects', event)" class="hero-action-link hero-action-link--accent">${h.ctaProjects}</a>
          <a href="#cv" onclick="navigateTo('cv', event)" class="hero-action-link">${h.ctaCv}</a>
        </div>
      </div>

      <div class="hero-profile">
        <img src="assets/photo.png" alt="${h.name}" class="hero-portrait" />
        <div class="hero-profile-links">
          <a href="${LINKEDIN_URL}" target="_blank" rel="noopener noreferrer" class="profile-link">
            ${ICONS.linkedin}<span>LinkedIn</span>
          </a>
          <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer" class="profile-link">
            ${ICONS.github}<span>GitHub</span>
          </a>
          <button type="button" onclick="openGmailCompose()" class="profile-link" aria-label="${h.gmailAria}">
            ${ICONS.mail}<span>Gmail</span>
          </button>
        </div>
        <button
          type="button"
          id="copy-email-btn"
          onclick="copyEmail()"
          class="hero-email-copy"
          aria-label="${h.copyEmailAria}"
          title="${h.copyEmailAria}"
        >
          <span>${maskedEmail}</span>
          <span id="copy-email-icon">${ICONS.copy}</span>
        </button>
      </div>
    </section>
  `;
}

function renderProjectLinks(links) {
  return links
    .map((l) => {
      const target = l.sameTab ? '' : 'target="_blank" rel="noopener noreferrer"';
      return `<a href="${l.url}" ${target}>${l.label}</a>`;
    })
    .join('');
}

function renderProjectItem(item) {
  const linksHtml = renderProjectLinks(item.links);

  if (item.poster) {
    return `
      <article class="project-featured-row">
        <a href="${item.poster.url}" class="poster-crop-link" title="${item.poster.label}">
          <img src="${item.poster.thumb}" alt="${item.poster.alt}" class="poster-crop-img" />
          <div class="poster-crop-fade">
            <span class="poster-crop-label">${item.poster.label}</span>
          </div>
        </a>
        <div>
          <div class="project-row-top">
            <h2 class="project-title"><a href="${item.poster.url}">${item.title}</a></h2>
            <span class="project-meta">${item.year} · ${item.catLabel}</span>
          </div>
          ${item.venue ? `<p class="project-venue">${item.venue}</p>` : ''}
          <p class="project-desc">${item.desc}</p>
          <div class="project-links">${linksHtml}</div>
        </div>
      </article>
    `;
  }

  return `
    <article class="project-item-row">
      <div class="project-row-top">
        <h2 class="project-title">${item.title}</h2>
        <span class="project-meta">${item.year} · ${item.catLabel}</span>
      </div>
      ${item.venue ? `<p class="project-venue">${item.venue}</p>` : ''}
      <p class="project-desc">${item.desc}</p>
      <div class="project-links">${linksHtml}</div>
    </article>
  `;
}

function updateFilterTabs() {
  document.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.filter === currentFilter);
  });
}

function renderProjectsList() {
  const container = document.getElementById('project-stream');
  if (!container) return;
  const items = DATA[currentLang].projects.items;
  const filtered = items.filter((item) => currentFilter === 'all' || item.category === currentFilter);
  container.innerHTML = filtered.map(renderProjectItem).join('');
}

function renderProjectsPage() {
  const p = DATA[currentLang].projects;
  const tabsHtml = p.filters
    .map(
      (f) => `
      <button
        type="button"
        data-filter="${f.id}"
        onclick="setProjectFilter('${f.id}')"
        class="filter-tab ${f.id === currentFilter ? 'is-active' : ''}"
      >
        ${f.label}
      </button>
    `
    )
    .join('');

  const filtered = p.items.filter((item) => currentFilter === 'all' || item.category === currentFilter);

  return `
    <header class="page-head">
      <h1 class="page-title">${p.title}</h1>
      <p class="page-sub">${p.sub}</p>
    </header>
    <div class="projects-toolbar">
      <div class="filter-tabs" role="tablist">${tabsHtml}</div>
    </div>
    <div id="project-stream" class="project-stream">
      ${filtered.map(renderProjectItem).join('')}
    </div>
  `;
}

function renderOrgLogo(key) {
  const logo = LOGOS[key];
  if (!logo) return '';
  const extraClass = logo.darkBg ? ' entry-logo--dark' : '';
  return `
    <div class="entry-logo${extraClass}">
      <img src="${logo.src}" alt="${logo.alt}" class="entry-logo-img" loading="lazy" />
    </div>
  `;
}

function renderBackgroundPage() {
  const b = DATA[currentLang].background;

  const expHtml = b.experience
    .map(
      (e) => `
      <div class="entry-row">
        ${renderOrgLogo(e.brand)}
        <div class="entry-body">
          <div class="entry-top">
            <div class="entry-heading">${e.role} · <span class="org">${e.org}</span></div>
            <div class="entry-period">${e.period}</div>
          </div>
          <p class="entry-desc">${e.desc}</p>
        </div>
      </div>
    `
    )
    .join('');

  const eduHtml = b.education
    .map(
      (e) => `
      <div class="entry-row">
        ${renderOrgLogo(e.brand)}
        <div class="entry-body">
          <div class="entry-top">
            <div class="entry-heading">${e.degree} · <span class="org">${e.org}</span></div>
            <div class="entry-period">${e.period}</div>
          </div>
          ${e.desc ? `<p class="entry-desc">${e.desc}</p>` : ''}
          ${e.courses ? `<p class="entry-courses">${e.courses}</p>` : ''}
        </div>
      </div>
    `
    )
    .join('');

  const skillsHtml = b.skills
    .map(
      (s) => `
      <div class="skill-row">
        <div class="skill-label">${s.label}</div>
        <div class="skill-val">${s.val}</div>
      </div>
    `
    )
    .join('');

  return `
    <header class="page-head">
      <div class="page-head-row">
        <h1 class="page-title">${b.title}</h1>
        <a href="#cv" onclick="navigateTo('cv', event)" class="page-head-link">${b.cvLink}</a>
      </div>
      <p class="page-sub">${b.sub}</p>
    </header>

    <section>
      <h2 class="subhead">${b.expHeading}</h2>
      <div class="entry-list">${expHtml}</div>

      <h2 class="subhead subhead--spaced">${b.eduHeading}</h2>
      <div class="entry-list">${eduHtml}</div>

      <h2 class="subhead subhead--spaced">${b.skillsHeading}</h2>
      <div class="skills-list">${skillsHtml}</div>
    </section>
  `;
}

function renderCvPage() {
  const c = DATA[currentLang].cv;

  const criteriaHtml = c.criteria
    .map(
      (row) => `
      <div class="skill-row">
        <div class="skill-label">${row.label}</div>
        <div class="skill-val">${row.val}</div>
      </div>
    `
    )
    .join('');

  return `
    <header class="page-head">
      <h1 class="page-title">${c.title}</h1>
      <p class="page-sub">${c.sub}</p>
    </header>

    <section>
      <div class="skills-list">${criteriaHtml}</div>

      <div class="cv-head">
        <h2 class="cv-title">${c.cvTitle}</h2>
        <div class="cv-actions">
          <a href="cv.pdf" download class="btn-cv-download">
            ${ICONS.download}<span>${c.downloadBtn}</span>
          </a>
          <a href="cv.pdf" target="_blank" rel="noopener noreferrer" class="cv-open-link">${c.openBtn}</a>
        </div>
      </div>

      <div class="cv-frame-wrap">
        <object data="cv.pdf#view=FitH" type="application/pdf" class="cv-viewer">
          <div class="cv-fallback">
            <p>${c.fallbackText}</p>
          </div>
        </object>
      </div>
    </section>
  `;
}

function renderApp() {
  updateHeaderAndFooter();
  const main = document.getElementById('app-view');
  if (!main) return;

  main.classList.toggle('main--home', currentRoute === 'home');

  switch (currentRoute) {
    case 'projects':
      main.innerHTML = renderProjectsPage();
      break;
    case 'background':
      main.innerHTML = renderBackgroundPage();
      break;
    case 'cv':
      main.innerHTML = renderCvPage();
      break;
    case 'home':
    default:
      main.innerHTML = renderHomePage();
      break;
  }
}

let copyIconTimer;
function markEmailCopied() {
  const btn = document.getElementById('copy-email-btn');
  const icon = document.getElementById('copy-email-icon');
  if (btn && icon) {
    btn.classList.add('is-copied');
    icon.innerHTML = ICONS.check;
    clearTimeout(copyIconTimer);
    copyIconTimer = setTimeout(() => {
      btn.classList.remove('is-copied');
      icon.innerHTML = ICONS.copy;
    }, 1800);
  }
  showToast(DATA[currentLang].home.copiedToast);
}

function copyEmail() {
  const email = decodeEmail();
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(email)
      .then(markEmailCopied)
      .catch(() => fallbackCopy(email));
  } else {
    fallbackCopy(email);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    markEmailCopied();
  } catch (err) {
    console.error('Copy failed', err);
  }
  document.body.removeChild(textarea);
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

window.addEventListener('hashchange', () => {
  currentRoute = getRouteFromHash();
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderApp();
});

window.addEventListener('popstate', () => {
  currentRoute = getRouteFromHash();
  renderApp();
});

function initApp() {
  currentRoute = getRouteFromHash();
  renderApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
