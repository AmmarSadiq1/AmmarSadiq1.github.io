// ============================================================
//  src/data/portfolio.ts
//  Single source of truth for all portfolio content.
// ============================================================

// ─── Types ───────────────────────────────────────────────────

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: "work" | "project"; // 'project' for FYP / side-projects
  description: string;
  bullets: string[];
  tech: string[];
}

export interface SkillGroup {
  category: string;
  icon: string; // emoji or inline SVG string — used in skill card header
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string; // leave undefined if unknown
  category: "embedded" | "software" | "professional";
  credUrl?: string;
  badgeUrl?: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  grade: string;
  period: string;
  location: string;
}

export interface Stat {
  value: string;
  label: string;
}

// ─── Meta / Personal ─────────────────────────────────────────

export const meta = {
  name: "Ammar.S",
  initials: "A.S", // used for favicon monogram
  title: "Embedded & Control Systems Developer",
  tagline:
    "Building real-time, safety-critical embedded systems — from power-constrained aerial robots to high-power EV infrastructure.",
  email: "mammarsadiq2000@gmail.com",
  phone: "+92 332 7633258",
  location: "Lahore, Pakistan",
  linkedin: "https://www.linkedin.com/in/muhammad-ammar-sadiq/",
  github: "https://github.com/AmmarSadiq1",
  resumeUrl: "/assets/resume.pdf",
  avatarUrl: "/assets/profile.jpg",
};

// ─── About ───────────────────────────────────────────────────
// Shown in the About section as prose. Keep to 3–5 sentences.
// Written in first-person for a portfolio feel.

export const about = `
I'm an Embedded and Control Systems Developer with a background in Electrical Engineering and over 3 years of hands-on firmware experience. My work spans the full embedded stack — from writing bare-metal C on Cortex-M microcontrollers and designing FPGA IP cores in VHDL, to architecting safety-critical firmware for 200kW EV charging infrastructure. I thrive at the intersection of hardware and software, bringing both rigour and creativity to real-time systems where reliability is non-negotiable.
`;

// ─── Hero Stats ──────────────────────────────────────────────
// Displayed as accent-coloured stat cards in the About section.

export const stats: Stat[] = [
  { value: "3+", label: "Years of Experience" },
  { value: "13+", label: "Certifications" },
  { value: "3.59", label: "CGPA — BS Electrical Engineering" },
  { value: "400kW", label: "Multiport Converter Firmware" },
];

// ─── Experience ──────────────────────────────────────────────
// Listed in reverse chronological order (newest first).

