export type Scenario = {
  id: string
  number: string
  title: string
  subtitle: string
  shortDescription: string
  background: string
  painPoints: string[]
  equipmentRole: string
  value: string[]
  applicability: string
  images: string[]
  equipment: {
    name: string
    description: string
    specs: string[]
    fit: string
  }
}

export type MediaItem = {
  src: string
  caption: string
  category: string
}

export type VideoDemo = {
  id: string
  src: string
  poster: string
  title: string
  caption: string
  scenarioIds: string[]
}

export const brand = {
  name: 'Charlie Studio',
  tagline: 'Air-ground security and inspection solutions for Kenya',
  mission:
    'We help customers solve site-security, safety and inspection problems with integrated robot-dog and drone systems—not by selling hardware, but by designing the right solution for the scene.',
}

export const contactInfo = {
  phone: '+254 796 045045',
  phoneHref: 'tel:+254796045045',
  email: 'charley8studio@gmail.com',
  emailHref: 'mailto:charley8studio@gmail.com',
  address: 'Nyangumi Rd, Kilimani, Nairobi',
}

export const nav = {
  links: [
    { label: 'Home', path: '/' },
    { label: 'Solutions', path: '/solutions' },
    { label: 'Media', path: '/media' },
    { label: 'Contact', path: '/contact' },
  ],
}

// Reorder this array to change the scenario entry order on the homepage.
export const homepageScenarioOrder: string[] = [
  'premium-residential',
  'work-camps',
  'fire-building-safety',
  'factory-industrial',
  'mining-heavy',
  'power-chemical',
  'tunnel-pipe',
]

