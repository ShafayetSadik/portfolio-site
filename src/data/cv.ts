// Single source of content for the site.
// Content comes from the academic CV and subsequent updates.
// Inline **double asterisks** mark bold text and are rendered by `rich()` in src/lib/rich.ts.

const currentJob = {
  company: 'ANTS Aerial Systems',
  role: 'Systems Engineer',
};

export const profile = {
  name: 'Shafayet Sadik Sowad',
  initials: 'SS',
  ...currentJob,
  position: `${currentJob.role} — UAV & Embedded Systems, Robotics and IoT`,
  status: 'Seeking PhD positions starting Fall 2027.',
  bio: [
    `I am an Electrical and Electronic Engineering graduate from the Islamic University of Technology (IUT) and a ${currentJob.role} at ${currentJob.company}, where I build autonomous drone systems, from custom path planners and Gazebo simulation to UAV photogrammetry and digital twin viewers.`,
    'My research interests are autonomous UAV inspection, path planning, UAV photogrammetry and 3D reconstruction, and machine learning for aerial perception.',
    'As an undergraduate, I applied machine learning and reinforcement learning to LTE handover optimization using real-world drive-test data, which led to one journal paper, three IEEE conference papers and an open dataset.',
  ],
  tagline:
    'Systems Engineer specializing in autonomous drones, embedded hardware, and multi-domain system integration.',
  summary:
    'EEE graduate and Systems Engineer specializing in autonomous drones, embedded hardware, and multi-domain system integration. Experienced in applying machine learning to wireless communication and UAV systems. Adept at bridging hardware and software, with a strong research drive and commitment to collaboration.',
  email: 'shafayetsadiksowad@gmail.com',
  phone: '+8801780622406',
  phoneDisplay: '+880 1780-622406',
  github: 'https://github.com/ShafayetSadik',
  githubHandle: 'ShafayetSadik',
  linkedin: 'https://www.linkedin.com/in/shafayet-sadik-sowad-ab61a2226/',
  scholar: 'https://scholar.google.com/citations?user=-nw0bygAAAAJ' as string | null,
  // Paste the full ORCID URL here, e.g. 'https://orcid.org/0000-0000-0000-0000'.
  orcid: null as string | null,
  cvFile: 'Shafayet_Sadik_Sowad_CV.pdf',
  // Cut-out photo (transparent background) in src/assets/. The original is in images/ (not committed).
  photo: 'portrait.png' as string | null,
};

// Top-bar links and dropdown groups, in page order. Link IDs match page sections.
export const sections = [
  { id: 'top', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'honors', label: 'Honors' },
  { id: 'skills', label: 'Skills' },
  {
    id: 'others',
    label: 'Others',
    children: [
      { id: 'certification', label: 'Certification' },
      { id: 'blog', label: 'Blog' },
      { id: 'talks-workshops', label: 'Talks & Workshops' },
      { id: 'pcb-designs', label: 'PCB Designs' },
    ],
  },
  { id: 'contact', label: 'Contact' },
];

// Background paragraphs, shown under Read more in the intro.
export const research = {
  statement: [
    `My work at ${currentJob.company} includes facade viewpoint generation, a custom drone path planner, Gazebo simulation, aerial thermography with ML pipelines, and converting UAV photogrammetry into OGC 3D Tiles for a web-based digital twin viewer.`,
    'My undergraduate research gave me experience in collecting real-world data and applying machine learning and reinforcement learning (classifiers, Q-learning, DQN and contextual bandits) to decision problems in cellular networks.',
  ],
};

// Research interests from the CV, each with an icon name from src/components/Icon.astro.
export const focusAreas = [
  { title: 'Autonomous UAV Inspection', icon: 'drone' },
  { title: 'Path Planning', icon: 'route' },
  { title: 'UAV Photogrammetry & 3D Reconstruction', icon: 'cube' },
  { title: 'Machine Learning for Aerial Perception', icon: 'scan-eye' },
  { title: 'Digital Twins', icon: 'layers' },
] as const;

export type PortfolioImage = {
  file: string;
  alt: string;
  caption?: string;
};

export type PortfolioEntry = {
  slug: string;
  title: string;
  description: string;
  images: PortfolioImage[];
};

type Work = PortfolioEntry & {
  imageSource?: { url: string; label: string };
};

type Job = {
  company: string;
  website: string;
  role: string;
  timeline: { level?: string; period: string }[];
  work: Work[];
};

