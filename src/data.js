// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Farhan Labib',
  handle: 'NoobCrow',
  role: 'Junior Penetration Tester / Cyber Security Analyst',
  location: 'Dhaka, Bangladesh',
  email: 'labibfarhan285@gmail.com',
  github: 'https://github.com/NoobCrow',
  linkedin: 'https://linkedin.com/in/labibfarhan',
  tryhackme: 'https://tryhackme.com/p/labibfarhan285',
  cv: '/Farhan_Labib_CV.pdf',
  tagline:
    'Final-year CSE student at AUST focused on offensive security. I break web apps, servers and binaries in authorized labs, and build systems that are secure by design.',
  summary:
    'Final-year Computer Science and Engineering student at AUST (graduating Dec 2026) with hands-on practice in web application security (SQLi, XSS, CSRF, SSRF, XXE, JWT and API attacks on PortSwigger labs), authorized server pentesting on Kali Linux and Docker, and CTF reverse engineering. CTF finalist and NASA Space Apps Challenge 2026 Global Nominee. Seeking a Junior Penetration Tester or Cyber Security Analyst role, with a long-term goal in cybersecurity research.',
}

export const stats = [
  { value: 'Global Nominee', label: 'NASA Space Apps Challenge 2026' },
  { value: '15th', label: 'BUP CSE FEST 2026 CTF finalist' },
  { value: 'Top 30%', label: 'TryHackMe global ranking' },
  { value: '5', label: 'authorized server-pentest labs' },
]

export const skills = [
  {
    title: 'Security tools',
    items: [
      'Burp Suite', 'Nmap', 'Metasploit', 'SQLmap', 'Gobuster', 'ffuf', 'Wireshark',
      'John the Ripper', 'Impacket', 'Ghidra', 'radare2', 'gdb/pwndbg', 'checksec', 'steghide',
    ],
  },
  {
    title: 'Security concepts',
    items: [
      'OWASP Top 10', 'SQL Injection', 'XSS', 'CSRF', 'SSRF', 'XXE', 'Business logic flaws',
      'JWT attacks', 'Active Directory attacks', 'Windows privilege escalation',
      'API security (REST/GraphQL)', 'CVE / CVSS / EPSS', 'Server misconfiguration',
      'Binary reverse engineering', 'Steganography', 'Applied cryptography (AES-GCM, HKDF)',
    ],
  },
  {
    title: 'Languages & scripting',
    items: ['Python', 'JavaScript / Node.js', 'Solidity', 'LaTeX'],
  },
  {
    title: 'Environments & other',
    items: [
      'Linux (Kali)', 'Windows', 'Docker', 'Raspberry Pi OS', 'PyTorch', 'OpenCV',
      'Hardhat', 'Hyperledger Besu', 'Git / GitHub',
    ],
  },
]

export const experience = [
  {
    title: 'AI-Driven Cybersecurity and Ethical Hacking Career Track (Batch 11)',
    org: 'Ostad',
    role: 'Trainee',
    period: 'Completed Dec 2026',
    stack: ['Kali Linux', 'Burp Suite', 'Docker'],
    points: [
      'Completed hands-on modules on web fundamentals, OWASP and LLM security, SQL injection, XSS/CSRF, SSRF/XXE/business logic, API and JWT security, and server and infrastructure pentesting.',
      'Solved PortSwigger labs for every module, including Oracle UNION-based SQLi and five JWT attacks (unverified signature, alg:none, weak signing key, kid path traversal, jwk header injection), each documented with screenshots and write-ups.',
      'Ran five authorized server-pentest labs on a self-hosted Kali VM against Docker targets (Tomcat, Jenkins), prioritising findings with CVE/CVSS/EPSS research and misconfiguration checklists.',
    ],
  },
  {
    title: 'Corporate Business & Enterprise Solution (offer)',
    org: 'Smart Technologies (BD) Ltd.',
    role: 'Internship offer',
    period: '2026',
    stack: [],
    points: [],
  },
  {
    title: 'Freelance: data research, web data collection, video editing',
    org: 'Freelancer.com',
    role: 'Freelancer',
    period: 'Sep 2022 – Dec 2023',
    stack: [],
    points: [
      '5.0 rating with 100% on-time and on-budget delivery for private clients.',
    ],
  },
  {
    title: 'Student Representative, CSE Department',
    org: 'Ahsanullah University of Science and Technology',
    role: 'Leadership',
    period: 'Batch 1.1 – 2.2',
    stack: [],
    points: [],
  },
]

