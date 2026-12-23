/**
 * ROHIT MARIAN — EDITORIAL PORTFOLIO CONFIGURATION
 * Update links, song titles, or bio here — the whole site updates automatically.
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Rohit Marian",
    location: "Chennai, Tamil Nadu, India",
    coords: "13.08° N · CHENNAI / IN",
    availability: "Open to Entry-Level Roles · 2026",
    email: "rohitmariyan951@gmail.com",
    phoneDisplay: "+91 79047 62892",
    phoneHref: "tel:+917904762892",
    githubUrl: "https://github.com/rohitmariyan951-cloud",
    websiteUrl: "https://rohitmariyan951-cloud.github.io",
    linkedinUrl: "", // Paste your LinkedIn URL here anytime
    resumePdfPath: "resume/Rohit_Marian_Resume_2026.pdf",
    resumeHtmlPath: "resume/index.html",
  },

  caseStudies: {
    "skin-disease": {
      tag: "01 · Final Year Project · 2026",
      title: "AI-Based Skin Disease Detection & Dermatology Recommendation System",
      summary:
        "An AI-powered web application designed to classify skin conditions from uploaded images and guide users toward nearby dermatology specialists for professional follow-up.",
      problem:
        "Users often struggle to interpret early skin symptoms or find which specialist to visit nearby. This final-year project explored combining image-based ML classification with a clean web flow for faster, clearer triage.",
      approach: [
        "Built a Python ML classification workflow achieving 92% reported evaluation accuracy.",
        "Developed the user-facing React.js, HTML, CSS, and JavaScript web interface for straightforward image submission and result readability.",
        "Assisted in integrating a hospital and specialist recommendation feature to locate nearby dermatology clinics.",
      ],
      stack: ["Python", "Machine Learning", "React.js", "HTML5", "CSS3", "JavaScript"],
      metric: "92% reported accuracy (final-year evaluation)",
      repoUrl: "https://github.com/rohitmariyan951-cloud/skin-disease-ml-pipeline",
      disclaimer:
        "Educational academic prototype and synthetic-data pipeline repo — not a certified medical diagnostic tool.",
    },
    "legacy-php": {
      tag: "02 · Web Modernization · 2026",
      title: "Legacy Website Modernization & Admin Panel Development",
      summary:
        "Updated an older PHP and MySQL website alongside its administration panel to improve compatibility, maintainability, and daily content-management workflows.",
      problem:
        "Legacy PHP sites accumulate compatibility issues and rigid admin screens that slow down routine maintenance and risk fragile updates.",
      approach: [
        "Audited legacy PHP templates and MySQL queries to identify compatibility and maintenance bottlenecks.",
        "Updated the administration panel and cleaner CRUD flows backed by MySQL.",
        "Built a sanitized public starter repo demonstrating PDO prepared statements and XSS-safe escaping.",
      ],
      stack: ["PHP", "MySQL", "PDO", "HTML5", "CSS3", "JavaScript"],
      metric: "Sanitized public starter live on GitHub",
      repoUrl: "https://github.com/rohitmariyan951-cloud/php-mysql-admin-starter",
      disclaimer:
        "Interactive Before / After view represents the modernization pattern — zero proprietary client data shown.",
    },
    "sales-analytics": {
      tag: "03 · Data Analytics · 2026",
      title: "SQL + Python Retail Sales Analytics",
      summary:
        "End-to-end zero-dependency analytics pipeline generating a 500-order synthetic retail dataset, running 6 business SQL queries in SQLite, and compiling both REPORT.md and an interactive HTML bar-chart dashboard.",
      problem:
        "Raw transactional records rarely tell a story on their own. Businesses need repeatable SQL reporting covering revenue mix, city trends, and return rates.",
      approach: [
        "Built generate_data.py to create a reproducible 500-order SQLite database and CSV export.",
        "Authored 6 analytical SQL queries (executive KPIs, category mix, monthly trends, city performance, payment share, top customers).",
        "Automated REPORT.md and standalone dashboard.html generation with zero external dependencies.",
      ],
      stack: ["Python", "SQL", "SQLite", "Data Analysis", "HTML / CSS"],
      metric: "INR 21.91L net revenue analyzed across 414 completed orders (7.8% return rate)",
      repoUrl: "https://github.com/rohitmariyan951-cloud/sql-python-sales-analytics",
      disclaimer:
        "Built on reproducible synthetic retail orders for transparent portfolio demonstration.",
    },
    "digital-marketing": {
      tag: "04 · Freelance · 2024 – Present",
      title: "Digital Marketing & Brand Promotion",
      summary:
        "Independent freelance work creating social media content and executing digital promotion campaigns to strengthen online brand visibility and audience consistency.",
      problem:
        "Emerging brands and creators often struggle to stay consistent online and communicate a memorable visual voice.",
      approach: [
        "Planned and created social media content tailored to mobile-first audience behavior.",
        "Executed organic promotional campaigns focused on clarity, identity, and steady posting cadence.",
        "Iterated formats based on real engagement feedback — sharpening communication and product presentation.",
      ],
      stack: ["Social Media Strategy", "Content Production", "Brand Positioning", "Communication"],
      metric: "Active freelance engagement (2024 – Present)",
      repoUrl: "",
      disclaimer: "Campaign sample links can be plugged straight into profile-data.js anytime.",
    },
  },

  /**
   * Real YouTube music releases!
   * The page automatically fetches the official video title from YouTube oEmbed
   * when opened online, and falls back to `fallbackTitle` if offline.
   */
  songs: [
    {
      index: "01",
      videoId: "eEIkDBFn33k",
      url: "https://youtu.be/eEIkDBFn33k?si=Y8-_atY1O2QNFmDB",
      fallbackTitle: "Rohit Mariyan - Nagaradhey FT. RICH (Official Audio)",
      label: "YouTube · Music Release",
      note: "Play inline or open directly on YouTube.",
    },
    {
      index: "02",
      videoId: "gZ1fSZMTx1g",
      url: "https://youtu.be/gZ1fSZMTx1g?si=_e8qvs0YHPANxciJ",
      fallbackTitle: "You Still My Star — Rohit Mariyan",
      label: "YouTube · Music Release",
      note: "Play inline or open directly on YouTube.",
    },
  ],
};