export const experience: Job[] = [
  {
    ...currentJob,
    website: 'https://antsbd.com/',
    timeline: [
      { level: 'L1', period: 'Oct 2025 – Aug 2026' },
      { level: 'L2', period: 'Aug 2026 – Present' },
    ],
    work: [
      {
        slug: 'window-view-simulation',
        title: 'Drone-Based Window View Simulation',
        description: 'I built a drone workflow for previewing window views in real estate. It generates viewpoints along a building facade, plans a custom flight path between them, and runs the flight in Gazebo.',
        images: [],
      },
      {
        slug: 'photogrammetry-digital-twin',
        title: 'UAV Photogrammetry and Digital Twins',
        description: 'I developed software that converts drone-based photogrammetry into OGC 3D Tiles and makes the resulting site model viewable in a Three.js digital twin viewer.',
        images: [],
      },
      {
        slug: 'solar-aerial-thermography',
        title: 'Aerial Thermography for Solar Panels',
        description: 'I worked on drone-based infrared imaging for solar panel inspection. The workflow uses machine learning to analyze thermal images and identify hotspots for follow-up.',
        images: [],
      },
      {
        slug: 'gas-field-emission-measurement',
        title: 'Drone-Based CO₂ and Methane Measurement',
        description: 'I conducted site-level CO₂ and methane emission measurements across 3 gas fields (5 sites) using a DJI Matrice 400 with a custom gas-sensing payload, supporting OGMP 2.0 Level 5 methane reporting.',
        images: [],
      },
      {
        slug: 'drone-surveillance-system',
        title: 'Multi-Drone Surveillance System',
        description: 'I developed a drone surveillance system with real-time monitoring that combines video feeds and telemetry from multiple drones into a single system.',
        images: [],
      },
      {
        slug: 'solar-shading-analysis',
        title: 'Solar Shading Analysis',
        description: 'I developed a drone-based system for solar shading analysis.',
        images: [],
      },
      {
        slug: 'swarm-drone-light-shows',
        title: 'Swarm Drone Light Shows',
        description: 'I developed synchronized flight control and formation execution for drone swarms, including a custom tool for designing aerial light show choreography.',
        images: [],
      },
      {
        slug: 'agricultural-drone-spraying',
        title: 'Agricultural Drone Spraying',
        description: 'I planned and led agricultural drone spraying operations and field tests, including autonomous flight missions and precision mapping used to prepare for field operations.',
        images: [],
      },
      {
        slug: 'agricultural-drone-mapping',
        title: 'Agricultural Drone Mapping',
        description: 'I carried out drone mapping across approximately 100 km² of agricultural land, collecting aerial survey data for mapping and planning.',
        images: [],
      },
      {
        slug: 'ants-circuit-and-pcb-design',
        title: 'Circuit and PCB Design',
        description: 'I designed circuit schematics and PCBs, developed custom component libraries, and applied filtering, redundancy, and signal integrity practices.',
        images: [],
      },
      {
        slug: 'custom-payload-drones',
        title: 'Custom Payload Drones',
        description: 'I conducted R&D on drones carrying custom payloads.',
        images: [],
      },
      {
        slug: 'gps-denied-drones',
        title: 'GPS-Denied Drone Systems',
        description: 'I conducted R&D on drone systems that operate without GPS.',
        images: [],
      },
      {
        slug: 'counter-drone-systems',
        title: 'Counter-Drone Systems',
        description: 'I conducted R&D on counter-drone systems.',
        images: [],
      },
    ],
  },
  {
    company: 'Cybernetics Hi-Tech Solutions (Pvt.) Ltd.',
    website: 'https://cyberneticsbd.com/',
    role: 'R&D Engineer Intern',
    timeline: [{ period: 'Jun 2024 – Oct 2025' }],
    work: [
      {
        slug: 'motor-and-actuator-selection',
        title: 'Motor and Rotary Actuator Selection',
        description: 'I evaluated motors and rotary actuators against mechanical and electrical requirements. I used datasheets to compare speed and torque and select suitable gearboxes.',
        images: [],
      },
      {
        slug: 'drone-communication-systems',
        title: 'Drone Communication Systems',
        description: 'I supported R&D on drone communication systems and studied how SBUS, UART, USB, and MAVLink are used for control and data transfer.',
        images: [],
      },
      {
        slug: 'sensor-and-flight-controller-configuration',
        title: 'Sensor and Flight Controller Configuration',
        description: 'I configured LiDAR, optical flow sensor, and Pixhawk parameters for sensing and flight-control integration.',
        images: [],
      },
      {
        slug: 'cybernetics-circuit-design',
        title: 'Circuit and Schematic Development',
        description: 'I contributed to circuit design and schematic development, and assisted with custom schematic and library development, with exposure to commercial PCB design practices such as filtering, redundancy, and signal integrity.',
        images: [],
      },
      {
        slug: 'agv-research-review',
        title: 'AGV Research Review',
        description: 'I reviewed research papers for the AGV (automated guided vehicle) project to support technical understanding and system design decisions.',
        images: [],
      },
    ],
  },
];

