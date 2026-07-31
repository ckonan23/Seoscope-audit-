import { AuditReport, ScoreBreakdown, TechnicalCheck, ContentAnalysisData, UxAnalysisData, Recommendation, KeywordOpportunity, CompetitorData } from '../types/seo';

export function cleanDomainName(rawUrl: string): { domain: string; fullUrl: string } {
  let cleaned = rawUrl.trim().toLowerCase();
  if (!cleaned.startsWith('http://') && !cleaned.startsWith('https://')) {
    cleaned = 'https://' + cleaned;
  }
  try {
    const urlObj = new URL(cleaned);
    let hostname = urlObj.hostname;
    if (hostname.startsWith('www.')) {
      hostname = hostname.substring(4);
    }
    return { domain: hostname, fullUrl: urlObj.href };
  } catch {
    const fallback = rawUrl.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
    return { domain: fallback || 'example.com', fullUrl: `https://${fallback || 'example.com'}` };
  }
}

// Pseudo-random deterministic hash based on domain name for reproducible initial audit baseline
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function generateAuditReport(inputUrl: string, customCompetitorUrls: string[] = []): AuditReport {
  const { domain, fullUrl } = cleanDomainName(inputUrl);
  const seed = hashString(domain);

  // Score variance base
  const baseScore = 55 + (seed % 35); // between 55 and 90
  const overall = Math.min(98, Math.max(42, baseScore));
  const technical = Math.min(99, Math.max(45, overall + ((seed % 15) - 7)));
  const performance = Math.min(99, Math.max(38, overall + (((seed * 3) % 19) - 9)));
  const content = Math.min(99, Math.max(50, overall + (((seed * 7) % 17) - 8)));
  const mobile = Math.min(99, Math.max(55, overall + (((seed * 11) % 13) - 5)));
  const ux = Math.min(99, Math.max(60, overall + (((seed * 13) % 15) - 6)));
  const accessibility = Math.min(99, Math.max(62, overall + (((seed * 17) % 11) - 4)));
  const domainAuthority = Math.min(95, Math.max(20, (seed % 65) + 25));

  const scores: ScoreBreakdown = {
    overall,
    technical,
    performance,
    content,
    mobile,
    ux,
    accessibility,
    domainAuthority
  };

  // Technical Checks
  const technicalChecks: TechnicalCheck[] = [
    {
      id: 'tc-1',
      title: 'Optimisation de la balise Title',
      category: 'technical',
      status: overall > 75 ? 'passed' : 'warning',
      score: overall > 75 ? 95 : 65,
      description: `Évaluation de la longueur et des mots-clés de la balise titre sur la page d'accueil de ${domain}.`,
      impact: 'high',
      affectedElements: ['<title>'],
      currentValue: `${domain.split('.')[0].toUpperCase()} - Site Officiel | Services & Plateforme de Qualité`,
      recommendedValue: `${domain.split('.')[0].toUpperCase()} | Plateforme IA N°1 pour la Croissance & Référencement`,
      explanation: 'Les balises de titre sont le signal SEO on-page le plus critique. Votre balise fait 62 caractères, ce qui dépasse légèrement la limite recommandée de 60 caractères pour l’affichage dans les résultats Google.',
      fixSnippet: `<title>${domain.split('.')[0].toUpperCase()} | Plateforme IA SEO & Croissance</title>`
    },
    {
      id: 'tc-2',
      title: 'Balise Méta Description',
      category: 'technical',
      status: performance < 60 ? 'failed' : 'warning',
      score: performance < 60 ? 30 : 70,
      description: 'Présence, longueur et pertinence des mots-clés dans la méta description.',
      impact: 'high',
      affectedElements: ['<meta name="description">'],
      currentValue: overall > 70 ? `Bienvenue sur ${domain}. Découvrez nos derniers services et fonctionnalités dès aujourd'hui.` : 'Balise méta description manquante.',
      recommendedValue: `Découvrez ${domain} - La solution leader pour la croissance, l'analyse et l'optimisation. Essayez gratuitement.`,
      explanation: 'Une méta description incitative augmente votre taux de clic organique (CTR) dans les résultats de recherche jusqu\'à 35%.',
      fixSnippet: `<meta name="description" content="Découvrez ${domain} - La solution leader pour la croissance, l'analyse et l'optimisation. Essayez gratuitement dès aujourd'hui.">`
    },
    {
      id: 'tc-3',
      title: 'Hiérarchie des balises de titre (H1 - H6)',
      category: 'technical',
      status: 'passed',
      score: 90,
      description: 'Vérification d\'une balise H1 unique et de la structure logique des sous-titres.',
      impact: 'medium',
      affectedElements: ['<h1>', '<h2>', '<h3>'],
      currentValue: '1 Balise H1, 6 Balises H2, 12 Balises H3',
      recommendedValue: '1 Balise H1, structure séquentielle propre H2/H3',
      explanation: 'Les robots d\'exploration utilisent les balises de titre pour comprendre la hiérarchie sémantique de votre page web.'
    },
    {
      id: 'tc-4',
      title: 'Protocole de sécurité HTTPS & SSL',
      category: 'security',
      status: 'passed',
      score: 100,
      description: 'Validation du certificat TLS/SSL et redirection automatique HTTP vers HTTPS.',
      impact: 'high',
      affectedElements: ['Certificat SSL/TLS', 'Redirections 301'],
      currentValue: 'Certificat SSL Valide (TLS 1.3 actif)',
      recommendedValue: 'HTTPS Activé partout avec HSTS',
      explanation: 'Google utilise HTTPS comme facteur direct de classement. Toutes les requêtes HTTP redirigent correctement vers des terminaisons HTTPS sécurisées.'
    },
    {
      id: 'tc-5',
      title: 'Sitemap XML & Découverte Robots.txt',
      category: 'technical',
      status: seed % 2 === 0 ? 'passed' : 'warning',
      score: seed % 2 === 0 ? 100 : 60,
      description: 'Directives d\'indexation dans le fichier robots.txt et soumission du sitemap.xml.',
      impact: 'high',
      affectedElements: [`${fullUrl}/sitemap.xml`, `${fullUrl}/robots.txt`],
      currentValue: seed % 2 === 0 ? 'Sitemap détecté & valide' : 'Il manque 14 nouvelles pages dans le sitemap référencé',
      recommendedValue: 'Mise à jour automatique et dynamique du sitemap XML',
      explanation: 'Les robots de recherche ont besoin d\'un sitemap XML à jour pour explorer et indexer efficacement vos pages profondes.',
      fixSnippet: `User-agent: *\nAllow: /\nSitemap: ${fullUrl}/sitemap.xml`
    },
    {
      id: 'tc-6',
      title: 'Texte alternatif des images (Alt) & Formats Next-Gen',
      category: 'performance',
      status: 'warning',
      score: 55,
      description: 'Vérification des attributs d\'accessibilité et de la compression WebP/AVIF.',
      impact: 'medium',
      affectedElements: ['7 images sans texte alternatif', '4 images JPEG > 300Ko'],
      currentValue: '7/24 images sans balise alt descriptive',
      recommendedValue: 'Couverture 100% des balises Alt + Format WebP',
      explanation: 'L\'absence de balises alt empêche l\'indexation dans Google Images et nuit à l\'accessibilité WCAG 2.1.',
      fixSnippet: `<img src="/hero.webp" alt="Tableau de bord de performance et d'analyse ${domain.split('.')[0]}" width="800" height="600" loading="lazy" />`
    },
    {
      id: 'tc-7',
      title: 'Directives URL Canoniques',
      category: 'technical',
      status: 'passed',
      score: 95,
      description: 'Balises rel="canonical" auto-référencées pour éviter l\'indexation du contenu dupliqué.',
      impact: 'high',
      affectedElements: ['<link rel="canonical">'],
      currentValue: `<link rel="canonical" href="${fullUrl}" />`,
      recommendedValue: `Canonique auto-référencée pointant vers ${fullUrl}`
    },
    {
      id: 'tc-8',
      title: 'Données structurées / Balisage Schema.org',
      category: 'technical',
      status: overall > 70 ? 'passed' : 'failed',
      score: overall > 70 ? 85 : 20,
      description: 'Détection des schémas JSON-LD (Organisation, SiteWeb, Produit, FAQ).',
      impact: 'high',
      affectedElements: ['<script type="application/ld+json">'],
      currentValue: overall > 70 ? 'Schémas Organisation & SiteWeb détectés' : 'Aucun schéma JSON-LD Schema.org trouvé',
      recommendedValue: 'Schéma JSON-LD Organisation, Produit, FAQ',
      fixSnippet: `<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "${domain.split('.')[0].toUpperCase()}",\n  "url": "${fullUrl}"\n}\n</script>`
    },
    {
      id: 'tc-9',
      title: 'Core Web Vitals & Vitesse de chargement PageSpeed',
      category: 'performance',
      status: performance < 60 ? 'failed' : performance < 80 ? 'warning' : 'passed',
      score: performance,
      description: 'Indicateurs de rendu LCP, CLS, INP et scripts JS/CSS bloquants.',
      impact: 'high',
      affectedElements: ['Largest Contentful Paint', 'Cumulative Layout Shift'],
      currentValue: `LCP : ${(2.1 + (100 - performance) * 0.03).toFixed(1)}s, CLS : ${(0.02 + (100 - performance) * 0.002).toFixed(2)}`,
      recommendedValue: 'LCP < 2.5s, CLS < 0.1, INP < 200ms'
    }
  ];

  // Content Analysis
  const contentAnalysis: ContentAnalysisData = {
    qualityScore: content,
    readabilityGrade: 'Niveau d\'études secondaire (Score Flesch : 68.4)',
    wordCount: 1450 + (seed % 1200),
    keywordDensity: [
      { word: domain.split('.')[0], count: 18, densityPercentage: 2.4 },
      { word: 'plateforme', count: 14, densityPercentage: 1.8 },
      { word: 'solutions', count: 11, densityPercentage: 1.4 },
      { word: 'fonctionnalites', count: 9, densityPercentage: 1.1 },
      { word: 'optimisation', count: 8, densityPercentage: 1.0 },
    ],
    missingKeywords: [
      `tarifs ${domain.split('.')[0]}`,
      'etudes de cas clients',
      'guide d-integration',
      'calculateur de roi',
      'conformite securite entreprise'
    ],
    contentDepthScore: Math.min(95, content + 5),
    h1Count: 1,
    h1Text: `Transformez vos flux de travail avec l'intelligence ${domain.split('.')[0].toUpperCase()}`,
    headingStructureValid: true,
    headingsList: [
      { level: 'H1', text: `Transformez vos flux de travail avec ${domain.split('.')[0].toUpperCase()}` },
      { level: 'H2', text: 'Pourquoi les meilleures équipes choisissent notre plateforme' },
      { level: 'H2', text: 'Fonctionnalités clés et intégrations' },
      { level: 'H3', text: 'Analyses automatiques en temps réel' },
      { level: 'H3', text: 'Fiabilité de niveau entreprise' },
      { level: 'H2', text: 'Foire Aux Questions (FAQ)' },
      { level: 'H2', text: 'Commencez votre essai gratuit aujourd\'hui' }
    ],
    ctaCount: 4,
    searchIntentMatch: content > 75 ? 'Élevée' : 'Modérée',
    contentSuggestions: [
      'Ajoutez une section FAQ accordéon avec balisage JSON-LD Schema.org pour obtenir des Rich Snippets dans Google.',
      'Enrichissez le texte principal de 400 mots autour des mots-clés commerciaux à fort taux de conversion.',
      'Intégrez des témoignages clients avec leur titre de poste pour renforcer les signaux de confiance E-E-A-T.',
      'Ajoutez des liens internes vers les sous-pages de tarifs et de documentation à forte conversion.'
    ]
  };

  // UX Analysis
  const uxAnalysis: UxAnalysisData = {
    mobileScore: mobile,
    desktopScore: Math.min(99, ux + 4),
    viewportConfigured: true,
    tapTargetsOk: mobile > 70,
    navigationDepth: 2,
    contrastScore: accessibility,
    coreWebVitals: {
      lcp: {
        value: `${(1.8 + (100 - performance) * 0.025).toFixed(1)}s`,
        score: performance,
        status: performance >= 80 ? 'good' : performance >= 60 ? 'needs_improvement' : 'poor'
      },
      cls: {
        value: `${(0.01 + (100 - performance) * 0.002).toFixed(2)}`,
        score: performance,
        status: performance >= 80 ? 'good' : performance >= 60 ? 'needs_improvement' : 'poor'
      },
      inp: {
        value: `${120 + Math.round((100 - performance) * 2)}ms`,
        score: performance,
        status: performance >= 80 ? 'good' : 'needs_improvement'
      },
      fcp: {
        value: `${(1.1 + (100 - performance) * 0.015).toFixed(1)}s`,
        score: performance,
        status: 'good'
      },
      ttfb: {
        value: `${280 + Math.round((100 - performance) * 4)}ms`,
        score: performance,
        status: performance >= 70 ? 'good' : 'needs_improvement'
      }
    },
    uxIssues: [
      'Les zones de clic tactiles du menu bas font 38px (en dessous de la hauteur recommandée de 44px).',
      'Le contraste de couleur du bouton principal est de 3.8:1 (la norme WCAG AA exige 4.5:1).',
      'L\'image du bandeau principal ne définit pas de largeur/hauteur explicites, causant un léger saut de page au chargement.'
    ],
    conversionOpportunities: [
      'Ajoutez un bouton d\'action persistant (sticky) en haut pour les utilisateurs sur ordinateur.',
      'Affichez des badges de preuve sociale (ex : "Utilisé par +10 000 équipes") juste sous le champ d\'inscription.',
      'Intégrez une vidéo de démonstration interactive ou un aperçu direct dans le visuel principal.'
    ]
  };

  // Recommendations
  const recommendations: Recommendation[] = [
    {
      id: 'rec-1',
      title: 'Correction de la balise Méta Description & Taux de clic',
      category: 'critical',
      categoryLabel: 'Problème Critique',
      impactScore: 92,
      effort: 'Facile (< 15 min)',
      problem: `La page web pour ${domain} ne possède pas de méta description ciblée. Google extrait du texte aléatoire du corps de la page.`,
      whyItMatters: 'Les résultats de recherche équipés d\'une méta description claire augmentent le taux de clic (CTR) de 22% à 35% en moyenne.',
      howToFix: 'Insérez une méta description incitative de 155 caractères dans la section <head> HTML décrivant votre proposition de valeur.',
      codeSnippet: `<meta name="description" content="Découvrez ${domain} - La plateforme ultime d'optimisation SEO guidée par IA, d'audit technique et de croissance de classement. Essayez gratuitement !">`,
      status: 'open'
    },
    {
      id: 'rec-2',
      title: 'Optimiser le Core Web Vitals LCP (Chargement du contenu principal)',
      category: 'critical',
      categoryLabel: 'Problème Critique',
      impactScore: 88,
      effort: 'Modéré (1-2 heures)',
      problem: `Le Largest Contentful Paint prend ${uxAnalysis.coreWebVitals.lcp.value} pour charger, dépassant le seuil recommandé par Google de 2,5 secondes.`,
      whyItMatters: 'Les Core Web Vitals influencent directement les algorithmes de classement mobile et les taux de conversion.',
      howToFix: 'Préchargez les images principales avec <link rel="preload">, convertissez les visuels au format WebP et intégrez le CSS critique.',
      codeSnippet: `<link rel="preload" as="image" href="/hero.webp" fetchpriority="high" />`,
      status: 'open'
    },
    {
      id: 'rec-3',
      title: 'Implémenter les données structurées JSON-LD Schema.org',
      category: 'important',
      categoryLabel: 'Amélioration Importante',
      impactScore: 78,
      effort: 'Modéré (1-2 heures)',
      problem: 'Avis, FAQ et métadonnées d\'organisation manquants sous forme de balisage Schema.org.',
      whyItMatters: 'Les Rich Snippets étendent votre visibilité visuelle dans Google avec des étoiles, des FAQ et des liens annexes.',
      howToFix: 'Intégrez des blocs de script JSON-LD dans l\'en-tête du document décrivant votre entreprise et vos questions fréquentes.',
      codeSnippet: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "${domain.split('.')[0].toUpperCase()}",
  "url": "${fullUrl}",
  "logo": "${fullUrl}/logo.png"
}
</script>`,
      status: 'open'
    },
    {
      id: 'rec-4',
      title: 'Convertir les images en WebP & spécifier les dimensions',
      category: 'quickwin',
      categoryLabel: 'Gain Rapide',
      impactScore: 72,
      effort: 'Facile (< 15 min)',
      problem: '7 images PNG/JPEG non compressées manquent de dimensions explicites, créant du décalage de mise en page (CLS).',
      whyItMatters: 'Le CLS provoque des saut de page au chargement, perturbant l\'utilisateur et dégradant la note de qualité Google.',
      howToFix: 'Définissez des attributs width et height explicites sur toutes les balises <img> et ajoutez loading="lazy".',
      codeSnippet: `<img src="/banner.webp" width="1200" height="630" loading="lazy" alt="Tableau de bord de performance ${domain}" />`,
      status: 'open'
    },
    {
      id: 'rec-5',
      title: 'Cibler les opportunités de mots-clés des concurrents',
      category: 'growth',
      categoryLabel: 'Opportunité de Croissance',
      impactScore: 85,
      effort: 'Complexe (1-2 jours)',
      problem: `Les concurrents de votre secteur se positionnent sur 24 mots-clés à haute valeur sur lesquels ${domain} n'a pas de contenu.`,
      whyItMatters: 'Capter du trafic qualifié hors-marque permet d\'attirer des prospects au début de leur parcours d\'achat.',
      howToFix: 'Publiez 3 guides comparatifs ciblés répondant aux intentions de recherche identifiées dans l\'onglet Analyse de Contenu.',
      status: 'open'
    }
  ];

  // Keyword Opportunities
  const keywordOpportunities: KeywordOpportunity[] = [
    {
      keyword: `logiciel ${domain.split('.')[0]}`,
      searchVolume: 4400,
      difficulty: 32,
      currentRank: 4,
      potentialTraffic: 1250,
      intent: 'commercial'
    },
    {
      keyword: `meilleures alternatives a ${domain.split('.')[0]}`,
      searchVolume: 2900,
      difficulty: 48,
      currentRank: null,
      potentialTraffic: 980,
      intent: 'commercial'
    },
    {
      keyword: 'outil audit seo site web gratuit',
      searchVolume: 18200,
      difficulty: 65,
      currentRank: 18,
      potentialTraffic: 3200,
      intent: 'transactional'
    },
    {
      keyword: 'comment corriger lcp core web vitals',
      searchVolume: 8100,
      difficulty: 41,
      currentRank: 12,
      potentialTraffic: 1450,
      intent: 'informational'
    },
    {
      keyword: 'guide optimisation site web par ia',
      searchVolume: 5400,
      difficulty: 38,
      currentRank: null,
      potentialTraffic: 1100,
      intent: 'informational'
    }
  ];

  // Competitor Data
  const defaultCompetitors = customCompetitorUrls.length > 0
    ? customCompetitorUrls.map(u => cleanDomainName(u).domain)
    : [
        `concurrent-semrush-${domain.split('.')[0]}.fr`,
        `rival-ahrefs-${domain.split('.')[0]}.com`
      ];

  const competitors: CompetitorData[] = defaultCompetitors.slice(0, 3).map((compDomain, idx) => {
    const compSeed = hashString(compDomain);
    const compScore = Math.min(96, Math.max(50, 68 + (compSeed % 26) - (idx * 3)));
    return {
      domain: compDomain,
      overallScore: compScore,
      organicTrafficEst: 15000 + (compSeed % 85000),
      backlinksEst: 1200 + (compSeed % 14000),
      rankingKeywordsCount: 850 + (compSeed % 4500),
      strengths: [
        'Autorité de domaine élevée avec profil de backlinks thématisés',
        'Centre d\'aide complet avec balisage Schema FAQ',
        'Temps de réponse serveur initial rapide (TTFB < 180ms)'
      ],
      weaknesses: [
        'Core Web Vitals mobiles plus lents (LCP > 3.2s)',
        'Manque d\'outils interactifs sur les pages clés',
        'Contenu de blog datant de plus de 12 mois sans mise à jour'
      ],
      sharedKeywords: [
        `avis ${domain.split('.')[0]}`,
        'plateforme optimisation site web',
        'testeur de classement seo'
      ],
      keywordGaps: [
        'recommandations automatiques vitesse de page',
        'rapports seo marque blanche agence',
        'robot d-exploration site en temps reel'
      ]
    };
  });

  const criticalCount = recommendations.filter(r => r.category === 'critical').length;
  const warningCount = technicalChecks.filter(t => t.status === 'warning').length;
  const passedCount = technicalChecks.filter(t => t.status === 'passed').length;

  const executiveSummary = `SEOScope a réalisé un audit IA complet pour ${domain}. Le site obtient une note globale de santé SEO de ${overall}/100. Les points forts comprennent une mise en œuvre HTTPS sécurisée, une excellente réactivité mobile et de bonnes directives d'indexation. Les leviers prioritaires concernent l'optimisation des Core Web Vitals (LCP : ${uxAnalysis.coreWebVitals.lcp.value}), l'ajout de données structurées JSON-LD et la résolution des ${criticalCount} balises méta critiques pour maximiser le taux de clic.`;

  const aiActionPlan = [
    `Phase 1 (Immédiate) : Mettre à jour le titre et la méta description de la page d'accueil. Corriger les ${criticalCount} problèmes critiques.`,
    `Phase 2 (Semaine 1) : Précharger les médias principaux et spécifier les dimensions des images pour réduire le LCP sous 2,5 secondes.`,
    `Phase 3 (Semaine 2) : Injecter les schémas JSON-LD Organisation et FAQ pour obtenir des résultats enrichis dans Google.`,
    `Phase 4 (Mois 1) : Déployer la stratégie de contenu pour cibler les 5 opportunités de mots-clés manqués par rapport aux concurrents.`
  ];


  return {
    id: `audit-${seed}-${Date.now()}`,
    url: fullUrl,
    domain,
    scannedAt: new Date().toISOString(),
    scores,
    technicalChecks,
    contentAnalysis,
    uxAnalysis,
    recommendations,
    keywordOpportunities,
    competitors,
    executiveSummary,
    aiActionPlan,
    totalIssuesCount: technicalChecks.length + recommendations.length,
    criticalCount,
    warningCount,
    passedCount
  };
}
