
import { ExperienceItem, Project, Service, SkillCategory } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];

export const THEME_DATA = {
  primaryColor: '#ff014f',
  bgDark: '#212428',
  bgLight: '#2b2d33',
  headingFont: 'Montserrat',
  bodyFont: 'Poppins',
  baseFontSize: 16
};

export const HERO_DATA = {
  name: "Jahid Hassan Babu",
  roles: [
    "Civil Engineer",
    "Construction Specialist",
    "Interior Designer"
  ],
  bio: "Detail-oriented 3.5+ years practical experience in architectural planning, interior design, RCC construction, and site execution. Skilled in producing build-ready drawings and ensuring cost efficiency.",
  image: "https://lh3.googleusercontent.com/d/1pJ5_Q4sZI4bSzvn4W0zHpNXbu_86t0lf",
  cvUrl: "https://drive.google.com/file/d/18cu8CtEuD6psimjC_4x0x50QMMbRUaXg/view?usp=drive_link"
};

export const ABOUT_DATA = {
  description: "I am a results-driven Civil Engineer with over 3.5 years of practical experience across Bangladesh. My expertise spans from large-scale bridge projects and high-rise residential towers to luxury interior fit-outs. I specialize in architectural layout preparation, RCC structural interpretation, and ensuring the highest standards of safety and quality on every site I manage.",
  experienceYears: "3.5+",
  projectsCompleted: "20+",
  image: "https://lh3.googleusercontent.com/d/19c1a7CZS1GHUOZZK88AOXc7pDYoe1LG8"
};

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Civil & Construction",
    skills: [
      { name: "RCC Structural Drawing Interpretation", percentage: 95 },
      { name: "BOQ Preparation & Quantity Take-Off", percentage: 92 },
      { name: "Site Supervision & Safety Compliance", percentage: 95 },
      { name: "Construction Estimation & Cost Control", percentage: 88 },
    ]
  },
  {
    title: "Architecture & Interior",
    skills: [
      { name: "Architectural Planning & Layout", percentage: 90 },
      { name: "Residential & Commercial Interior Design", percentage: 92 },
      { name: "2D Working & Detailed Drawing", percentage: 95 },
      { name: "3D Modeling & Visualization", percentage: 85 },
    ]
  },
  {
    title: "Software Proficiency",
    skills: [
      { name: "AutoCAD (Arch & Structural)", percentage: 95 },
      { name: "SketchUp / Lumion / Enscape", percentage: 80 },
      { name: "ETABS (Basic Analysis)", percentage: 70 },
      { name: "MS Excel (BOQ & Estimation)", percentage: 90 },
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 1,
    role: "Civil Engineer",
    company: "Lemon Décor & Design",
    period: "02/2025 - Present",
    description: "Architectural layout preparation, interior design drawings, and construction documentation. Supervising RCC and finishing works with strict drawing compliance.",
    achievement: "Streamlined progress reporting and client-contractor-consultant coordination for multiple high-end projects."
  },
  {
    id: 2,
    role: "Site Civil Engineer",
    company: "AL-BARAKA TOWER (B+G+15)",
    period: "03/2023 - 02/2025",
    description: "Managed site activities for a major residential high-rise. Responsible for BOQ preparation, cost estimation, and RCC structural supervision.",
    achievement: "Successfully coordinated finishing works and ensured 100% adherence to architectural specifications."
  },
  {
    id: 3,
    role: "Junior Civil Engineer",
    company: "Sagar Info Builders Ltd. (Two Span I-Girder Bridge)",
    period: "06/2021 - 02/2023",
    description: "Involved in site supervision of bridge construction. Managed workforce, quality control, and measurement of materials.",
    achievement: "Maintained rigorous HSE compliance and safety management protocols during critical construction phases."
  }
];

export const EDUCATION_DATA: ExperienceItem[] = [
  {
    id: 1,
    role: "Diploma in Civil Engineering",
    company: "Tangail Polytechnic Institute",
    period: "2017 - 2021",
    description: "Focus on structural engineering and construction technology.",
    achievement: "GPA: 3.60 Out of 4.00"
  },
  {
    id: 2,
    role: "SSC in Science (General Electrical Works)",
    company: "Technical School And College, Kurigram",
    period: "2015 - 2017",
    description: "Foundation in science and technical vocational training.",
    achievement: "GPA: 4.54 Out of 5.00"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "AL-BARAKA High-Rise",
    category: "Construction",
    description: "Supervision of a B+G+15 residential tower, focusing on structural integrity and RCC casting.",
    images: [
      "https://picsum.photos/800/600?random=11",
      "https://picsum.photos/800/600?random=12",
      "https://picsum.photos/800/600?random=13"
    ]
  },
  {
    id: 2,
    title: "I-Girder Bridge Project",
    category: "Technical",
    description: "Site management and measurement for a Two Span I-Girder Bridge construction.",
    images: [
      "https://picsum.photos/800/600?random=31",
      "https://picsum.photos/800/600?random=32",
      "https://picsum.photos/800/600?random=33"
    ]
  },
  {
    id: 3,
    title: "Premium Office Interior",
    category: "Interior",
    description: "Bespoke interior design and visualization for a modern commercial workspace.",
    images: [
      "https://picsum.photos/800/600?random=21",
      "https://picsum.photos/800/600?random=22",
      "https://picsum.photos/800/600?random=23"
    ]
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: 1,
    title: "Architectural Planning",
    description: "Precision 2D drafting and space optimization using AutoCAD for build-ready drawings.",
    icon: "layers",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518005020481-a78a8b15792a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    id: 2,
    title: "Site Management",
    description: "Comprehensive supervision of RCC construction, finishing works, and safety protocols.",
    icon: "hammer",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    id: 3,
    title: "BOQ & Estimation",
    description: "Expert quantity take-off and cost estimation using MS Excel to ensure budget efficiency.",
    icon: "calculator",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1454165833767-027ffea702be?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
    ]
  }
];

export const CONTACT_DATA = {
  location: "House No:-76, Sawdagar Para, Kurigram Sadar, Rangpur.",
  phone: "01716437904",
  email: "jahidhassanbabucivil31@gmail.com",
  linkedin: "https://www.linkedin.com/in/jahid-hassan-babu-914010298/",
  facebook: "https://www.facebook.com/js.jahid.hassan.212162",
  twitter: "https://x.com/jahidhassanbabu",
  whatsapp: "https://wa.me/8801716437904"
};