type Project = PortfolioEntry & {
  tags: string[];
  url?: string;
  // Featured projects get a full row; the rest go in the "Other projects" line.
  featured?: boolean;
};

const repo = 'https://github.com/ShafayetSadik/Projects/tree/main/';

export const projects: Project[] = [
  {
    slug: 'lte-handover-optimization',
    title: 'Machine Learning-Driven Handover Optimization in LTE Networks',
    description:
      'Used supervised ML models, K-Means clustering, and Q-learning to predict and optimize LTE handovers, using real drive-test signal measurements from Dhaka.',
    tags: ['Machine Learning', 'Q-Learning', 'LTE'],
    url: repo + 'Machine%20Learning%20project%20',
    images: [],
  },
  {
    slug: 'mars-rover',
    title: 'Mars Rover',
    featured: true,
    description:
      'I designed custom PCBs and integrated the electrical and communications systems for Project Altair’s Mars rover. I also helped the software team develop its ROS 2 autonomous navigation stack.',
    tags: ['PCB Design', 'Autonomy', 'Comms'],
    url: repo + 'Mars%20Rover',
    images: [
      { file: 'mars-rover.webp', alt: 'Project Altair’s Mars rover prototype', caption: 'The Project Altair rover.' },
      { file: 'mars-rover-pcb.webp', alt: 'Printed circuit board developed for the rover', caption: 'One of the rover’s custom boards.' },
    ],
  },
  {
    slug: 'autonomous-slam-drone',
    title: 'Autonomous SLAM Drone',
    featured: true,
    description:
      'A quadcopter that uses RGB-D SLAM for 3D mapping. It combines a Pixhawk flight controller, a Raspberry Pi running ROS 2, an Intel RealSense D435, and an optical flow sensor.',
    tags: ['SLAM', 'Pixhawk', 'RealSense'],
    url: repo + 'Autonomous%20SLAM%20Drone',
    images: [
      { file: 'slam-drone.webp', alt: 'Autonomous SLAM drone and its onboard hardware', caption: 'The instrumented quadcopter.' },
      { file: 'slam-drone-prototype.webp', alt: 'The SLAM drone flying at night' },
    ],
  },
  {
    slug: 'underwater-rov',
    title: 'Underwater ROV Design',
    featured: true,
    description:
      'I designed and integrated the sensor, power, and communication systems for Project Aqua’s underwater ROV. My work included motor selection, power calculations, and onboard electronics.',
    tags: ['Power', 'Sensors', 'Comms'],
    url: repo + 'Underwater%20ROV',
    images: [
      { file: 'underwater-rov.webp', alt: 'Annotated rendering of Project Aqua’s underwater remotely operated vehicle', caption: 'Project Aqua’s ROV design.' },
      { file: 'underwater-rov-electronics.webp', alt: 'Diagram showing connections between the onboard controller and four motors' },
    ],
  },
  {
    slug: 'iot-monitoring-and-control',
    title: 'Real-Time IoT Monitoring & Control System',
    description:
      'An automated aquarium that monitors pH, water level, and temperature. It combines an OLED display and SIM800L GSM module with motor and temperature control.',
    tags: ['IoT', 'GSM', 'Embedded'],
    url: repo + 'Remote%20Monitoring%20and%20Controlled%20Automated%20%20IoT%20System',
    images: [
      { file: 'iot-aquarium.webp', alt: 'Prototype of the automated aquarium monitoring system' },
      { file: 'iot-aquarium-electronics.webp', alt: 'Close-up of the aquarium monitoring electronics' },
    ],
  },
  {
    slug: 'lipo-6s-battery-management-system',
    title: 'LiPo 6S Battery Management System',
    description:
      'A 6S BMS built from analog components, including logic gates and op-amps, with Simulink simulation and a functional PCB.',
    tags: ['Analog', 'Simulink', 'PCB'],
    url: repo + 'Lipo%206s%20Battery%20Management%20System%20(BMS)',
    images: [
      { file: 'lipo-bms-board.webp', alt: 'Physical 6S battery management system board' },
      { file: 'lipo-bms-layout.webp', alt: 'PCB layout for the 6S battery management circuit' },
    ],
  },
  {
    slug: 'analog-multiplexer',
    title: '8:1 Analog Multiplexer Circuit',
    description:
      'An 8:1 analog multiplexer circuit designed for a VLSI design project.',
    tags: ['VLSI', 'Cadence Virtuoso'],
    url: repo + '8%EF%80%BA1%20Analog%20Multiplexer%20Circuit',
    images: [
      { file: 'analog-mux-circuit.webp', alt: 'Complete circuit diagram of the 8:1 analog multiplexer test bench' },
      { file: 'analog-mux-schmitt-trigger.webp', alt: 'Schmitt trigger circuit schematic used in the multiplexer design' },
    ],
  },
  {
    slug: 'remote-battery-monitoring',
    title: 'Remote Battery Level Monitoring and Tracking System',
    description:
      'A GPS-enabled IoT monitoring system built with an ESP32, voltage and current sensing, and Blynk integration.',
    tags: ['ESP32', 'Blynk IoT', 'GPS'],
    url: repo + 'remote_voltage_monitoring',
    images: [],
  },
  {
    slug: 'solar-panel-cleaning-system',
    title: 'Solar Panel Cleaning System with Pump Control',
    description:
      'Monitors solar panel voltage and current through Blynk IoT and, when output drops, uses a SIM800L GSM module to switch on a pump that hoses the panel clean. Built with an MPPT charge controller, voltage sensor, and Arduino.',
    tags: ['IoT', 'GSM', 'Arduino'],
    url: repo + 'Solar%20panel%20cleaning%20System%20with%20Pump%20Control%20using%20SIM%20module',
    images: [
      { file: 'solar-panel-cleaning.webp', alt: 'Arduino, relay modules, and SIM800L GSM module wired together on a desk' },
    ],
  },
  {
    slug: 'sap-1-8-bit-computer',
    title: 'SAP-1 8-bit Computer',
    description:
      'A basic computer built from ICs, registers and flip-flops, simulated in Proteus and implemented on custom PCBs.',
    tags: ['Digital Logic', 'Proteus', 'PCB'],
    url: repo + 'SAP-1',
    images: [
      { file: 'sap-1-board.webp', alt: 'One of the assembled circuit boards for the SAP-1 computer' },
      { file: 'sap-1-simulation.webp', alt: 'SAP-1 circuit design in Proteus' },
    ],
  },
  {
    slug: '8051-microcontroller-alarm-clock',
    title: '8051 Microcontroller Alarm Clock',
    description:
      'Assembly-coded alarm clock with real-time countdown, keypad interface, LCD, 7-segment displays and puzzle-solving functionality.',
    tags: ['8051', 'Assembly'],
    url: repo + 'Microcontroller%20(8051)%20based%20Digital%20Alarm%20Clock',
    images: [
      { file: '8051-alarm-clock.webp', alt: 'Wired alarm clock prototype with an illuminated LCD' },
      { file: '8051-alarm-clock-simulation.webp', alt: 'Proteus simulation of the 8051 alarm clock with displays and keypad' },
    ],
  },
  {
    slug: 'prosthetic-leg-gait-cycle',
    title: 'Prosthetic Leg Gait Cycle Model',
    description:
      'A human leg gait cycle model built with neural networks and radial basis functions in Simulink.',
    tags: ['Simulink', 'Neural Networks'],
    url: repo + 'SIMULINK%20Model%20for%20a%20Prosthetic%20Leg%20Gait%20Cycle.',
    images: [
      { file: 'prosthetic-gait-model.webp', alt: 'Simulink block diagram of the prosthetic leg gait cycle model' },
      { file: 'prosthetic-gait-output.webp', alt: 'Output of the prosthetic leg gait cycle simulation' },
    ],
  },
];