export const scenarios: Record<string, Scenario> = {
  'premium-residential': {
    id: 'premium-residential',
    number: '01',
    title: 'Premium Residential Night Security',
    subtitle: 'Night patrol for private estates and villa communities',
    shortDescription:
      'Cover the nighttime risk window with quiet, autonomous ground patrols that detect, deter and record—alerting residents only when needed.',
    background:
      'High-risk incidents cluster in the nighttime window. Traditional guards are costly, inconsistent and can disturb residents in quiet residential areas.',
    painPoints: [
      'Gated communities and estates face repeated after-dark perimeter breaches.',
      'Static cameras leave blind spots and cannot follow an intruder.',
      'Guard patrols are expensive, fatigue-prone and can be a disturbance.',
      'Residents want control over quiet hours and alert thresholds.',
    ],
    equipmentRole:
      'A wheeled-legged robot dog platform performs scheduled and on-demand patrols. It carries night-vision target detection, continuous recording, two-way audio and strobe deterrence. Configurable quiet hours are 10 PM–7 AM.',
    value: [
      '90% coverage throughout the nighttime risk window.',
      'Deter first; alert residents only if needed.',
      'Resident-controlled settings and quiet hours.',
      '24/7 automatic charging + fleet rotation.',
      'One operator can manage multiple sites.',
    ],
    applicability:
      'Villa communities, private estates, gated residences and any site that needs discreet night coverage without increasing on-site staff.',
    images: ['/images/site/hero-thermal.jpg', '/images/site/park-patrol.jpg', '/images/site/robot-white.jpg'],
    equipment: {
      name: 'Wheeled-Legged Robot Dog Platform',
      description:
        'The ground layer of the residential solution. It is more than a robot: it is an endurance and fleet-dispatch system that keeps patrols running through automatic charging and swapping.',
      specs: [
        '25 kg payload capacity',
        'IP67 outdoor protection rating',
        'Wheeled-legged chassis design',
        'Automatic return to charging station',
        'Night-vision target detection',
        'Strobe and audio deterrence',
      ],
      fit:
        'Its compact size and quiet operation suit residential roads and pathways. The wheeled-legged design handles kerbs, slopes and stairs, so a single device can cover the whole estate.',
    },
  },
  'work-camps': {
    id: 'work-camps',
    number: '02',
    title: 'Work Camps & Construction Sites',
    subtitle: 'Site-wide patrol for remote and changing worksites',
    shortDescription:
      'Keep personnel out of the initial risk zone. Robot-first, personnel-follow patrols protect assets, perimeter and workers across fixed routes, 24/7.',
    background:
      'Work camps and construction sites cover large, changing areas with expensive equipment, fuel and materials. Human guards cannot be everywhere, especially overnight.',
    painPoints: [
      'Large perimeters and remote locations make guard coverage uneven.',
      'Theft, vandalism and unauthorised access happen outside working hours.',
      'Valuable materials and machinery sit unattended across the site.',
      'Rough terrain limits traditional vehicle patrols.',
    ],
    equipmentRole:
      'The wheeled-legged platform handles challenging terrain, operates fixed routes, and carries visual/thermal detection, audio deterrence and a non-lethal net restraint option after human confirmation.',
    value: [
      'Keep personnel out of the initial risk zone.',
      'Continuous inspection of assets.',
      'Fixed routes with 24/7 coverage.',
      'Operation in challenging terrain.',
      'Air-ground coordination extends coverage beyond the fence.',
    ],
    applicability:
      'Engineering camps, construction sites, logistics yards, remote work camps and temporary facilities.',
    images: ['/images/site/hero-robot.jpg', '/images/site/industrial-building.jpg', '/images/site/hero-coordination.jpg'],
    equipment: {
      name: 'Wheeled-Legged Robot Dog Platform + Drone Coordination',
      description:
        'The ground platform patrols the camp while a drone adds aerial reconnaissance. Both feed into the same command view and are dispatched as a coordinated fleet.',
      specs: [
        '25 kg payload capacity',
        'IP67 outdoor protection rating',
        'Automatic return to charging station',
        '7×24 fleet dispatch',
        'Drone and robot-dog coordination',
        'Non-lethal net restraint after human confirmation',
      ],
      fit:
        'Construction sites change daily. Fixed routes can be re-mapped quickly, and air-ground coordination lets one operator monitor a large, uneven area from a safe location.',
    },
  },
  'fire-building-safety': {
    id: 'fire-building-safety',
    number: '03',
    title: 'Fire & Building Safety',
    subtitle: 'Early hazard detection for buildings and industrial facilities',
    shortDescription:
      'Thermal monitoring, fire detection and abnormal-sound alerts help catch overheating, smoke and risks before they become incidents.',
    background:
      'Building and factory fires cause major losses. Human rounds are periodic and can miss early signs such as hotspots, unusual sounds or smouldering.',
    painPoints: [
      'Manual fire rounds are slow and leave long gaps between checks.',
      'Hotspots, gas and smoke can develop in hard-to-reach areas.',
      'Basements, service tunnels and roof voids are difficult to patrol.',
      'Early warning minutes determine the scale of loss.',
    ],
    equipmentRole:
      'Air-ground coordinated patrols use temperature monitoring, fire monitoring algorithms, gas detection and microphones/speakers. The robot dog can enter corridors, stairwells and service spaces; the drone adds aerial views.',
    value: [
      'Temperature and fire-monitoring algorithms add automated checks.',
      'Microphone/speaker enables remote verification and warnings.',
      'Air-ground coordination gives a complete view of the scene.',
      'Operation logs make events auditable.',
      'Integrates with existing surveillance and alarm systems.',
    ],
    applicability:
      'Commercial buildings, warehouses, factories, service corridors, basements and campuses where fire and safety hazards must be caught early.',
    images: ['/images/site/fire-building-safety.jpg', '/images/site/robot-stairs.jpg', '/images/site/substation.jpg'],
    equipment: {
      name: 'Sensor-Ready Robot Dog Platform',
      description:
        'The platform carries thermal, visual, gas and audio sensors. Its wheeled-legged chassis reaches stairs and service corridors that fixed cameras cannot.',
      specs: [
        'IP67 outdoor protection rating',
        'Wheeled-legged chassis design',
        'Temperature monitoring and fire detection',
        'Gas detection and abnormal sound detection',
        'Remote voice warnings and strobe deterrence',
        'Automatic return to charging station',
      ],
      fit:
        'Stairwells, basements and service corridors are exactly where fires start unseen. The platform’s mobility extends automated checks into those spaces.',
    },
  },
  'factory-industrial': {
    id: 'factory-industrial',
    number: '04',
    title: 'Factory & Industrial Campus',
    subtitle: 'Area-wide patrol and hazard detection for manufacturing sites',
    shortDescription:
      'Autonomous patrols watch perimeters, blind spots and equipment temperature, feeding real-time alerts into the existing control room.',
    background:
      'Industrial campuses have wide perimeters, multiple buildings, blind spots and high-value equipment. Guards on foot or in vehicles cannot cover every corner every hour.',
    painPoints: [
      'Blind spots between buildings and in storage areas.',
      'Unauthorised entry after hours.',
      'Equipment overheating or leaks go unnoticed.',
      'Isolated alarms lack visual context.',
    ],
    equipmentRole:
      'Wheeled-legged robot dogs run preset patrol routes, capture video and thermal data, and detect abnormal sounds or temperatures. The platform integrates with existing surveillance brands and feeds a unified command view.',
    value: [
      'Area-wide patrol, night watch and hazard detection.',
      'Real-time alerts with video context.',
      'Reuse existing surveillance assets—no rip-and-replace.',
      '4G/5G, LAN or satellite communication selected per site.',
      'One platform manages multiple devices and customers.',
    ],
    applicability:
      'Manufacturing plants, industrial parks, warehouses, storage yards and campus environments.',
    images: ['/images/site/industrial-building.jpg', '/images/site/substation.jpg', '/images/site/robot-outdoor.jpg'],
    equipment: {
      name: 'Integrated Security & Inspection System',
      description:
        'A five-layer capability system built on the wheeled-legged robot dog platform, AI analysis and a security operations layer. The system connects to existing on-site surveillance and networks.',
      specs: [
        'Five-layer capability system',
        'System integration with mainstream surveillance brands',
        '4G/5G operator network, LAN or satellite relay',
        'One platform manages multiple customers and devices',
        'APP-preset patrol modes and one-tap deploy/disarm',
      ],
      fit:
        'Factories already have cameras and networks. The platform adds mobile sensing and AI analysis without duplicating construction, and a unified command view keeps control simple.',
    },
  },
  'mining-heavy': {
    id: 'mining-heavy',
    number: '05',
    title: 'Mining & Heavy-Industry Work Camps',
    subtitle: 'Rugged patrol and inspection for demanding terrain',
    shortDescription:
      'The wheeled-legged platform handles rough ground, slopes and stairs. It is IP67-rated for outdoor protection and can be deployed where wheeled vehicles cannot go.',
    background:
      'Mines and heavy-industry camps combine dust, uneven terrain, long shifts and valuable assets. Conditions are hard on people and on ordinary equipment.',
    painPoints: [
      'Large, uneven sites are difficult to patrol on foot or by car.',
      'Harsh dust, moisture and temperature extremes damage standard devices.',
      'Night shifts have reduced visibility and slower response.',
      'Expensive machinery and materials need continuous watch.',
    ],
    equipmentRole:
      'The wheeled-legged robot dog has IP67 outdoor protection, a 25 kg payload capacity and a chassis designed for stairs, slopes and rough ground. It carries cameras, thermal sensors, audio/strobe modules and can be fitted with site-specific sensors.',
    value: [
      'IP67 outdoor protection and 25 kg payload capacity.',
      'Automatic return to charging station and battery swapping.',
      'Continuous patrol without relying on a single battery.',
      '7×24 fleet dispatch and autonomous charging & swapping.',
      'Operation in challenging terrain.',
    ],
    applicability:
      'Open-pit mines, quarries, mineral processing yards, heavy-equipment depots and remote work camps. Note: underground explosive atmospheres require dedicated explosion-proof certification that must be specified separately and is not claimed for the current platform.',
    images: ['/images/site/mining-heavy.jpg', '/images/site/hero-robot.jpg', '/images/site/workshop.jpg'],
    equipment: {
      name: 'Wheeled-Legged Robot Dog Platform',
      description:
        'An endurance and fleet-dispatch system. It is designed to keep patrols running across large, outdoor sites through automatic return, charging and battery swapping.',
      specs: [
        '25 kg payload capacity',
        'IP67 outdoor protection rating',
        'Wheeled-legged chassis design',
        'Automatic return to charging station',
        'Autonomous charging & swapping',
        '7×24 fleet dispatch',
      ],
      fit:
        'The wheeled-legged chassis handles kerbs, gravel, slopes and stairs, while IP67 protection and automatic charging let it work shifts that human guards find exhausting.',
    },
  },
  'power-chemical': {
    id: 'power-chemical',
    number: '06',
    title: 'Power & Chemical Sites',
    subtitle: 'High-risk site inspection and hazard monitoring',
    shortDescription:
      'Air-ground patrols monitor equipment temperature, gas, abnormal sounds and blind spots—keeping people away from high-risk zones until needed.',
    background:
      'Power plants, substations and chemical sites combine high-voltage equipment, hazardous materials and strict access control. Rounds are dangerous and time-consuming.',
    painPoints: [
      'High-risk zones expose personnel to heat, gas and voltage.',
      'Blind spots and elevated structures are hard to inspect.',
      'Manual readings are slow and infrequent.',
      'Incidents require rapid visual confirmation before dispatch.',
    ],
    equipmentRole:
      'Drones provide aerial reconnaissance and thermal views. The wheeled-legged robot dog performs ground-level smart patrol, abnormal person identification, abnormal sound detection, hazard snapshots and equipment temperature monitoring. Gas detection and fire monitoring sensors can be added.',
    value: [
      'Smart patrol, abnormal sound detection and hazard snapshots.',
      'Equipment temperature monitoring and gas detection.',
      'Communication relay for hard-to-cover areas.',
      'Air-ground collaborative reconnaissance.',
      'People make the final decision—non-lethal restraint after human confirmation.',
    ],
    applicability:
      'Substations, power plants, chemical plants, refineries and other high-risk facilities. Explosion-proof requirements must be met with certified devices selected for the specific zone.',
    images: ['/images/site/substation.jpg', '/images/site/hero-coordination.jpg', '/images/site/hero-thermal.jpg'],
    equipment: {
      name: 'Air-Ground Coordinated Patrol System',
      description:
        'Drone reconnaissance plus robot-dog verification. Aerial detection, ground verification, risk assessment and human decision form a closed-loop response chain.',
      specs: [
        'Drone and robot-dog coordination',
        'Equipment temperature monitoring',
        'Gas detection and fire monitoring',
        'Abnormal sound detection and hazard snapshot',
        'Communication relay',
      ],
      fit:
        'Drones cover elevated equipment and wide areas quickly; the robot dog checks ground-level details and confined corners. Together they reduce the number of risky human entries.',
    },
  },
  'tunnel-pipe': {
    id: 'tunnel-pipe',
    number: '07',
    title: 'Rail Tunnel & Municipal Pipe Gallery',
    subtitle: 'Confined-space inspection and structural verification',
    shortDescription:
      'Send the robot dog into tunnels, pipe galleries and confined spaces first. It verifies structure, pipeline and environmental conditions so people enter only when necessary.',
    background:
      'Tunnels, pipe galleries and underground corridors are long, dark and hazardous. Inspections are slow, require permits and put people in confined or low-air-quality spaces.',
    painPoints: [
      'Confined spaces and long corridors increase worker risk.',
      'Poor lighting and limited radio coverage slow inspections.',
      'Leaks, cracks, fire and gas can develop unseen.',
      'Manual inspections are intermittent and poorly documented.',
    ],
    equipmentRole:
      'The robot dog navigates stairs, slopes and uneven floors. It carries lighting, cameras, gas detection, temperature monitoring and a microphone/speaker. Drones may be used for vertical shafts or large chambers where safe.',
    value: [
      'Dark-zone detection and structural inspection.',
      'Pipeline verification and environmental monitoring.',
      'Gas detection and fire monitoring.',
      'Remote voice warnings and two-way communication.',
      'Operation logs create an auditable inspection trail.',
    ],
    applicability:
      'Rail tunnels, municipal pipe galleries, underground corridors, cable tunnels and utility vaults. Entry must follow site safety procedures; the robot dog is a reconnaissance and verification tool, not a replacement for certified confined-space entry where required.',
    images: ['/images/site/robot-tunnel.jpg', '/images/site/hero-robot.jpg', '/images/site/robot-stairs.jpg'],
    equipment: {
      name: 'Confined-Space Ready Robot Dog Platform',
      description:
        'A mobile sensor platform that sees, hears, records and reports. It carries lighting, cameras, gas detection and temperature monitoring into spaces that are hard for people to reach.',
      specs: [
        'Wheeled-legged chassis design',
        'IP67 outdoor protection rating',
        'Night-vision target detection',
        'Gas detection and temperature monitoring',
        'Microphone / speaker for remote communication',
        'Automatic return to charging station',
      ],
      fit:
        'Stairs, slopes and uneven floors in tunnels are handled by the wheeled-legged chassis. On-board lighting and sensors let operators assess conditions from a safe control point.',
    },
  },
}