export const featured = [
  {
    name: 'BioSecMed',
    cats: ['Security', 'Research'],
    kicker: 'Thesis · Security architecture',
    desc: 'Secure medical records using facial biometrics, blockchain access control and cryptographic key derivation. Supervised by Ms. Syeda Shabnam Hasan; related research submitted to ICISET 2026.',
    points: [
      'Face-biometric pipeline (capture, alignment, embedding, fuzzy-extractor binarization) feeding an HKDF-SHA256 key-derivation stage.',
      'AES-256-GCM record encryption at ~0.029 ms encrypt / ~0.035 ms decrypt per record.',
      '431-line Solidity contract: patient registration, three-lock access control, consent management and dual-key emergency access, deployed on a local Hyperledger Besu network.',
    ],
    tags: ['Python', 'Solidity', 'Hardhat', 'Hyperledger Besu', 'HKDF-SHA256', 'AES-256-GCM'],
    links: [],
  },
  {
    name: 'StudyRoute',
    cats: ['Security', 'AI/ML'],
    kicker: 'FinTechathon 2026 · Secure AI agent',
    desc: 'Sandbox assistant that ranks payment providers by true total cost and plans tuition payments around deadlines for students abroad.',
    points: [
      'Security-first design: MFA approval for every payment, mock KYC gate, tamper-evident hash-chain audit log with a verify button, per-payment compliance reports.',
      'The fine-tuned model only reads intent. Plain code validates every value and only the human approves money movement.',
    ],
    tags: ['Python', 'LLM fine-tuning', 'Reinforcement learning (Double DQN)'],
    links: [
      { label: 'Code', href: 'https://github.com/NoobCrow/StudyRoute' },
      { label: 'Live demo', href: 'https://studyroute.bot-keep.xyz/' },
    ],
  },
  {
    name: 'Delta Sentinels',
    cats: ['Research'],
    kicker: 'NASA Space Apps Challenge 2026 · Global Nominee',
    desc: 'Flood resilience for Bangladesh, built for the "Dancing with the SARs" challenge (NASA-ISRO NISAR radar remote sensing).',
    points: [
      'Combined satellite flood data with network analysis to identify when villages may become cut off and when emergency aid needs to arrive.',
      'Team of 3; selected as a Global Nominee from the Dhaka event.',
    ],
    tags: ['Satellite flood data', 'Network analysis', 'Team of 3'],
    links: [],
  },
  {
    name: 'FireBot',
    cats: ['Embedded', 'AI/ML'],
    kicker: 'Embedded AI · Robotics',
    desc: 'Autonomous fire-fighting robot with real-time fire detection and tracking on a Raspberry Pi 4.',
    points: [
      'NCNN-optimized YOLOv8 model for on-device detection.',
      'Closed-loop pan-tilt tracker (proportional control, EMA smoothing, nearest-target selection) that keeps the camera locked on a moving flame.',
      'Fixed a detection-dropout bug caused by Picamera2 auto-exposure/AWB reconvergence by locking AE/AWB during tracking and adding a grace-frame buffer.',
    ],
    tags: ['Python', 'Raspberry Pi 4', 'YOLOv8 (NCNN)', 'OpenCV', 'Picamera2', 'gpiozero'],
    links: [],
  },
  {
    name: 'Chest Disease Detection',
    cats: ['AI/ML', 'Research'],
    kicker: 'Deep learning · Medical imaging',
    desc: 'Chest X-ray classifier (COVID-19, Pneumonia, Tuberculosis, Normal). Four models trained and benchmarked on GPU; a weighted ensemble reached ~90.27% accuracy.',
    points: [
      'Extended into the group thesis: seven architectures, five seeds, a leakage-controlled split, shortcut tests and Grad-CAM++ explanations.',
      'The thesis also tested on two external datasets and reports honestly that the scores did not transfer, so it is not a clinical tool.',
    ],
    tags: ['Python', 'PyTorch', 'ResNet50', 'EfficientNet', 'DenseNet', 'ViT'],
    links: [],
  },
  {
    name: 'EDokan',
    cats: ['Web'],
    kicker: 'Full-stack · MERN',
    desc: 'E-commerce app with JWT authentication and role-based Admin/Buyer access.',
    points: [],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    links: [
      { label: 'Code', href: 'https://github.com/NoobCrow/Project-CSE-2200' },
      { label: 'Live demo', href: 'https://project-cse-2200-ui.vercel.app/' },
    ],
  },
]