export type Publication = {
  authors: string;
  title: string;
  venue: string;
  details?: string;
  year: string;
  doi?: string;
  status?: string;
  pdf?: string;
  code?: string;
  dataset?: string;
};

// The author's own name is wrapped in ** so it renders bold.
export const journalPapers: Publication[] = [
  {
    authors: 'M. M. S. Shafi, K. M. Istiaque, **S. S. Sowad**, and M. T. Kawser',
    title: 'Drive-Test-Based LTE Handover Dataset for Cellular Mobility Studies in Urban Bangladesh',
    venue: 'Data in Brief',
    details: 'Art. no. 113220',
    year: '2026',
    doi: '10.1016/j.dib.2026.113220',
    dataset: 'https://data.mendeley.com/datasets/n2pvmtyn2j/1',
  },
];

export const conferencePapers: Publication[] = [
  {
    authors: 'K. M. Istiaque, **S. S. Sowad**, M. M. S. Shafi, and M. T. Kawser',
    title: 'Reducing Handover and Ping-Pong Events in LTE Networks via Q-Learning and Subtractive Clustering',
    venue: '2025 8th International Seminar on Research of Information Technology and Intelligent Systems (ISRITI)',
    details: 'Yogyakarta, Indonesia',
    year: '2025',
    doi: '10.1109/ISRITI68345.2025.11393278',
  },
  {
    authors: 'K. M. Istiaque, M. M. S. Shafi, **S. S. Sowad**, and M. T. Kawser',
    title: 'Adaptive Handover Optimization in LTE: Comparative Evaluation of Fuzzy Logic and DQN',
    venue: '2025 IEEE Asia Pacific Conference on Wireless and Mobile (APWiMob)',
    details: 'Bali, Indonesia, pp. 198–204',
    year: '2025',
    doi: '10.1109/APWiMob67231.2025.11269172',
  },
  {
    authors: 'M. M. S. Shafi, K. M. Istiaque, **S. S. Sowad**, and M. T. Kawser',
    title: 'Handover Optimization in LTE Networks Using Contextual Bandit Reinforcement Learning and Real-World Data',
    venue: '2025 International Conference on Computer Engineering, Network, and Intelligent Multimedia (CENIM)',
    details: 'Surabaya, Indonesia, pp. 249–254',
    year: '2025',
    doi: '10.1109/CENIM67940.2025.11326341',
  },
];

