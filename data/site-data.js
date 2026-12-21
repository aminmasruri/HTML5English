/**
 * MyInspiraNotes English & Exam Prep — Site & Course CMS Data Store
 */
window.MYIN_DEFAULT_DATA = {
  "version": 3,
  "updatedAt": "2026-12-21T09:40:00+07:00",
  "theme": {
    "sidebarBgTop": "#20719c",
    "sidebarBgMid": "#185a7d",
    "sidebarBgBottom": "#0c354d",
    "sidebarText": "#ffffff",
    "sidebarActiveBg": "rgba(255, 245, 191, 0.16)",
    "sidebarActiveText": "#fff5bf",
    "brandPrimary": "#20719c",
    "brandDark": "#0c354d",
    "accentMagenta": "#b8296b",
    "accentGreen": "#248a62",
    "fontFamily": "Open Sans",
    "fontScale": 100
  },
  "branding": {
    "siteName": "MyInspiraNotes",
    "sidebarLogo": "logo_full_white.png",
    "headerLogo": "logo_full_blue.png",
    "footerLogo": "logo_myin.png",
    "copyrightTitle": "© 2026 MyInspiraNotes",
    "copyrightSub": "All rights reserved."
  },
  "menuTree": [
    {
      "id": "subj-toefl-itp-sentence-structure",
      "title": "Sentence Structure",
      "board": "toefl-itp",
      "qualification": "structure",
      "open": true,
      "topics": [
        {
          "id": "topic-toefl-itp-core-clauses",
          "title": "Core Clauses & Agreement",
          "open": true,
          "lessons": [
            "toefl-itp-subject-verb-agreement"
          ]
        }
      ]
    },
    {
      "id": "subj-toefl-ibt-reading",
      "title": "Academic Passages",
      "board": "toefl-ibt",
      "qualification": "reading",
      "open": false,
      "topics": []
    },
    {
      "id": "subj-ielts-academic-writing",
      "title": "Academic Writing",
      "board": "ielts",
      "qualification": "academic",
      "open": false,
      "topics": []
    },
    {
      "id": "subj-sat-english-conventions",
      "title": "Standard English Conventions",
      "board": "sat-english",
      "qualification": "reading-writing",
      "open": false,
      "topics": []
    },
    {
      "id": "subj-sat-maths-algebra",
      "title": "Algebra",
      "board": "sat-maths",
      "qualification": "math-domains",
      "open": false,
      "topics": []
    },
    {
      "id": "subj-eft-classroom-language",
      "title": "Classroom Language",
      "board": "english-for-teachers",
      "qualification": "classroom",
      "open": false,
      "topics": []
    }
  ],
  "lessons": {
    "toefl-itp-subject-verb-agreement": {
      "id": "toefl-itp-subject-verb-agreement",
      "slug": "toefl-itp-subject-verb-agreement",
      "status": "published",
      "title": "Subject–Verb Agreement Traps",
      "deliveryMode": "package",
      "packagePath": "lessons/toefl-itp/structure/sentence-structure/core-clauses/toefl-itp-subject-verb-agreement",
      "hasJs": false,
      "hasCss": false,
      "smartObjective": "Identify the true grammatical subject in complex TOEFL ITP sentences and choose the matching verb form with at least 85% accuracy.",
      "indicators": [
        {
          "text": "Strip away prepositional phrases and appositives to locate the true subject.",
          "slide": 0
        },
        {
          "text": "Distinguish singular and plural subjects in inverted and collective-noun structures.",
          "slide": 1
        },
        {
          "text": "Classify tricky TOEFL ITP subject phrases into singular vs. plural verb agreement.",
          "slide": 2
        },
        {
          "text": "Solve timed TOEFL ITP Structure & Written Expression exam-style questions.",
          "slide": 3
        }
      ]
    }
  }
};
