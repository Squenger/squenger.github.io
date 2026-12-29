/**
 * Aimine Meddeb — Site Content & Shared Helpers
 * Loaded before portrait.js, optics-bench.js, and app.js as a plain script.
 * Exposes window.SITE_DATA.
 */

(function () {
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
    arrowLeft: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  };

  const LOGOS = {
    ora: { src: 'assets/logos/ora.png', alt: 'ORA Robotics', blackBg: true },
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

  const en = {
    pageTitle: 'Aimine Meddeb — Computer Vision, 3D Robotics & Multimodal AI',
    nav: {
      home: 'Home',
      experience: 'Experience',
      education: 'Education',
      projects: 'Projects',
      cv: 'CV',
    },
    controls: {
      pauseLabel: 'Pause',
      playLabel: 'Play',
      animAriaPause: 'Pause optical bench animation',
      animAriaPlay: 'Play optical bench animation',
      backHomeText: 'Home',
    },
    home: {
      kicker: 'IOGS · ENS PARIS-SACLAY · MVA',
      name: 'Aimine Meddeb',
      subtitle: 'Computer Vision, 3D Robotics & Multimodal AI',
      bio:
        "Final-year Master 2 MVA student at ENS Paris-Saclay and engineering student at Institut d'Optique (IOGS). Incoming robotics research intern at ORA Robotics starting April 2027, focusing on physical AI and Vision-Language-Action models. My research bridges Computer Vision, Multimodal Vision Transformers, 3D Robotics, and Large Language Models.",
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      gmailLabel: 'Gmail',
      cvLabel: 'CV (PDF)',
      gmailAria: 'Write via Gmail',
      copyEmailAria: 'Copy personal email address',
      copiedToast: 'Email copied',
      sections: {
        experience: {
          title: 'Experience',
          coord: '01',
          moreLabel: 'All experiences (6) →',
        },
        education: {
          title: 'Education',
          coord: '02',
          moreLabel: 'Full education & skills →',
        },
        projects: {
          title: 'Projects',
          coord: '03',
          moreLabel: 'All projects (5) →',
        },
      },
    },
    experience: {
      title: 'Experience',
      sub: 'Research and industrial experience across physical AI, 3D deep learning, computer vision, photonics, and applied mathematics.',
      cvLink: 'Curriculum Vitae →',
      items: [
        {
          brand: 'ora',
          featured: true,
          role: 'Robotics Research Internship',
          org: 'ORA Robotics',
          period: 'Starting Apr 2027',
          desc: 'Physical AI and Vision-Language-Action (VLA) models for industrial robotic manipulation in Paris.',
        },
        {
          brand: 'uqtr',
          featured: true,
          role: 'Research Internship',
          org: 'UQTR',
          period: 'Mar – Aug 2026',
          desc:
            'Near real-time 3D reconstruction using deep learning for micro-CT integration into a 3D printing digital twin. Engineered mathematical transformations for cross-modal data correlation and designed a generative neural network architecture for high-resolution volumetric data.',
        },
        {
          brand: 'valeo',
          role: 'Industrial Computer Vision',
          org: 'VALEO',
          period: 'Jan – Mar 2026',
          desc:
            'Automated image registration and centering pipeline (ORB, RANSAC) optimized for industrial-scale quality control of car logos (< 0.5% error).',
        },
        {
          brand: 'aurea',
          role: 'Photonics Internship',
          org: 'Aurea Technology',
          period: 'May – Aug 2025',
          desc:
            'Entangled photon source for satellite quantum communications (ESA TeQuantS); EDFA amplification achieving 10 dB gain.',
        },
        {
          brand: 'vitaim',
          role: 'Technical Co-founder',
          org: 'VITAIM',
          period: 'Sept 2024 – Jul 2025',
          desc:
            'Technical lead in post-quantum cryptography (PQC); winner of the Paris-Saclay Entrepreneurship Pitch Competition.',
        },
        {
          brand: 'parcdesloges',
          role: 'Mathematics Oral Examiner (Colleur)',
          org: 'Lycée du Parc des Loges',
          period: 'Sept 2024 – Jun 2025',
          desc: 'Oral mathematics examiner for preparatory engineering classes (CPGE PSI).',
        },
      ],
    },
    education: {
      title: 'Education',
      sub: 'Applied mathematics, computer vision, optics, and robotics training alongside core technical skills.',
      cvLink: 'Curriculum Vitae →',
      eduHeading: 'Academic Path',
      skillsHeading: 'Skills & Languages',
      items: [
        {
          brand: 'ens',
          featured: true,
          degree: 'Master 2 MVA',
          org: 'ENS Paris-Saclay',
          period: '2026 – present',
          desc: 'Applied Mathematics focusing on Machine Learning, Computer Vision, Robotics, and LLMs.',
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
          desc: 'Analysis, algebra, and probability.',
          courses: null,
        },
        {
          brand: 'saintlouis',
          degree: 'CPGE MPSI / MP*',
          org: 'Lycée Saint-Louis, Paris',
          period: '2021 – 2023',
          desc: 'Intensive preparatory classes in Mathematics and Computer Science.',
          courses: null,
        },
      ],
      skills: [
        {
          label: 'Machine Learning & AI',
          val: 'LLMs, MLLMs, Multimodal ViTs, DPO, Generative AI, Sequence Modeling, PyTorch, Scikit-learn',
        },
        {
          label: 'Computer Vision & 3D',
          val: '3D Point Clouds, Volumetric Reconstruction, Image Registration, OpenCV',
        },
        {
          label: 'Robotics & Optimization',
          val: 'VLA Policies, Control Systems, Mathematical Modeling, Time Series, Git, LaTeX',
        },
        {
          label: 'Languages',
          val: 'French (Native), English (TOEIC C1), German (Beginner)',
        },
      ],
    },
    projects: {
      title: 'Projects',
      sub: 'Research reproductions, benchmarks, and implementations in 3D robotics, multimodal vision, and generative modeling.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'robotics', label: 'Robotics & 3D' },
        { id: 'vision', label: 'Vision' },
        { id: 'nlp', label: 'NLP' },
      ],
      items: [
        {
          featured: true,
          year: '2026',
          category: 'robotics',
          catLabel: 'Robotics & 3D',
          venue: 'Inria · RSS 2026',
          title: 'PointACT — 3D-Aware Vision-Language-Action Policy',
          desc:
            'Reproduction, experimental analysis, and architectural extensions of PointACT, a dual-system 3D VLA coupling a frozen Qwen2.5-VL-3B backbone with a multi-scale PTv3 point-action expert via bottleneck window self-attention on LIBERO and RLBench.',
          details: [
            'Original architecture: frozen 2D VLM guides a ~300M 5-stage PTv3 3D expert (4096 → 16 pts) with linear O(N) bottleneck window self-attention (BWSA) and dual-stream FFNs, reaching 97.4% LIBERO-Spatial and 82.3% RLBench-10 at 6.7 Hz.',
            'Window Language Pooling (★M1) replaces uniform 1/K window averaging with language-guided softmax weights to focus on task targets and suppress clutter; Gated 3D Grounding (★M2) injects zero-init tanh(g) VLM cross-attention into the 14 deep S3–S4 blocks.',
            'Semantic Point-Dropout (★M3) adds train-only 3D occlusion with intact RGB (0 ms test overhead), while test-time recovery pairs an adaptive horizon monitor with an empty-grasp backtrack controller on a custom MuJoCo perturbation suite.',
            'LIBERO-Spatial (Seed 7, 500 ep./regime, k=8 open-loop): raises mean success from 77.1% baseline to 83.6% (+6.5 pts: 98.4% nominal, 76.0% shift, 87.8% noise, 72.2% combined) while keeping ~6.7 Hz control.',
          ],
          poster: {
            url: 'posters/pointact/index.html',
            thumb: 'assets/poster/pointact-poster-thumb.webp',
            alt: 'Cropped preview of the PointACT research poster',
            label: 'Full poster (HTML) ↗',
          },
          links: [
            { label: 'Poster (HTML) ↗', url: 'posters/pointact/index.html', sameTab: true },
            { label: 'Original Paper (arXiv)', url: 'https://arxiv.org/abs/2605.21414' },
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
            'Research study on the first egocentric VideoQA benchmark collected from blind and visually impaired users (1,392 first-person videos, 5,311 in-situation questions), evaluating Multimodal LLMs (~60%) against human performance (87.4%).',
          details: [
            'Benchmarks real-world assistive visual QA across 1,392 first-person videos and 5,311 natural questions recorded by blind and visually impaired users.',
            'Highlights the gap between current MLLMs (~60%) and human accuracy (87.4%) under egocentric motion blur, viewpoint shifts, and incomplete framing.',
          ],
          links: [
            { label: 'Original Paper (arXiv)', url: 'https://arxiv.org/abs/2503.08221' },
            { label: 'Code (GitHub)', url: 'https://github.com/Squenger/EgoBlind' },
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
          details: [
            'Fine-tunes a Transformer MIDI generator with DPO to improve harmonic quality and structural consistency.',
            'Adapts a pre-trained MidiBert encoder into an automated judge scoring MIDI files out of 10 to supply preference rankings.',
          ],
          links: [
            { label: 'Music Model (GitHub)', url: 'https://github.com/Squenger/Music_Generation_Transformers' },
            { label: 'MidiBert Judge (GitHub)', url: 'https://github.com/Squenger/converting-MidiBERT-into-a-Judge' },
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
          details: [
            'Learns discriminative facial embeddings with CNNs trained via Triplet Loss, achieving 90% recognition accuracy.',
            'Packages detection, embedding matching, and automated identity labeling into an end-to-end pipeline for student association photography.',
          ],
          links: [
            { label: 'Recognition System (GitHub)', url: 'https://github.com/Squenger/Automatic_Face_Recognition' },
            { label: 'DL Model (GitHub)', url: 'https://github.com/Squenger/Face_recognition_Deep_Learning' },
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
          details: [
            'Trains an autoregressive decoder-only Transformer directly on classical French verse and Shakespearean plays.',
            'Models meter, vocabulary, and stylistic structure to synthesize new passages matching a source author.',
          ],
          links: [
            { label: 'Repository (GitHub)', url: 'https://github.com/Squenger/The_Literary_Style_Copier' },
          ],
        },
      ],
    },
    cv: {
      title: 'Curriculum Vitae',
      sub: "Academic and research curriculum vitae — Master 2 MVA, ENS Paris-Saclay & Institut d'Optique (IOGS).",
      previewTitle: 'PDF Preview',
      downloadBtn: 'Download CV (PDF)',
      openBtn: 'Open in New Tab ↗',
      fallbackText:
        'Your browser cannot display the PDF inline. You can open or download it using the buttons above.',
    },
    footer: {
      left: 'Aimine Meddeb · Master MVA, ENS Paris-Saclay',
      cv: 'CV (PDF)',
    },
  };

  const fr = {
    pageTitle: 'Aimine Meddeb — Vision par ordinateur, robotique 3D & IA multimodale',
    nav: {
      home: 'Accueil',
      experience: 'Expériences',
      education: 'Formation',
      projects: 'Projets',
      cv: 'CV',
    },
    controls: {
      pauseLabel: 'Pause',
      playLabel: 'Lire',
      animAriaPause: "Mettre en pause l'animation du banc optique",
      animAriaPlay: "Lire l'animation du banc optique",
      backHomeText: 'Accueil',
    },
    home: {
      kicker: 'IOGS · ENS PARIS-SACLAY · MVA',
      name: 'Aimine Meddeb',
      subtitle: 'Vision par ordinateur, robotique 3D & IA multimodale',
      bio:
        "Étudiant en dernière année du Master 2 MVA à l'ENS Paris-Saclay et élève-ingénieur à l'Institut d'Optique (IOGS). Futur stagiaire de recherche en robotique chez ORA Robotics à partir d'avril 2027, autour de l'IA physique et des modèles Vision-Langage-Action. Mes travaux relient la vision par ordinateur, les Vision Transformers multimodaux, la robotique 3D et les grands modèles de langage (LLM).",
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      gmailLabel: 'Gmail',
      cvLabel: 'CV (PDF)',
      gmailAria: 'Écrire via Gmail',
      copyEmailAria: "Copier l'adresse email personnelle",
      copiedToast: 'Email copié',
      sections: {
        experience: {
          title: 'Expériences',
          coord: '01',
          moreLabel: 'Toutes les expériences (6) →',
        },
        education: {
          title: 'Formation',
          coord: '02',
          moreLabel: 'Formation & compétences →',
        },
        projects: {
          title: 'Projets',
          coord: '03',
          moreLabel: 'Tous les projets (5) →',
        },
      },
    },
    experience: {
      title: 'Expériences',
      sub: 'Expériences de recherche et industrielles en IA physique, deep learning 3D, vision par ordinateur, photonique et mathématiques appliquées.',
      cvLink: 'Curriculum Vitae →',
      items: [
        {
          brand: 'ora',
          featured: true,
          role: 'Stage de recherche en robotique',
          org: 'ORA Robotics',
          period: "À partir d'avril 2027",
          desc: 'IA physique et modèles Vision-Langage-Action (VLA) pour la manipulation robotique industrielle à Paris.',
        },
        {
          brand: 'uqtr',
          featured: true,
          role: 'Stage de recherche',
          org: 'UQTR',
          period: 'Mars – Août 2026',
          desc:
            "Reconstruction 3D quasi temps réel par deep learning pour l'intégration micro-CT dans un jumeau numérique d'impression 3D. Transformations mathématiques pour la corrélation inter-modale et architecture générative pour la synthèse volumétrique haute résolution.",
        },
        {
          brand: 'valeo',
          role: 'Vision industrielle',
          org: 'VALEO',
          period: 'Janv. – Mars 2026',
          desc:
            "Pipeline de recalage et centrage automatisé d'images (ORB, RANSAC) optimisé pour le contrôle qualité industriel de logos automobiles (< 0,5 % d'erreur).",
        },
        {
          brand: 'aurea',
          role: 'Stage photonique',
          org: 'Aurea Technology',
          period: 'Mai – Août 2025',
          desc:
            'Source de photons intriqués pour les communications quantiques par satellite (ESA TeQuantS) ; amplification EDFA à 10 dB.',
        },
        {
          brand: 'vitaim',
          role: 'Co-fondateur technique',
          org: 'VITAIM',
          period: 'Sept. 2024 – Juil. 2025',
          desc:
            'Direction technique en cryptographie post-quantique (PQC) ; lauréat du concours pitch Paris-Saclay.',
        },
        {
          brand: 'parcdesloges',
          role: 'Colleur en mathématiques',
          org: 'Lycée du Parc des Loges',
          period: 'Sept. 2024 – Juin 2025',
          desc: 'Examinateur oral de mathématiques en classes préparatoires scientifiques (CPGE PSI).',
        },
      ],
    },
    education: {
      title: 'Formation',
      sub: 'Parcours en mathématiques appliquées, vision par ordinateur, optique et robotique, complété par mes compétences techniques.',
      cvLink: 'Curriculum Vitae →',
      eduHeading: 'Parcours académique',
      skillsHeading: 'Compétences & Langues',
      items: [
        {
          brand: 'ens',
          featured: true,
          degree: 'Master 2 MVA',
          org: 'ENS Paris-Saclay',
          period: '2026 – présent',
          desc: 'Mathématiques appliquées orientées Machine Learning, vision par ordinateur, robotique et LLM.',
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
          desc: 'Analyse, algèbre et probabilités.',
          courses: null,
        },
        {
          brand: 'saintlouis',
          degree: 'CPGE MPSI / MP*',
          org: 'Lycée Saint-Louis, Paris',
          period: '2021 – 2023',
          desc: 'Classes préparatoires intensives en mathématiques et informatique.',
          courses: null,
        },
      ],
      skills: [
        {
          label: 'Machine Learning & IA',
          val: 'LLM, MLLM, ViT multimodaux, DPO, IA générative, modélisation séquentielle, PyTorch, Scikit-learn',
        },
        {
          label: 'Vision & 3D',
          val: "Nuages de points 3D, reconstruction volumétrique, recalage d'images, OpenCV",
        },
        {
          label: 'Robotique & Optimisation',
          val: 'Politiques VLA, contrôle, modélisation mathématique, séries temporelles, Git, LaTeX',
        },
        {
          label: 'Langues',
          val: 'Français (natif), Anglais (TOEIC C1), Allemand (débutant)',
        },
      ],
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
          featured: true,
          year: '2026',
          category: 'robotics',
          catLabel: 'Robotique & 3D',
          venue: 'Inria · RSS 2026',
          title: 'PointACT — Politique Vision-Langage-Action 3D',
          desc:
            "Reproduction, analyse expérimentale et extensions architecturales de PointACT, une politique VLA 3D dual-system couplant un backbone Qwen2.5-VL-3B gelé à un expert point-action PTv3 multi-échelles par bottleneck window self-attention sur LIBERO et RLBench.",
          details: [
            "Architecture d'origine : VLM 2D gelé guidant un expert 3D PTv3 à 5 échelles (~300M, 4096 → 16 pts) par bottleneck window self-attention (BWSA) linéaire O(N) et FFN dual-stream ; 97,4 % sur LIBERO-Spatial et 82,3 % sur RLBench-10 à 6,7 Hz.",
            "Window Language Pooling (★M1) remplace la moyenne uniforme 1/K par des poids softmax guidés par le langage pour cibler les objets utiles ; Gated 3D Grounding (★M2) injecte une cross-attention VLM modulée par tanh(g) (init à 0) dans les 14 blocs profonds S3–S4.",
            "Semantic Point-Dropout (★M3) introduit de l'occlusion 3D uniquement à l'entraînement avec RGB intact (0 ms de surcoût au test), tandis que la récupération en temps réel associe horizon adaptatif et backtrack sur prise à vide sous perturbations MuJoCo.",
            'LIBERO-Spatial (Seed 7, 500 ép./régime, k=8 boucle ouverte) : moyenne portée de 77,1 % (baseline) à 83,6 % (+6,5 pts : 98,4 % nominal, 76,0 % décalage, 87,8 % bruit, 72,2 % combiné) à ~6,7 Hz.',
          ],
          poster: {
            url: 'posters/pointact/index.html',
            thumb: 'assets/poster/pointact-poster-thumb.webp',
            alt: 'Aperçu recadré du poster de recherche PointACT',
            label: 'Poster complet (HTML) ↗',
          },
          links: [
            { label: 'Poster (HTML) ↗', url: 'posters/pointact/index.html', sameTab: true },
            { label: 'Article original (arXiv)', url: 'https://arxiv.org/abs/2605.21414' },
            { label: 'Code (GitHub)', url: 'https://github.com/Squenger/robot-PointAct' },
          ],
        },
        {
          year: '2025 – 2026',
          category: 'vision',
          catLabel: 'Vision & Multimodal',
          venue: 'NeurIPS 2025 · Datasets & Benchmarks',
          title: 'EgoBlind — Assistance visuelle égocentrique',
          desc:
            'Étude autour du premier benchmark VideoQA égocentrique collecté auprès de personnes aveugles et malvoyantes (1 392 vidéos, 5 311 questions en situation), évaluant les MLLM (~60 %) face aux humains (87,4 %).',
          details: [
            "Évalue le VideoQA d'assistance en conditions réelles sur 1 392 vidéos à la première personne et 5 311 questions posées par des utilisateurs aveugles ou malvoyants.",
            "Met en évidence l'écart entre les MLLM actuels (~60 %) et les humains (87,4 %) face au flou de mouvement, aux changements de point de vue et aux cadrages partiels.",
          ],
          links: [
            { label: 'Article original (arXiv)', url: 'https://arxiv.org/abs/2503.08221' },
            { label: 'Code (GitHub)', url: 'https://github.com/Squenger/EgoBlind' },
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
          details: [
            'Aligne un générateur MIDI Transformer par DPO afin de renforcer la cohérence harmonique et structurelle.',
            'Reconvertit un encodeur MidiBert pré-entraîné en juge automatique notant les fichiers MIDI sur 10 pour guider les préférences.',
          ],
          links: [
            { label: 'Music Model (GitHub)', url: 'https://github.com/Squenger/Music_Generation_Transformers' },
            { label: 'MidiBert Judge (GitHub)', url: 'https://github.com/Squenger/converting-MidiBERT-into-a-Judge' },
          ],
        },
        {
          year: '2026',
          category: 'vision',
          catLabel: 'Vision & Multimodal',
          venue: null,
          title: 'Deep Learning Facial Recognition System',
          desc:
            "Pipeline de vision de bout en bout par CNN et Triplet Loss atteignant 90 % de précision pour l'apprentissage d'embeddings faciaux et l'étiquetage automatique.",
          details: [
            "Apprend des embeddings faciaux discriminants via CNN et Triplet Loss, atteignant 90 % de précision.",
            "Intègre détection, appariement d'embeddings et étiquetage automatisé dans un pipeline complet pour la photographie associative.",
          ],
          links: [
            { label: 'Système (GitHub)', url: 'https://github.com/Squenger/Automatic_Face_Recognition' },
            { label: 'Modèle DL (GitHub)', url: 'https://github.com/Squenger/Face_recognition_Deep_Learning' },
          ],
        },
        {
          year: '2026',
          category: 'nlp',
          catLabel: 'NLP & Génératif',
          venue: null,
          title: 'Generative Literary Style Transfer',
          desc:
            'Transformer decoder-only pour la génération stylistique, entraîné sur la poésie classique française et le théâtre shakespearien.',
          details: [
            'Entraîne un Transformer autorégressif decoder-only sur un corpus de poésie classique française et de pièces de Shakespeare.',
            'Capture la métrique, le lexique et la syntaxe afin de générer des passages fidèles au style source.',
          ],
          links: [
            { label: 'Dépôt (GitHub)', url: 'https://github.com/Squenger/The_Literary_Style_Copier' },
          ],
        },
      ],
    },
    cv: {
      title: 'Curriculum Vitae',
      sub: "Curriculum vitae académique et recherche — Master 2 MVA, ENS Paris-Saclay & Institut d'Optique (IOGS).",
      previewTitle: 'Aperçu PDF',
      downloadBtn: 'Télécharger le CV (PDF)',
      openBtn: 'Ouvrir dans un onglet ↗',
      fallbackText:
        "Votre navigateur ne peut pas afficher le PDF directement. Vous pouvez l'ouvrir ou le télécharger avec les boutons ci-dessus.",
    },
    footer: {
      left: 'Aimine Meddeb · Master MVA, ENS Paris-Saclay',
      cv: 'CV (PDF)',
    },
  };

  window.SITE_DATA = {
    GITHUB_URL,
    LINKEDIN_URL,
    LOGOS,
    ICONS,
    decodeEmail,
    getMaskedEmail,
    openGmailCompose,
    en,
    fr,
  };
})();