export const underReview: Publication[] = [
  {
    authors: 'M. M. S. Shafi, K. M. Istiaque, T. S. Ahona, **S. S. Sowad**, and M. T. Kawser',
    title:
      'Triplet-Loss-Driven Contrastive Autoencoding for Anomaly-Based Handover Prediction Using Drive-Test Data in Dynamic Cellular Environment',
    venue: 'Ad Hoc Networks (Elsevier)',
    year: 'Submitted',
    status: 'Under review',
  },
];

export const dataset = {
  title: 'Drive-Test-Based LTE Handover Dataset for Cellular Mobility Studies in Urban Bangladesh',
  description:
    'Open LTE drive-test dataset collected in urban Dhaka, with timestamped RSRP, RSRQ, CINR, velocity, and cell-level measurements in raw and ML-ready formats.',
  url: 'https://data.mendeley.com/datasets/n2pvmtyn2j/1',
  host: 'Mendeley Data',
};

export const blogPosts = [
  {
    title: 'How to Interface a Servo Motor with Arduino',
    publication: 'Embedded There',
    description: 'A hands-on tutorial on wiring an SG90 servo to an Arduino Uno and controlling its position with the Arduino Servo library.',
    url: 'https://embeddedthere.com/how-to-inerface-servo-motor-with-arduino/',
  },
];