export const capabilities = {
  title: 'Four Core Capabilities',
  items: [
    {
      number: '01',
      title: 'Night-Vision Target Detection',
      description:
        'Total darkness 10 PM–7 AM. After detection, the system automatically takes three steps: identify, verify and escalate. Night patrols do not rely solely on lighting or constant human observation.',
    },
    {
      number: '02',
      title: 'Non-Lethal Net Restraint',
      description:
        'Executed after human confirmation and fully recorded. Personnel no longer need to rush in immediately; they can arrive with better control of the situation.',
    },
    {
      number: '03',
      title: 'Strobe and Audio Deterrence',
      description:
        'Visual strobe, directional audio and remote voice warnings. 99% of intruders can be deterred by audio and visual warnings before reaching assets.',
    },
    {
      number: '04',
      title: 'Drone and Robot-Dog Coordination',
      description:
        'Closed-loop risk verification. Aerial detection, ground verification, risk assessment and human decision replace guesswork with clear visual evidence.',
    },
  ],
}

export const stats = [
  { value: '99%', label: 'Intruders can be deterred by audio and visual warnings' },
  { value: '24/7', label: 'Automatic charging + fleet rotation for continuous coverage' },
  { value: '1 Person', label: 'One operator can manage multiple sites' },
  { value: '90%', label: 'High-risk incidents cluster in the nighttime window' },
]

