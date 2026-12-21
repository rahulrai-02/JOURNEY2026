/**
 * ============================================================================
 * 2026 — THE JOURNEY | Central Timeline Data
 * ============================================================================
 *
 * Edit this file to update the timeline.
 * - Add, edit, remove, or reorder items in `TIMELINE_DATA.milestones`.
 * - Multiple milestones in the same month are supported automatically.
 * - Available icons: "compass", "code", "layers", "users", "sparkles",
 *   "globe", "book", "award", "palette", "chart"
 * - Muted palette:
 *   Blue:   "#3B6E9C"
 *   Teal:   "#2C7A7B"
 *   Orange: "#C06C3B"
 *   Green:  "#3B7A57"
 *   Purple: "#6B5B95"
 *
 * NOTE: The entries below are sample placeholders. Replace them with your
 * actual 2026 projects and milestones.
 */

window.TIMELINE_DATA = {
  meta: {
    title: "2026 — THE JOURNEY",
    subtitle: "Our Year in Projects & Achievements."
  },

  milestones: [
    {
      id: "feb-polytechnic-bigdata",
      month: "February",
      date: "February 2026",
      title: "Big Data & Data Science — Govt. Polytechnic Faculty",
      category: "FutureSkills PRIME",
      description: "5-day training for 79 faculty across 19 colleges and 14+ districts under DTE Punjab.",
      icon: "chart",
      color: "#EAB308",
      details: "Conducted a 5-day training programme on Big Data & Data Science at NIELIT Ropar for Government Polytechnic faculty across Punjab (3 batches, Feb 2026), under FutureSkills PRIME × DTE Punjab—paired with a production Flask 3.x & Python 3.11 analytical dashboard (Dockerized on Hugging Face Spaces).",
      links: [
        {
          label: "DTE Polytechnic Live Dashboard",
          url: "https://nielitropar-dte.hf.space/"
        },
        {
          label: "DTE Dashboard GitHub",
          url: "https://github.com/lovnishverma/dte_dashboard"
        }
      ],
      highlights: [
        "3 consecutive batches across 3 weeks at NIELIT Ropar.",
        "79 faculty members trained from 19 colleges across 14+ districts.",
        "Participants included Lecturers, Senior Lecturers, HODs, and System Analysts.",
        "Live analytics dashboard built for district-wise, college-wise, and batch-wise tracking."
      ],
      breakdown: [
        {
          label: "INITIATIVE",
          title: "FutureSkills PRIME × DTE Punjab",
          description: "5-day training programme at NIELIT Ropar.",
          icon: "compass"
        },
        {
          label: "CURRICULUM",
          title: "Big Data & Data Science",
          description: "Upskilling polytechnic faculty for modern data curricula.",
          icon: "code"
        },
        {
          label: "BATCHES",
          title: "3 Consecutive Weeks",
          description: "Three structured batches delivered seamlessly.",
          icon: "layers"
        },
        {
          label: "REACH",
          title: "79 Faculty · 19 Colleges",
          description: "Spanning 14+ districts across Punjab.",
          icon: "globe"
        },
        {
          label: "FACULTY",
          title: "Lecturers, HODs & Analysts",
          description: "Experienced educators exploring data science.",
          icon: "users"
        },
        {
          label: "DASHBOARD",
          title: "DTE Polytechnic Live Dashboard",
          description: "Python 3.11, Flask 3.x & Docker on Hugging Face Spaces.",
          icon: "chart",
          url: "https://nielitropar-dte.hf.space/"
        },
        {
          label: "SOURCE CODE",
          title: "DTE Dashboard GitHub",
          description: "lovnishverma/dte_dashboard (MIT Licensed).",
          icon: "award",
          url: "https://github.com/lovnishverma/dte_dashboard"
        },
        {
          label: "TEAM WBL",
          title: "Team WBL Execution",
          description: "Rahul, Mridul, Vivek, Raju, Muskan, Pawneet, Dilpreet, Ravneet.",
          icon: "book"
        }
      ]
    },
    {
      id: "mar-scert-ict-training",
      month: "March",
      date: "March 2026",
      title: "SCERT Portal — ICT & Digital Initiatives",
      category: "SCERT Punjab",
      description: "Live Flask & Leaflet.js dashboard tracking 333 teachers trained across 12 batches & 23 districts.",
      icon: "users",
      color: "#F27D16",
      details: "Real-time data visualization dashboard built with Python (Flask 3.0.3), Vanilla JS, Leaflet.js GeoJSON, Chart.js, and PapaParse for NIELIT Ropar × SCERT Punjab—tracking 333 educators across 12 training batches and 23 districts of Punjab.",
      links: [
        {
          label: "SCERT ICT Live Dashboard",
          url: "https://nielitropar-ict.hf.space/"
        },
        {
          label: "SCERT GitHub Repo",
          url: "https://github.com/rahulrai-02/Teachers-training-in-ICT-Digital-Initiatives"
        }
      ],
      highlights: [
        "333 teachers trained (380 target) across 12 batches and all 23 districts of Punjab.",
        "Interactive Punjab GeoJSON map (Leaflet.js) with district & batch filtering.",
        "Gender demographics, top designations, Photo Gallery, and CSV attendance export.",
        "Built with Flask 3.0.3, Python, Chart.js, PapaParse, and Vanilla JS."
      ],
      breakdown: [
        {
          label: "PARTNERS",
          title: "NIELIT Ropar × SCERT Punjab",
          description: "2-day intensive ICT & Digital Initiatives training programme.",
          icon: "compass"
        },
        {
          label: "REACH",
          title: "All 23 Districts · 333 Trained",
          description: "12 batches across Punjab (380 target, UDISE & designation tracking).",
          icon: "globe"
        },
        {
          label: "PUNJAB MAP",
          title: "Leaflet.js GeoJSON Map",
          description: "Interactive geographical distribution with district & batch filters.",
          icon: "layers"
        },
        {
          label: "ANALYTICS",
          title: "Chart.js & Demographics",
          description: "Live counts, gender demographics & designation analytics.",
          icon: "chart"
        },
        {
          label: "TECH STACK",
          title: "Flask 3.0.3 & PapaParse",
          description: "Python backend transforming raw CSV attendance into live views.",
          icon: "code"
        },
        {
          label: "GALLERY & CSV",
          title: "Photo Gallery & Data Export",
          description: "Batch-wise session photos and one-click CSV attendance export.",
          icon: "book"
        },
        {
          label: "LIVE PORTAL",
          title: "SCERT ICT Live Dashboard",
          description: "Hosted live on Hugging Face Spaces (nielitropar-ict.hf.space).",
          icon: "award",
          url: "https://nielitropar-ict.hf.space/"
        },
        {
          label: "SOURCE CODE",
          title: "GitHub Repository",
          description: "rahulrai-02/Teachers-training-in-ICT-Digital-Initiatives.",
          icon: "palette",
          url: "https://github.com/rahulrai-02/Teachers-training-in-ICT-Digital-Initiatives"
        }
      ]
    },
    {
      id: "may-indiaai-dashboard",
      month: "May",
      date: "May 2026",
      title: "IndiaAI & AIML Students Portal",
      category: "IndiaAI / AIML",
      description: "Full candidate & admin training portal with attendance, curriculum, assignment & practical hubs.",
      icon: "code",
      color: "#E03E73",
      details: "Interactive training and student portal built for IndiaAI / AIML cohorts (rahulrai-02.github.io-indiaaidasboard-), featuring dual Candidate & Admin dashboards, assignment and practical hubs, attendance tracking, curriculum, multi-language support, and XSS security.",
      links: [
        {
          label: "IndiaAI Live Portal",
          url: "https://rahulrai-02.github.io/rahulrai-02.github.io-indiaaidasboard-/"
        },
        {
          label: "IndiaAI GitHub Repo",
          url: "https://github.com/rahulrai-02/rahulrai-02.github.io-indiaaidasboard-"
        }
      ],
      highlights: [
        "Candidate & Admin login flows with dedicated dashboards and profile views.",
        "Assignment Hub, Practical Hub, Attendance tracking, and Training Curriculum.",
        "Built-in multi-language support (lang-support.js), gallery, and XSS security."
      ],
      breakdown: [
        {
          label: "CANDIDATES",
          title: "Candidate Dashboard & Login",
          description: "Student login, personal dashboard, and profile management.",
          icon: "users"
        },
        {
          label: "ADMIN",
          title: "Admin Control Dashboard",
          description: "Dedicated admin login and cohort management interface.",
          icon: "compass"
        },
        {
          label: "ASSIGNMENTS",
          title: "Assignment & Practical Hubs",
          description: "Candidate and admin hubs for assignments and practicals.",
          icon: "layers"
        },
        {
          label: "CURRICULUM",
          title: "Training Curriculum & Attendance",
          description: "Structured curriculum view paired with attendance tracking.",
          icon: "book"
        },
        {
          label: "SECURITY & I18N",
          title: "Lang Support & XSS Security",
          description: "Multi-language support (lang-support.js) and xss-security.js.",
          icon: "code"
        },
        {
          label: "MEDIA",
          title: "Gallery & About Pages",
          description: "Training photo gallery, about-us, and contact-us pages.",
          icon: "palette"
        },
        {
          label: "LIVE PORTAL",
          title: "IndiaAI Live Portal",
          description: "Published live on GitHub Pages.",
          icon: "globe",
          url: "https://rahulrai-02.github.io/rahulrai-02.github.io-indiaaidasboard-/"
        },
        {
          label: "SOURCE CODE",
          title: "GitHub Repository",
          description: "rahulrai-02/rahulrai-02.github.io-indiaaidasboard-.",
          icon: "award",
          url: "https://github.com/rahulrai-02/rahulrai-02.github.io-indiaaidasboard-"
        }
      ]
    },
    {
      id: "dec-punjab-iti-portal",
      month: "December",
      date: "December 2026",
      title: "Punjab ITI Student Registration & Classification Portal",
      category: "Punjab ITIs",
      description: "23-district ITI student portal with 2D Cross-Tab Matrix, Punjab map, A4 PDF slips & CSV export.",
      icon: "layers",
      color: "#66459B",
      details: "Official portal for collecting student details across Punjab ITIs (all 23 districts) with instant multi-dimensional classification, 2D Cross-Tab Matrix, interactive Punjab GeoJSON map, A4 PDF slips, Excel/CSV export, and full Admin control (Python/SQLite + Google Sheets/Pages).",
      links: [
        {
          label: "Punjab ITI Live Portal",
          url: "https://ravneetkour.github.io/punjab-iti-portal/"
        },
        {
          label: "Punjab ITI GitHub",
          url: "https://github.com/ravneetkour/punjab-iti-portal"
        }
      ],
      highlights: [
        "Covers all 23 districts of Punjab with interactive GeoJSON map.",
        "Multi-dimensional classification, 2D Cross-Tab Matrix, A4 PDF slips & Excel/CSV export.",
        "Supports Python + SQLite (Render) and GitHub Pages + Google Apps Script."
      ],
      breakdown: [
        {
          label: "COVERAGE",
          title: "All 23 Districts of Punjab",
          description: "Student registration & classification across Punjab ITIs.",
          icon: "globe"
        },
        {
          label: "ANALYTICS",
          title: "2D Cross-Tab Matrix",
          description: "Instant multi-dimensional student classification.",
          icon: "chart"
        },
        {
          label: "GEOJSON MAP",
          title: "23-District Punjab Map",
          description: "Interactive district visualization (punjab_districts.geojson).",
          icon: "compass"
        },
        {
          label: "EXPORTS",
          title: "A4 PDF Slips & Excel/CSV",
          description: "Printable A4 registration slips and spreadsheet exports.",
          icon: "book"
        },
        {
          label: "BACKEND",
          title: "Python/SQLite & Cloud Sync",
          description: "server.py (Render) and google_apps_script.gs cloud backend.",
          icon: "code"
        },
        {
          label: "ADMIN",
          title: "Admin Control Panel",
          description: "Protected admin settings and centralized submission management.",
          icon: "users"
        },
        {
          label: "LIVE PORTAL",
          title: "Punjab ITI Live Portal",
          description: "Published live on GitHub Pages (ravneetkour.github.io).",
          icon: "award",
          url: "https://ravneetkour.github.io/punjab-iti-portal/"
        },
        {
          label: "SOURCE CODE",
          title: "GitHub Repository",
          description: "ravneetkour/punjab-iti-portal on GitHub.",
          icon: "layers",
          url: "https://github.com/ravneetkour/punjab-iti-portal"
        }
      ]
    },
    {
      id: "jul-research",
      month: "July",
      date: "July 2026",
      title: "Sample: Mid-Year Exploration",
      description: "Reviewed first-half learnings and prototyped new interactive storytelling formats.",
      icon: "chart",
      color: "#6B5B95",
      details: "Placeholder summary for July research and mid-year reflection.",
      highlights: [
        "Sample note: Evaluated prototypes and refined second-half roadmap."
      ]
    },
    {
      id: "sep-system",
      month: "September",
      date: "September 2026",
      title: "Sample: Editorial Design System",
      description: "Unified typography, colour tokens, and reusable components across all web projects.",
      icon: "palette",
      color: "#3B6E9C",
      details: "Placeholder summary for September design system work.",
      highlights: [
        "Sample note: Documented shared visual standards."
      ]
    },
    {
      id: "oct-exhibition",
      month: "October",
      date: "October 2026",
      title: "Sample: Autumn Showcase",
      description: "Presented key 2026 experiments and digital tools in a curated interactive showcase.",
      icon: "globe",
      color: "#C06C3B",
      details: "Placeholder summary for October showcase milestone.",
      highlights: [
        "Sample note: Shared live demonstrations and project takeaways."
      ]
    },
    {
      id: "dec-journey-2026",
      month: "December",
      date: "December 2026",
      title: "2026 — The Journey Portal (JOURNEY2026)",
      category: "Showcase",
      description: "Interactive 8-node infographic connecting all 2026 projects, dashboards, and outcomes.",
      icon: "award",
      color: "#0067B8",
      details: "Built with pure HTML5, CSS3, Vanilla JavaScript, and SVG (zero dependencies)—featuring synchronized shooting-star connectors, outer-border collision shines, single-project 8-node drill-downs, and a unified Dashboards & Links bar.",
      links: [
        {
          label: "JOURNEY2026 Live",
          url: "https://rahulrai-02.github.io/JOURNEY2026/"
        },
        {
          label: "JOURNEY2026 Repo",
          url: "https://github.com/rahulrai-02/JOURNEY2026"
        }
      ],
      highlights: [
        "Pure HTML5, CSS3, Vanilla JS & SVG with zero external dependencies.",
        "8-node infographic with synchronized shooting-star connectors & drill-downs.",
        "Centralized editable timeline-data.js driving all views and live links."
      ],
      breakdown: [
        {
          label: "ARCHITECTURE",
          title: "Zero-Dependency Static App",
          description: "Pure HTML5, CSS3, Vanilla JS, and SVG—works offline or on GitHub Pages.",
          icon: "code"
        },
        {
          label: "DATA MODEL",
          title: "Central timeline-data.js",
          description: "Single editable JS file powering both Year View and Project Views.",
          icon: "layers"
        },
        {
          label: "MOTION",
          title: "Shooting-Star SVG Connectors",
          description: "Synchronized 3.6s outward star motion with outer-border collision shine.",
          icon: "compass"
        },
        {
          label: "INTERACTION",
          title: "Single-Project Drill-Down",
          description: "Clicking any project transforms the 8-node board to show only its details.",
          icon: "chart"
        },
        {
          label: "HUB",
          title: "Unified Dashboards & Links",
          description: "Connects all 2026 live portals and GitHub repos in one place.",
          icon: "globe"
        },
        {
          label: "RESPONSIVE",
          title: "Desktop, Tablet & Mobile",
          description: "Adapts cleanly across 1440px, 900px, and 375px viewports.",
          icon: "users"
        },
        {
          label: "LIVE SITE",
          title: "JOURNEY2026 Live",
          description: "Published via GitHub Pages (rahulrai-02.github.io/JOURNEY2026).",
          icon: "award",
          url: "https://rahulrai-02.github.io/JOURNEY2026/"
        },
        {
          label: "SOURCE CODE",
          title: "GitHub Repository",
          description: "rahulrai-02/JOURNEY2026 on GitHub.",
          icon: "book",
          url: "https://github.com/rahulrai-02/JOURNEY2026"
        }
      ]
    }
  ]
};