export const talkPhotos: PortfolioImage[] = [
  {
    file: '936467295_1219216463866618_735790683824482268_n.jpg',
    alt: 'Project Boot Camp poster for Fundamentals of Quadcopters and Avionics, featuring Shafayet as an instructor.',
  },
  {
    file: '797653416_1482306600613531_2672377010698608723_n.jpg',
    alt: 'PCB Design Workshop and Contest poster introducing Shafayet as an instructor and judge.',
  },
  {
    file: '896003275_1032225513225092_1741462781781497184_n.jpg',
    alt: 'Drone Forge poster introducing Shafayet as an instructor.',
  },
  {
    file: '897133251_1527013122809545_1725890873381631904_n.jpg',
    alt: 'PCB Designing Workshop and Contest poster introducing Shafayet as an instructor.',
  },
  {
    file: 'WhatsApp Image 2026-12-09 at 11.30.40 PM.jpeg',
    alt: 'Shafayet speaking into a microphone on an auditorium stage.',
  },
  {
    file: 'WhatsApp Ismage 2026-12-09 at 11.30.40 PM.jpeg',
    alt: 'View from the stage as Shafayet addresses a full auditorium.',
  },
  {
    file: '935784270_1157074320452893_3919940340013095914_n.jpg',
    alt: 'Shafayet presenting a slide during the Fundamentals of Quadcopters and Avionics session.',
  },
  {
    file: 'WhatsApp Image 2026-12-09 at 11.46.45 PM.jpeg',
    alt: 'Shafayet pointing to a slide on drone pitch and yaw during the Fundamentals of Quadcopters and Avionics session.',
  },
  {
    file: 'sasd.jpeg',
    alt: 'Shafayet explaining inner- and outer-rotor brushless motors during the Fundamentals of Quadcopters and Avionics session.',
  },
  {
    file: '471674740_122212469990021136_6486260736131108575_n.jpg',
    alt: 'Shafayet speaking at a lectern at the Meet with RS event.',
  },
  {
    file: '541423369_122251260056021136_4539979103384638286_n.jpg',
    alt: 'Shafayet explaining a topic at the front of a classroom.',
  },
  {
    file: '470176008_122210176148021136_2909444449546608463_n.jpg',
    alt: 'A classroom audience seated at tables during a session.',
  },
  {
    file: '487478855_1048178640692998_3435602237153244727_n.jpg',
    alt: 'A projected welcome slide for day two of the Basic Arduino and Robotics Workshop.',
  },
  {
    file: '488086039_1048178587359670_8984390110603030271_n.jpg',
    alt: 'Two presenters beside the lectern and projection screen at the Arduino and Robotics Workshop.',
  },
  {
    file: '487859761_1048178650692997_2002036221097264750_n.jpg',
    alt: 'Attendees seated in the lecture room at the Arduino and Robotics Workshop.',
  },
  {
    file: '825278740_1796460861550963_8693869545056342139_n.jpg',
    alt: 'Group photo from the seminar Airborne: Bangladesh’s Path to Drone Era.',
  },
  {
    file: '678746640_1561148022334357_2211037931571442729_n.jpg',
    alt: 'An overhead group photo of attendees gathered in a courtyard.',
  },
];

export const skills = [
  {
    group: 'Robotics & Autonomy',
    items: ['ROS 2', 'SLAM', 'Linux', 'Kinematics', 'Gazebo', 'PX4 / ArduPilot', 'MAVLink', 'OpenCV'],
  },
  {
    group: 'Programming & ML',
    items: ['Python', 'C / C++', 'MATLAB', 'Git', 'TensorFlow', 'Reinforcement Learning', 'LaTeX'],
  },
  {
    group: 'Embedded & Communications',
    items: ['STM32', 'ESP32', 'Raspberry Pi', 'PlatformIO', 'SBUS', 'UART', 'UDP'],
  },
  {
    group: 'Circuit Design & VLSI',
    items: ['Cadence Virtuoso', 'Proteus', 'Simulink', 'PSpice', 'Fusion 360', 'KiCad', 'Altium'],
  },
  {
    group: 'Software Development',
    items: ['Three.js', 'FastAPI', 'REST APIs', 'Docker', 'Webhooks'],
  },
  {
    group: 'Spatial Analysis',
    items: ['QGIS', 'Agisoft Metashape'],
  },
];