export const qualitySupport = {
  quality: {
    title: 'Product Quality',
    description:
      'Comprehensive test environments and equipment reduce the likelihood of quality issues and improve product stability.',
  },
  support: {
    title: 'After-Sales Service & Support',
    description:
      'Remote support, return-to-depot repairs and on-site technical service throughout the project lifecycle.',
    items: [
      'Operating status monitoring and abnormal logs',
      'Fault warning, diagnosis and remote debugging',
      'Professional inspection of battery, motor, mainboard and sensors',
      'Post-repair functional testing',
      'Spare-parts support to shorten repair waiting time',
      'On-site troubleshooting and system commissioning',
      'Operation and maintenance guidance',
    ],
  },
}

export const cta = {
  title: 'Let the Robot Take a Look First',
  steps: [
    'Live On-Site Demonstration',
    'Select One Scenario for a POC',
    'Scenario-Based Configuration & Quotation',
  ],
}

export const media: MediaItem[] = [
  {
    src: '/images/site/hero-robot.jpg',
    caption: 'Wheeled-legged robot dog platform — product render from the product briefing.',
    category: 'Platform',
  },
  {
    src: '/images/site/robot-outdoor.jpg',
    caption: 'Robot dog on an outdoor patrol route — still from the product briefing video.',
    category: 'Video still',
  },
  {
    src: '/images/site/robot-white.jpg',
    caption: 'Robot dog platform on an asphalt surface — still from the product briefing video materials.',
    category: 'Video still',
  },
  {
    src: '/images/site/robot-stairs.jpg',
    caption: 'Robot dog climbing stairs — demonstrating wheeled-legged mobility.',
    category: 'Mobility',
  },
  {
    src: '/images/site/hero-thermal.jpg',
    caption: 'Night-vision thermal detection view from the product briefing.',
    category: 'Capability',
  },
  {
    src: '/images/site/hero-coordination.jpg',
    caption: 'Drone and robot dog operating together — air-ground coordination.',
    category: 'Coordination',
  },
  {
    src: '/images/site/p27-br.jpg',
    caption: 'Robot dog climbing stairs — still from the product briefing video page.',
    category: 'Video still',
  },
  {
    src: '/images/site/park-patrol.jpg',
    caption: 'Robot dog patrolling a paved path — still from the product briefing video materials.',
    category: 'Video still',
  },
  {
    src: '/images/site/substation.jpg',
    caption: 'Electrical substation — high-risk infrastructure inspection scenario.',
    category: 'Application',
  },
  {
    src: '/images/site/industrial-building.jpg',
    caption: 'Large industrial facility — factory and industrial campus scenario.',
    category: 'Application',
  },
  {
    src: '/images/site/rd-team.jpg',
    caption: 'Engineering team testing robot platforms in a development facility.',
    category: 'Studio',
  },
  {
    src: '/images/site/lab-testing.jpg',
    caption: 'Robotics testing area with obstacle courses and calibration equipment.',
    category: 'Studio',
  },
  {
    src: '/images/site/workshop.jpg',
    caption: 'Workshop with robot dog platforms in development and assembly.',
    category: 'Studio',
  },
  {
    src: '/images/site/support-hands.jpg',
    caption: 'Precision technical work on a robotic motor assembly.',
    category: 'Support',
  },
  {
    src: '/images/site/cad-design.jpg',
    caption: 'CAD design model of the wheeled-legged robot dog chassis.',
    category: 'Studio',
  },
  {
    src: '/images/site/team-laptop.jpg',
    caption: 'Engineering team reviewing robot system telemetry.',
    category: 'Studio',
  },
]