export const experiences: Experience[] = [
  {
    company: "Powersoft19",
    role: "Embedded Software Developer",
    period: "Nov 2023 – Present",
    location: "Lahore, Pakistan",
    type: "work",
    description:
      "Architecting firmware for isolated high power density multi-port power converters for AI data centers and high-power EV charging infrastructure.",
    bullets: [
      "Power Electronics & Controls - Co-leading the R&D cycle for 'inversion' and 'power blending' feature of a High Power Density Isolated Multi-port Converter for AI data centers, overseeing GFM and GFL inverter control algorithms implementation, debugging, testing, and maturity.",
      "Firmware Development - Working on miscellaneous features with a team of engineers developing firmware for an Isolated Multi-port Converter.",
      "Software Development - Designed and developed a python based GUI tool for hardware testing data collection and analysis.",
      "Advanced DSP in hardware - Implemented fixed-point weighted average and sliding window filtering algorithms within FPGA fabric for low-latency signal conditioning in power control loops.",
      "Custom IP cores - Designed and implemented high-performance FPGA IP cores in VHDL, including a configurable-frequency PWM driver and a real-time ADC processing engine with averaging and min-max detection.",
      "System Scalability & Firmware evolution - Co-led firmware evolution from a single-port architecture to a centralized-distributed multi-port system, integrating replicated ports and developing a custom serial link protocol for hub-port synchronization.",
      "Inter-core synchronization - Engineered a custom synchronization architecture for bare-metal dual-core applications on the Zynq-7000 SoC, offloading blocking routines to a secondary core to avoid control loop disruption.",
      "EV charger's Liquid Cooling System - Architected and implemented safety-critical firmware for the Liquid Cooling System of a 200kW Level 3 EV charger, ensuring thermal stability under peak loads.",
    ],
    tech: [
      "C",
      "VHDL",
      "Python",
      "Zynq-7000 SoC",
      "Bare metal",
      "Vivado",
      "AXI4",
      "CAN",
      "UART",
      "SPI",
      "ADC/DMA",
      "MS Visio",
      "Draw.io"
    ],
  },
  {
    company: "FARIS",
    role: "Assistant Manager Electronics Design",
    period: "Apr 2023 – Oct 2023",
    location: "Rawalpindi, Pakistan",
    type: "work",
    description:
      "Led electronics design and firmware engineering for avionics test and instrumentation systems.",
    bullets: [
      "Testing & Instrumentation - Led development of a BLDC Thrust Stand to characterize motor profiles; designed custom Fault Data Recorder (FDR) tester tools to validate hardware integrity.",
      "Hardware Design - Designed two-layer PCBs in Altium and complex wiring harnesses in Visio for custom FDR tester hardware; developed HMI interfaces using Nextion Studio.",
      "Firmware Engineering - Developed robust firmware for STM32-based devices using STM32Cube and GNU Arm Toolchain, focusing on real-time sensor fusion and data logging.",
      "Protocol Decoding & Integration - Decoded and implemented the S-BUS protocol on STM32 platforms for high-speed radio signal capture; developed PC-side parsing utilities for MR-72 nano-Radar telemetry.",
    ],
    tech: [
      "C",
      "GNU Arm Toolchain",
      "STM32",
      "STM32Cube",
      "Altium Designer",
      "S-BUS",
      "UART",
      "I2C",
      "SPI",
      "Nextion HMI",
      "MS Visio",
    ],
  },
  {
    company: "PTPRI",
    role: "Intern Electrical Engineer",
    period: "Jun 2022 – Aug 2022",
    location: "Islamabad, Pakistan",
    type: "work",
    description:
      "Worked on control systems and high-fidelity simulation for precision instrumentation.",
    bullets: [
      "Control systems - Developed a closed-loop control system for precision magnetic field regulation.",
      "Modeling & Simulation - Identified super-capacitor parameters and performed high-fidelity simulations for capacitor-based voltage sensing circuits.",
    ],
    tech: ["MATLAB", "Simulink", "LTspice", "Control Systems"],
  },
  {
    company: "PIEAS — Final Year Project",
    role: "FYP Lead",
    period: "2022 – 2023",
    location: "Islamabad, Pakistan",
    type: "project",
    // TODO: Replace the description and bullets below with your actual FYP details.
    //       The CV had a Lorem ipsum placeholder here. The technologies are listed below.
    description: "Multi-rotor drone-swarm",
    bullets: [
      "Led the development of the multi-rotor drone-swarm. Demonstrated a triangular swarm formation, consisting of three drones, with the leader on front vertex broadcasting it's coordinates, followed by two followers on both flanks, intercepting the leader's co-ordinates and following optimal calculated trajectory to maintain triangular formation.",
    ],
    tech: ["Ardupilot", "Pixhawk", "Raspberry Pi", "nRF24 Radio", "GPS"],
  },
];

// ─── Education ───────────────────────────────────────────────

export const education: Education[] = [
  {
    institution:
      "Pakistan Institute of Engineering and Applied Sciences (PIEAS)",
    degree: "Bachelor of Science",
    field: "Electrical Engineering",
    grade: "CGPA: 3.59",
    period: "2019 – 2023",
    location: "Islamabad, Pakistan",
  },
];

// ─── Skills ──────────────────────────────────────────────────