export const education = {
  school: 'Islamic University of Technology (IUT)',
  website: 'https://iutoic-dhaka.edu/',
  degree: 'B.Sc. in Electrical and Electronic Engineering',
  date: 'October 2025',
  cgpa: '3.64 / 4.00',
  thesis: {
    title:
      'Machine Learning-Driven Handover Optimization in LTE Networks: Quality Signal Indicator, Classifier-Based Prediction Analysis and Hybrid Q-Learning',
    url: 'https://github.com/ShafayetSadik/thesis',
    supervisor: 'Dr. Mohammad Tawhid Kawser',
    supervisorScholar: 'https://scholar.google.com/citations?user=Ks1nC4cAAAAJ&hl=en',
    supervisorTitle: 'Professor, Department of EEE, IUT',
  },
  coursework: [
    [
      ['CEE 4106', 'Civil Engineering Drawing (EEE)'],
      ['Chem 4121', 'Engineering Chemistry'],
      ['Chem 4122', 'Engineering Chemistry Lab'],
      ['EEE 4101', 'Electrical Circuit I'],
      ['EEE 4102', 'Electrical Circuit I Lab'],
      ['Hum 4122', 'Arabic I'],
      ['Hum 4125', 'Islamic Philosophy, History and Culture'],
      ['MCE 4192', 'Engineering Drawing'],
      ['Math 4121', 'Mathematics I (Calculus & Geometry)'],
      ['Math 4123', 'Mathematics II (Matrices and Differential Equations)'],
      ['Phy 4121', 'Engineering Physics I'],
      ['Phy 4122', 'Engineering Physics I Lab'],
    ],
    [
      ['CSE 4271', 'Computer Programming'],
      ['CSE 4272', 'Computer Programming Lab'],
      ['EEE 4201', 'Electrical Circuits II'],
      ['EEE 4202', 'Electrical Circuits II Lab'],
      ['EEE 4203', 'Electronics I'],
      ['EEE 4204', 'Electronics I Lab'],
      ['Hum 4222', 'Arabic II'],
      ['Hum 4225', 'Professional Ethics and Legal Issues'],
      ['Math 4221', 'Mathematics III (Complex Variable, Vector Analysis and Statistics)'],
      ['Phy 4221', 'Engineering Physics II'],
      ['Phy 4222', 'Engineering Physics II Lab'],
    ],
    [
      ['EEE 4301', 'Power System I'],
      ['EEE 4302', 'Power System I Lab'],
      ['EEE 4303', 'Electronics II'],
      ['EEE 4304', 'Electronics II Lab'],
      ['EEE 4305', 'Energy Conversion I'],
      ['EEE 4306', 'Energy Conversion I Lab'],
      ['EEE 4307', 'Digital Electronics'],
      ['EEE 4308', 'Digital Electronics Lab'],
      ['MCE 4391', 'Basic Mechanical Engineering'],
      ['MCE 4392', 'Basic Mechanical Engineering Lab'],
      ['Math 4321', 'Mathematics IV'],
    ],
    [
      ['EEE 4401', 'Power System II'],
      ['EEE 4402', 'Power System II Lab'],
      ['EEE 4403', 'Communication Engineering'],
      ['EEE 4404', 'Communication Engineering Lab'],
      ['EEE 4405', 'Energy Conversion II'],
      ['EEE 4406', 'Energy Conversion II Lab'],
      ['EEE 4407', 'Random Signals and Processes'],
      ['EEE 4408', 'Random Signals and Processes Lab'],
      ['EEE 4409', 'Semiconductor Physics'],
      ['EEE 4416', 'Simulation Lab'],
      ['EEE 4418', 'Electrical Service Design'],
      ['Hum 4421', 'Science, Technology and Islam'],
    ],
    [
      ['EEE 4501', 'Electromagnetic Fields and Waves'],
      ['EEE 4503', 'Power Electronics'],
      ['EEE 4504', 'Power Electronics Lab'],
      ['EEE 4505', 'Computational Methods in Engineering'],
      ['EEE 4506', 'Computational Methods in Engineering Lab'],
      ['EEE 4518', 'Electrical and Electronic Workshop'],
      ['EEE 4541', 'Wireless Communication'],
      ['EEE 4542', 'Wireless Communication Lab'],
      ['EEE 4551', 'Data Communication and Networking I'],
      ['Hum 4521', 'Engineering Management'],
    ],
    [
      ['EEE 4601', 'Signals and Systems'],
      ['EEE 4602', 'Signals and Systems Lab'],
      ['EEE 4603', 'Measurement and Instrumentation'],
      ['EEE 4604', 'Measurement and Instrumentation Lab'],
      ['EEE 4605', 'Control System Engineering I'],
      ['EEE 4606', 'Control System Engineering I Lab'],
      ['EEE 4607', 'Research Methodology'],
      ['EEE 4616', 'Microprocessor and Assembly Language Programming Lab'],
      ['EEE 4631', 'Power System III'],
      ['EEE 4632', 'Power System III Lab'],
      ['EEE 4651', 'Data Communication and Networking II'],
    ],
    [
      ['EEE 4700', 'Project and Thesis'],
      ['EEE 4701', 'Digital Signal Processing'],
      ['EEE 4702', 'Digital Signal Processing Lab'],
      ['EEE 4703', 'Communication Engineering II'],
      ['EEE 4704', 'Communication Engineering II Lab'],
      ['EEE 4705', 'Microcontroller Based System Design'],
      ['EEE 4706', 'Microcontroller Based System Design Lab'],
      ['EEE 4709', 'Artificial Intelligence and Machine Learning'],
      ['EEE 4710', 'Artificial Intelligence and Machine Learning Lab'],
      ['EEE 4741', 'Microwave Engineering'],
      ['EEE 4742', 'Microwave Engineering Lab'],
      ['EEE 4790', 'Industrial Training'],
      ['IPE 4721', 'Engineering Economics'],
    ],
    [
      ['BTM 4821', 'Business Communication Skill'],
      ['EEE 4800', 'Project and Thesis'],
      ['EEE 4801', 'Power Generation'],
      ['EEE 4853', 'Cellular Communication'],
      ['EEE 4854', 'Cellular Communication Lab'],
      ['EEE 4861', 'VLSI Design'],
      ['EEE 4862', 'VLSI Design Lab'],
      ['Hum 4823', 'Sociology and Financial Accounting'],
      ['Hum 4825', 'Technology Environment and Society'],
    ],
  ] as const,
};