export const videos: VideoDemo[] = [
  {
    id: 'stair-descent',
    src: 'https://charley8studio-media.charley8studio.workers.dev/videos/stair-descent.mp4',
    poster: '/images/site/poster-stair-descent.jpg',
    title: 'Stair descent',
    caption: 'Manufacturer demonstration: a wheeled-legged robot dog descending and navigating an indoor staircase.',
    scenarioIds: ['fire-building-safety'],
  },
  {
    id: 'obstacle-avoidance',
    src: 'https://charley8studio-media.charley8studio.workers.dev/videos/obstacle-avoidance.mp4',
    poster: '/images/site/poster-obstacle-avoidance.jpg',
    title: 'Mobility / obstacle avoidance',
    caption: 'Manufacturer demonstration: a wheeled-legged robot dog walking on an outdoor paved path, showing mobility and obstacle handling.',
    scenarioIds: ['factory-industrial'],
  },
  {
    id: 'cctv-media-coverage',
    src: 'https://charley8studio-media.charley8studio.workers.dev/videos/cctv-media-coverage-en.mp4',
    poster: '/images/site/poster-cctv-media-coverage.jpg',
    title: 'Third-party news coverage',
    caption: 'Third-party Chinese news compilation about robot-dog inspection. This is not Charlie Studio footage and not a Kenya deployment.',
    scenarioIds: ['media', 'power-chemical'],
  },
  {
    id: 'factory-inspection-2-masked',
    src: 'https://charley8studio-media.charley8studio.workers.dev/videos/factory-inspection-2-masked-en.mp4',
    poster: '/images/site/poster-factory-inspection-2.jpg',
    title: 'Facility / campus inspection demo',
    caption: 'Manufacturer capability demonstration: facility mapping, equipment checks and return-to-dock. Not a Charlie Studio Kenya deployment.',
    scenarioIds: ['factory-industrial'],
  },
  {
    id: 'campus-inspection-1-masked',
    src: 'https://charley8studio-media.charley8studio.workers.dev/videos/campus-inspection-1-masked-en.mp4',
    poster: '/images/site/poster-campus-inspection-1.jpg',
    title: 'Campus / park inspection',
    caption: 'Manufacturer capability demonstration: campus and park security patrol at an industrial park in Hangzhou. Not a Charlie Studio Kenya deployment.',
    scenarioIds: ['factory-industrial'],
  },
  {
    id: 'power-inspection-masked',
    src: 'https://charley8studio-media.charley8studio.workers.dev/videos/power-inspection-masked-en.mp4',
    poster: '/images/site/poster-power-inspection.jpg',
    title: 'Power / substation inspection',
    caption: 'Manufacturer capability demonstration: substation and power-site inspection, including terrain, thermal checks and return-to-dock. Not a Charlie Studio Kenya deployment.',
    scenarioIds: ['power-chemical'],
  },
]

export const contact = {
  headline: 'Start with a scenario',
  subheadline:
    'Tell us which scenario matters most to you. We will prepare a scenario-based configuration and quotation, followed by a live on-site demonstration.',
  note: 'You can also call or email us directly using the details below. The inquiry form stores your message locally for this demo.',
  formLabels: {
    name: 'Name',
    organisation: 'Organisation',
    email: 'Email',
    phone: 'Phone',
    scenario: 'Scenario of interest',
    message: 'Tell us about your site',
    submit: 'Request configuration & quotation',
  },
  scenariosSelect: ['General inquiry', ...homepageScenarioOrder.map((id) => scenarios[id].title)],
}