export const skills: SkillGroup[] = [
  {
    category: "Languages & HDL",
    icon: "⌨️",
    items: ["C", "C++", "Python", "JavaScript/TypeScript", "VHDL", "Verilog"],
  },
  {
    category: "MCUs & SoCs",
    icon: "🔌",
    items: [
      "Zynq-7000 SoC",
      "STM32 (Cortex-M)",
      "ESP32",
      "Raspberry Pi",
      "Arduino",
    ],
  },
  {
    category: "RTOS & SDKs",
    icon: "⚙️",
    items: [
      "FreeRTOS",
      "Ardupilot",
      "STM32Cube",
      "ESP-IDF",
      "Xilinx IDE",
      "PlatformIO",
    ],
  },
  {
    category: "Protocols & Interfacing",
    icon: "📡",
    items: [
      "CAN",
      "Ethernet",
      "AXI4 Bus",
      "I2C",
      "UART",
      "SPI",
      "LVDS",
      "DMA",
      "ADC",
      "JTAG/SWD",
    ],
  },
  {
    category: "FPGA & EDA Tools",
    icon: "🧩",
    items: [
      "Vivado Design Suite",
      "Altium Designer",
      "KiCad",
      "Proteus",
    ],
  },
  {
    category: "Safety & Standards",
    icon: "🛡️",
    items: ["MISRA C/C++", "UL-1998 Functional Safety", "MATLAB Polyspace"],
  },
  {
    category: "Power Electronics & Controls",
    icon: "⚡",
    items: [
      "3-Phase Inverter Control",
      "DAB Matrix Converters",
      "SVPWM",
      "PLL",
      "PI Controllers",
      "6/12-sector Commutation",
    ],
  },
  {
    category: "Simulation & Modelling",
    icon: "📊",
    items: ["Simulink", "CoppeliaSim", "LTspice", "Proteus", "PLECS"],
  },
  {
    category: "Full-Stack & Backend",
    icon: "🌐",
    items: [
      "FastAPI",
      "REST APIs",
      "React",
      "Node.js",
      "Astro",
      "SQLite",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    category: "Tooling & Workflow",
    icon: "🛠️",
    items: [
      "Git",
      "VS Code",
      "GNU Arm Toolchain",
      "LaTeX",
      "Draw.io",
      "MS Visio",
    ],
  },
];

// ─── Certifications ──────────────────────────────────────────
// TODO: Add credUrl for each cert (Coursera / issuer verify links)
// TODO: Add badgeUrl if you have badge images (place in /public/assets/badges/)

export const certifications: Certification[] = [
  // ── Embedded Systems & Architecture ──
  {
    name: "Arm Cortex-M Architecture and Software Development Specialization",
    issuer: "ARM",
    category: "embedded",
    credUrl: "https://coursera.org/share/2b70bf4400139caf0dc1e243e547ed47",
    badgeUrl: "/assets/badges/arm-cortex-m-cert.jpeg",
  },
  {
    name: "Embedded Software and Hardware Architecture",
    issuer: "University of Colorado Boulder",
    category: "embedded",
    credUrl: "https://coursera.org/share/74bdfb5cac26e37042af0740678a91a4",
    badgeUrl: "/assets/badges/embedded-sw-hw-cert.jpeg",
  },
  {
    name: "Introduction to the Internet of Things and Embedded Systems",
    issuer: "UC Irvine",
    category: "embedded",
    credUrl: "https://coursera.org/share/f7da59fef0098f4c6378e0a4ae61f9f7",
    badgeUrl: "/assets/badges/intro-to-iot-and-embedded-systems-cert.jpeg",
  },
  {
    name: "Raspberry Pi Projects Specialization",
    issuer: "Johns Hopkins University",
    category: "embedded",
    credUrl: "https://coursera.org/share/00a1e6dc49b999ca0d76552ed4f62b5e",
    badgeUrl: "/assets/badges/rpi-projects-cert.jpeg",
  },

  // ── Software Engineering & Data Science ──
  {
    name: "C Programming with Linux Specialization",
    issuer: "Dartmouth College & Institut Mines-Télécom",
    category: "software",
    credUrl: "https://coursera.org/share/fbc89402fb8f13a79a5bf07d30b3fd1a",
    badgeUrl: "/assets/badges/c-with-linux-cert.jpeg",
  },
  {
    name: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI",
    category: "software",
    credUrl: "https://coursera.org/share/087b731e517463e990d1c95de3a5fd40",
    badgeUrl:
      "/assets/badges/supervised-ml-regression-classification-cert.jpeg",
  },
  {
    name: "Python for Everybody Specialization",
    issuer: "University of Michigan",
    category: "software",
    credUrl: "https://coursera.org/share/38ec03caadb9a5791d8f44d44af0721f",
    badgeUrl: "/assets/badges/python-for-everybody-cert.jpeg",
  },
  {
    name: "Introduction to Git and GitHub",
    issuer: "Google",
    category: "software",
    credUrl: "https://coursera.org/share/0ebedd8a63b2a7a997b9effe571c712e",
    badgeUrl: "/assets/badges/intro-to-git-github-cert.jpeg",
  },
  {
    name: "PEC Generative AI Training (Cohort-2)",
    issuer: "Pakistan Engineering Council",
    category: "software",
    credUrl:
      "https://quiz.ideagist.com/ideagist-certificate?cert_hash=6e4c542fe9563bff",
    badgeUrl: "/assets/badges/gen-ai-cert.jpg",
  },

  // ── Professional Development ──
  {
    name: "AI For Everyone",
    issuer: "DeepLearning.AI",
    category: "professional",
    credUrl: "https://coursera.org/share/aabc21cff45f076f56c05ad95bba427b",
    badgeUrl: "/assets/badges/ai-for-everyone-cert.jpeg",
  },
  {
    name: "What is Data Science?",
    issuer: "IBM",
    category: "professional",
    credUrl: "https://coursera.org/share/5cdf224083a1f82b01f5053452c25c24",
    badgeUrl: "/assets/badges/what-is-data-science-cert.jpeg",
  },
  {
    name: "Foundations: Data, Data, Everywhere",
    issuer: "Google",
    category: "professional",
    credUrl: "https://coursera.org/share/f043140975ce31c2e54b9f573ad75e51",
    badgeUrl: "/assets/badges/foundation--data-everywhere-cert.jpeg",
  },
  {
    name: "Get Started with Presentation Applications: PowerPoint",
    issuer: "SkillUp",
    category: "professional",
    credUrl: "https://coursera.org/share/584d23f7893d7d5954338f4e67eb1dc0",
    badgeUrl: "/assets/badges/get-started-with-presentation-skills-cert.jpeg",
  },
];

// ─── Certification category labels (for filter tabs in UI) ───

export const certCategories: Record<Certification["category"], string> = {
  embedded: "Embedded & Architecture",
  software: "Software & Data Science",
  professional: "Professional Development",
};