export const securityLab = {
  tryhackme: [
    {
      title: 'Active Directory',
      text: 'Fusion Corp (Hard), Operation Endgame (Hard), Attacktive Directory (Medium): enumeration, Kerberos attacks and credential dumping with Impacket secretsdump.',
    },
    {
      title: 'Windows exploitation & privilege escalation',
      text: 'Blue (MS17-010 with Metasploit) and Blueprint (escalation to Administrator).',
    },
    {
      title: 'Fundamentals',
      text: 'Encryption – Crypto 101 and Offensive Security Intro. Most-used tools: Nmap, Gobuster, John the Ripper.',
    },
  ],
  portswigger: [
    'SQL injection, including Oracle UNION-based',
    'XSS and CSRF',
    'SSRF and XXE',
    'JWT: unverified signature, alg:none, weak key, kid path traversal, jwk header injection',
  ],
}

export const achievements = [
  {
    date: 'Nov 2026',
    title: 'NASA Space Apps Challenge 2026: Global Nominee',
    text: 'Team Delta Sentinels. Galactic Problem Solver certificate.',
  },
  {
    date: 'Sep 2026',
    title: 'BUP CSE FEST 2026 CTF: Finalist, 15th place',
    text: 'Fest of 2,000+ students from universities across Bangladesh.',
  },
  {
    date: 'Jul 2026',
    title: 'BDSec CTF 2026: 197th of 545 teams',
    text: 'Team Shield_Tech. Solved reverse engineering challenges, including recovering a flag by algebraic inversion of a binary check.',
  },
  {
    date: 'Aug 2023',
    title: '2nd place (Junior), CEFALO Intra AUST Programming Contest',
    text: 'AUST CSE Carnival.',
  },
]

export const education = [
  {
    degree: 'B.Sc. in Computer Science and Engineering',
    school: 'Ahsanullah University of Science and Technology (AUST), Dhaka',
    period: 'Sep 2022 – Dec 2026 (expected)',
    note: 'CGPA 3.207',
  },
  {
    degree: 'HSC 2022',
    school: 'Notre Dame College, Dhaka',
    period: '',
    note: 'GPA 5.00 / 5.00',
  },
  {
    degree: 'SSC 2019',
    school: 'RAJUK Uttara Model College',
    period: '',
    note: 'GPA 5.00 / 5.00',
  },
]

// Certificates. To link the real certificate, put the PDF/image in public/certs/ and set file: 'name.pdf'.
export const certificates = [
  {
    title: 'AI-Driven Cybersecurity and Ethical Hacking Career Track',
    issuer: 'Ostad, Batch 11',
    date: 'Dec 2026',
    note: 'Web fundamentals, OWASP and LLM security, SQLi, XSS/CSRF, SSRF/XXE, API and JWT security, server pentesting.',
    file: '',
  },
  {
    title: 'Galactic Problem Solver',
    issuer: 'NASA Space Apps Challenge 2026 (Team Delta Sentinels)',
    date: 'Nov 2026',
    note: 'Global Nominee, Dhaka event.',
    file: '',
  },
]