export const otherEducation = [
  {
    school: 'Dinajpur Government College',
    website: 'https://dgc.edu.bd/',
    degree: 'Higher Secondary Certificate (HSC)',
    date: '2018–2020',
    gpa: '5.00 / 5.00',
  },
  {
    school: 'Dinajpur Zilla School',
    website: 'https://dinajpurzillaschool.edu.bd/',
    degree: 'Secondary School Certificate (SSC)',
    date: '2009–2018',
    gpa: '5.00 / 5.00',
  },
];

export const ielts = {
  test: 'IELTS Academic',
  body: 'British Council',
  overall: 7.5,
  bands: [
    { skill: 'Listening', score: 7.5 },
    { skill: 'Reading', score: 7.0 },
    { skill: 'Writing', score: 6.5 },
    { skill: 'Speaking', score: 8.0 },
  ],
};

export const leadership = [
  { role: 'Team Lead', org: 'Project Aero', note: 'Drone Project', period: 'Jun 2024 — Oct 2025' },
  { role: 'Vice Chair', org: 'IEEE RAS IUT Student Branch Chapter', period: 'Jun 2024 — Oct 2025' },
  { role: 'Head of Operations', org: 'IUT Robotics Society', period: 'Aug 2024 — Oct 2025' },
  { role: 'Senior Electrical Executive', org: 'Project Altair', note: 'Mars Rover', period: 'Jun 2023 — Oct 2025' },
  { role: 'Head of PCB', org: 'Accelerate', note: 'Inter-University PCB Design Competition', period: 'Jul 2024' },
];

// certificate: file name of a certificate (PDF or photo) in src/assets/certs/.
// Its preview image (src/assets/certs/previews/) is made by scripts/cert-previews.py.
export interface Award {
  result: string;
  team: string;
  event: string;
  place: string;
  certificate?: string;
}

// Newest first.
export const awards: Award[] = [
  { result: '18th Place', team: 'Project Altair', event: 'University Rover Challenge 2025', place: 'USA', certificate: '3468139f-5a35-49b6-99bc-1aecb23f3226.jpg' },
  { result: '6th Place · ABEX Task Winner', team: 'Project Altair', event: 'International Rover Challenge 2024', place: 'Coimbatore, India', certificate: 'irc-2024.pdf' },
  { result: 'Top 12 Finalist', team: 'Project Aero', event: 'International Space Drone Challenge 2024', place: 'India' },
  { result: 'On-site Finalist · Electronics Lead', team: 'Project Altair', event: 'European Rover Challenge 2023', place: 'Kielce, Poland', certificate: '2023-onsite-project-altair-shafayet-sadik-sowad.pdf' },
  { result: '2nd Place', team: 'Project Aqua', event: 'Underwater Vehicle Design Challenge 2023', place: 'IIT Guwahati, India' },
  { result: '20th Place', team: 'IUT Mars Rover (Team Avijatrik)', event: 'International Rover Design Challenge 2022', place: 'Space Robotics Society', certificate: '1718906484061.jpeg' },
  { result: 'Participant', team: 'IUT Mars Rover (Team Avijatrik)', event: 'European Rover Challenge 2022', place: 'Kielce, Poland', certificate: 'erc-2022.pdf' },
  { result: 'Pre-final Qualifier', team: 'Individual', event: 'International Astronomy and Astrophysics Competition 2022', place: 'Qualification round', certificate: '1718907497549.jpg' },
];
