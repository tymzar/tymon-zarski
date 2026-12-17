import { Icons } from "@/components/icons";
import { HomeIcon, Book } from "lucide-react";

export const DATA = {
  name: "Tymon Lesław Żarski",
  initials: "TŻ",
  nick: "tymzar",
  url: "https://tymonzar.ski",
  location: "Zurich, Switzerland",
  description:
    "Tymon Lesław Żarski is a senior software engineer in Zurich building AI products for Swiss financial institutions and Poland’s public sector.",
  hero: {
    eyebrow: "Senior software engineer in Zurich, Switzerland",
    headline: "I’m happiest somewhere between an idea and a working product.",
    paragraphs: [
      "I’m Tymon, a software engineer based in Zurich. I love building products, experimenting with AI and figuring out how the two fit together. These days, I spend most of my time making sense of documents.",
      "At Hypodossier, I build **Document AI** tools that help Swiss banks and other financial institutions turn documents into structured data and automate the work that follows. At IDEAS, I led the development of AI tools for Poland’s public sector.",
      "I’m also the founding CTO of JobNab, and I build ResearchRadar in my spare time.",
    ],
  },
  cvUrl: "/Tymon_Zarski_CV.pdf",
  avatarUrl: "/me.png",
  skillGroups: {
    "Languages & frameworks": [
      "Python", "TypeScript", "JavaScript", "SQL", "FastAPI", "Django", "Node.js", "React", "Next.js",
    ],
    "AI & machine learning": [
      "PyTorch", "scikit-learn", "spaCy", "vLLM", "SGLang", "MCP", "RAG", "LiteLLM", "LangGraph",
    ],
    "Data & messaging": [
      "PostgreSQL", "pgvector", "Redis", "RabbitMQ", "Kafka", "Databricks", "PySpark", "Airflow",
    ],
    "Infrastructure & testing": [
      "Docker", "Kubernetes", "Terraform", "AWS", "Google Cloud", "Playwright", "Jest", "Sentry",
    ],
  } as const,
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    {
      href: "/blog",
      label: "Blog",
      icon: Book,
    },
  ],
  contact: {
    email: "tymon.zarski@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/tymzar/",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/tymzar/",
        icon: Icons.linkedin,

        navbar: true,
      },
      LeetCode: {
        name: "LeetCode",
        url: "https://leetcode.com/u/tzarski/",
        icon: Icons.leetcode,

        navbar: true,
      },
      ORCID: {
        name: "ORCID",
        url: "https://orcid.org/0009-0007-1651-833X",
        icon: Icons.orcid,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:tymon.zarski@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Hypodossier",
      href: "https://www.hypodossier.ch",
      badges: ["Django", "PyTorch"],
      location: "Zurich, Switzerland",
      title: "Senior Forward Deployed Engineer & Technical Product Owner",
      logoUrl: "/hypodossier.svg",
      start: "Jun 2025",
      end: "Present",
      description:
        "Swiss mortgage files arrive as stacks of PDFs. I turn them into structured data lenders can rely on, and I own the two integrations that three Swiss clients run in production. I also built a model that reads a floor plan and measures its net living area: a median error of 2.6%, with 76% of plans within 5%. A Swiss bank has piloted it.",
    },
    {
      company: "IDEAS Research Institute",
      href: "https://www.linkedin.com/company/ideas-research-institute",
      badges: ["Python", "vLLM"],
      location: "Zurich, Remote",
      title: "Senior Research Engineer",
      logoUrl: "/ideas.webp",
      start: "Aug 2025",
      end: "Present",
      description:
        "As part of a five-person team, I led the development of AI tools for Poland’s public sector. I work directly with the client, mentor junior engineers and take features from design through deployment. I built a system that extracts information from documents and anonymizes personal data. One example of our work is ExtrAct, which helps municipal staff review notarial deeds. It achieved about 95% extraction accuracy on over 350 real deeds. Poland’s Ministry of Digital Affairs reported that it was roughly five times faster than manual review.",
    },
    {
      company: "JobNab",
      logoUrl: "/jobnab.png",
      href: "https://jobnab.ai/",
      badges: ["TypeScript", "MCP"],
      location: "Zurich, Remote",
      title: "Founding CTO",
      start: "Nov 2025",
      end: "Present",
      description:
        "We watch 1,097 career pages so job seekers don’t have to. Then we found that 45.8% of our alerts were duplicates. I traced it to the model reading the same posting slightly differently on each run, and gave every job a stable identity instead. In a dry run it merged 2,549 duplicates without wrongly merging a single distinct job.",
    },
    {
      company: "Point72",
      href: "https://point72.com",
      badges: ["PySpark", "AWS"],
      location: "US, Remote",
      title: "Software/Data Engineer, MI Data",
      logoUrl: "/p72.png",
      start: "Oct 2024",
      end: "Jun 2025",
      description:
        "Equity analysts at one of the world’s ten largest hedge funds needed answers from 120+ geospatial datasets. I built the pipelines behind them and an AI assistant that lets analysts query and plot the data just by asking. I also built a lineage graph that traces every time series back to its source, so the team could investigate incidents and check data before it was published.",
    },
    {
      company: "mBank via mServices",
      href: "https://www.mbank.pl/",
      badges: ["React", "Python"],
      location: "Warsaw, Poland",
      title: "Senior Software Engineer",
      logoUrl: "/ms.png",
      start: "Jun 2021",
      end: "Sep 2024",
      description:
        "Three years at one of Poland’s largest banks. I led the rebuild of the NLP system behind mKanon, which classifies documents and reads their sentiment. I put 100+ design-system components under visual regression tests, and built a review tool that cut the time creative agencies spent uploading and revising assets by 70%.",
    },
    {
      company: "Onwelo",
      href: "https://onwelo.com",
      badges: ["Angular"],
      location: "Warsaw, Poland",
      title: "Front-end Developer Intern",
      logoUrl: "/onwelo.jpg",
      start: "Jul 2020",
      end: "Sep 2020",
      description:
        "A summer building banking apps in Angular and TypeScript, plus improvements to the internal app that organised the office during the pandemic.",
    },
  ],
  education: [
    {
      school: "Warsaw University of Technology",
      href: "https://www.pw.edu.pl/engpw",
      degree: "MSc in Applied Computer Science",
      logoUrl: "/wut.png",
      start: "Oct 2025",
      end: "Feb 2027 (expected)",
      description:
        "My thesis is CVDU, a model that answers questions about long, multi-page documents and points to the exact spot on the page behind each answer, so you can check it instead of trusting it. GPA so far: 4.47/5.",
      manuscripts: [
        {
          title: "CVDU: Context and Visual Document Understanding with Grounded Multi-Page Generation",
          abstract:
            "Answers questions across multi-page documents and cites the exact spot on the page where it found the evidence.",
        },
        {
          title: "Layout as Timing: Temporal Positional Codes for Spiking Document Understanding",
          abstract:
            "What if a network read a page’s layout through timing? This paper encodes where things sit on a page as when spiking neurons fire.",
        },
      ],
    },
    {
      school: "Warsaw University of Technology",
      href: "https://www.pw.edu.pl/engpw",
      degree: "BSc in Computer Science",
      logoUrl: "/wut.png",
      start: "Oct 2020",
      end: "Jun 2024",
      description:
        "Computer systems and networks, a Rector’s Scholarship in 2023–24 (top 8%) and a final GPA of 4.56/5. My thesis asked how to strip personal data out of text without destroying what it means. The paper below takes that question further.",
      publications: [
        {
          title:
            "Enhancing Privacy While Preserving Context in Text Transformations by Large Language Models",
          href: "https://doi.org/10.3390/info16010049",
          abstract:
            "How do you hide who someone is from a language model without confusing it? Artur Janicki and I swap sensitive details for realistic stand-ins, let the model do its work, then swap the originals back. The context survived in **93.23% of test cases**.",
          authors: "Tymon Żarski & Artur Janicki",
          date: "14 Jan 2025",
          publisher: "/mdpi.jpg",
          graphicalAbstractSrc: "/privacy-ga.png",
        },
      ],
    },
    {
      school: "Universitat Politècnica de València",
      href: "https://www.upv.es/",
      degree: "Exchange in Software Engineering",
      logoUrl: "/upv.jpg",
      start: "Sep 2022",
      end: "Jan 2023",
      description:
        "A semester of software engineering in Valencia. On the side, I mentored a junior React team at GoIT, running their code reviews and knowledge-sharing sessions.",
    },
  ],
  projects: [
    {
      title: "ResearchRadar",
      summary: "Every AI-generated research insight, traced back to the evidence in the paper. It started as our winning entry at IDEASHACK 2026.",
      mockups: {
        desktop: "/researchradar-desktop.webp",
        mobile: "/researchradar-mobile.webp",
      },
      date: "Jul 2026 – Present",
      href: "https://researchradar.dev/",
      description:
        "It began as a hackathon prototype: I led a team of four to first place among 20 teams at **IDEASHACK 2026**. Now it’s a live product. One model extracts claims from a paper, a second checks them independently, and every insight links back to its evidence. Calibrating it against EU technology-readiness ratings lifted agreement from **64% to 79%**.",
      technologies: ["Python", "Next.js", "pgvector", "Redis", "MCP"],
    },
    {
      title: "Harbor",
      summary: "Can a stylesheet run a neural network? This one reorders a page on your device, and matched JavaScript in 200 of 200 tests.",
      href: "https://github.com/tymzar/harbor",
      mockups: {
        desktop: "/harbor-desktop.webp",
        mobile: "/harbor-mobile.webp",
      },
      artworkBackground: "#c4d6dd",
      date: "Oct 2026",
      description:
        "A weekend experiment in how far CSS can go. A small neural network decides how to reorder an interface on the user’s device, and its forward pass runs entirely in CSS: **388 microseconds** per prediction, matching the JavaScript reference in all 200 tests.",
      technologies: ["CSS", "TypeScript"],
    },
    {
      title: "Replot",
      href: "https://replot.netlify.app/",
      summary: "Give it a floor plan, get back rooms, areas and layout as data you can check.",
      description:
        "Floor plans hold a lot of information that’s locked in pixels. Replot’s computer vision pipeline detects rooms, refines their boundaries and returns structured geometry. A Django API tracks each job, and a Next.js interface lets you inspect every result.\n\n[Read how it works](/blog/replot-floor-plans-to-structured-insight)",
      technologies: ["Python", "Django", "Next.js", "TypeScript", "OpenAPI"],
      mockups: {
        desktop: "/replot-desktop.webp",
        mobile: "/replot-mobile.webp",
      },
    },
    {
      title: "My portfolio",
      href: "https://tymonzar.ski/",
      description: "The site you’re on: my projects, research and writing in one place.",
      technologies: ["Next.js", "HeroUI", "Tailwind CSS", "MDX"],
      mockups: {
        desktop: "/portfolio-desktop.webp",
        mobile: "/portfolio-mobile.webp",
      },
    },
    {
      title: "Zielono Mi",
      description: "An online shop for a florist: fast server-rendered pages, Shopify for orders, and a CMS the owners can edit themselves.",
      technologies: ["Next.js", "Tailwind CSS", "GraphQL", "Decap CMS", "Shopify"],
      mockups: {
        desktop: "/wiazankiwience-1200x750.png",
        mobile: "/wiazankiwience-430x880.png",
      },
    },
    {
      title: "Monte Carlo option pricing",
      date: "Jun 2026",
      description:
        "How many simulations does it take to price an option? I priced European options on real market data, checked them against the Black–Scholes formula, and measured accuracy from **100,000 to 50 million paths**, plus the speed-up from 1 to 12 parallel processes on a SLURM cluster.",
      technologies: ["Python", "SLURM", "MPI"],
    },
    {
      title: "starter-web-extension",
      date: "Sep 2025",
      href: "https://github.com/tymzar/starter-web-extension",
      description:
        "A ready-to-go template for browser extensions with React, esbuild and Manifest V3, MIT-licensed. ResearchRadar’s extension for arXiv, bioRxiv and Overleaf is built on it.",
      technologies: ["TypeScript", "React", "esbuild"],
    },
  ],
};