// Real recommendations only. The Testimonials section stays hidden while this list is empty.
// Example: { quote: '...', name: 'Full Name', role: 'Title, Organisation' }
export const testimonials = []

// AI / machine-learning work. Everything here comes from your CV and thesis.
export const aiLab = {
  intro:
    'I train and evaluate models, then ask what could go wrong: leakage, shortcuts, distribution shift and model misuse. The security mindset carries into the AI work.',
  projects: [
    {
      name: 'Chest X-ray classification',
      kicker: 'Group thesis · Deep learning',
      metric: '~90.27%',
      metricLabel: 'weighted-ensemble accuracy',
      task: 'Four-class classification: COVID-19, Pneumonia, Tuberculosis, Normal.',
      models: ['ResNet50', 'EfficientNet', 'DenseNet', 'ViT-Base'],
      steps: [
        ['Train', 'Four models trained and benchmarked on GPU with PyTorch.'],
        ['Combine', 'Weighted ensemble of the models, reaching ~90.27% accuracy.'],
        ['Stress-test', 'Thesis extension: seven architectures, five seeds, a leakage-controlled split and shortcut tests.'],
        ['Explain', 'Grad-CAM++ heatmaps to see what the models actually look at.'],
      ],
      note: 'Tested on two external datasets: the scores did not transfer, and the thesis says so. It is a research result, not a clinical tool.',
      tags: ['Python', 'PyTorch', 'Grad-CAM++', 'Ensembles'],
    },
    {
      name: 'FireBot vision',
      kicker: 'Edge AI · Real-time detection',
      metric: 'YOLOv8',
      metricLabel: 'NCNN-optimized, on Raspberry Pi 4',
      task: 'Detect and track a moving flame in real time on a small embedded board.',
      models: ['YOLOv8', 'NCNN'],
      steps: [
        ['Optimize', 'YOLOv8 converted to NCNN so it runs on-device on a Raspberry Pi 4.'],
        ['Track', 'Pan-tilt control loop: proportional control, EMA smoothing, nearest-target selection.'],
        ['Debug', 'Found camera auto-exposure/AWB reconvergence was dropping detections; locked AE/AWB while tracking and added a grace-frame buffer.'],
      ],
      note: 'The hard part was not the model. It was the camera, the control loop and the failure modes around it.',
      tags: ['Python', 'OpenCV', 'Picamera2', 'gpiozero'],
    },
    {
      name: 'StudyRoute agent',
      kicker: 'FinTechathon 2026 · LLM + reinforcement learning',
      metric: 'Double DQN',
      metricLabel: 'plus a fine-tuned LLM',
      task: 'Rank payment providers by true total cost and plan tuition payments around deadlines.',
      models: ['Fine-tuned LLM', 'Double DQN'],
      steps: [
        ['Fine-tune', 'LLM fine-tuned to read user intent only.'],
        ['Plan', 'Reinforcement learning (Double DQN) for payment-timing decisions.'],
        ['Contain', 'Plain code validates every value; a human approves every payment (MFA).'],
      ],
      note: 'Designed so the AI never moves money on its own, with a tamper-evident audit log to prove it.',
      tags: ['Python', 'LLM fine-tuning', 'Reinforcement learning'],
      links: [
        { label: 'Code', href: 'https://github.com/NoobCrow/StudyRoute' },
        { label: 'Live demo', href: 'https://studyroute.bot-keep.xyz/' },
      ],
    },
  ],
}

// Repos on your GitHub profile that you do not want listed in the live GitHub section.
export const hiddenRepos = ['test']
