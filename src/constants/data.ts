// ══════════════════════════════════════════════════════════════
//  Site Data — Hashtag Official
//  All real data sourced from To-be-added/team.json & Events.json
// ══════════════════════════════════════════════════════════════

// ── Types ──────────────────────────────────────────────────────
export interface SocialLinks {
  github?: string
  linkedin?: string
  instagram?: string
}

export interface TeamMember {
  id: string
  name: string
  title: string
  avatarUrl: string
  social: SocialLinks
  department: string
  isLeader?: boolean
}

export interface EventTimelineItem {
  date: string
  location: string
  title: string
  description: string
}

export interface EventPrizeItem {
  title: string
  amount: string
  winners: string
}

export interface Event {
  id: string
  title: string
  description: string
  tag: 'Hackathon' | 'Workshop' | 'Ideathon' | 'Gaming' | 'Coding' | 'Design' | 'Hunt'
  status: 'upcoming' | 'past'
  poster?: string
  registerUrl?: string
  gradientFrom: string
  gradientTo: string
  duration?: string
  venue?: string
  timeline?: EventTimelineItem[]
  tracks?: string[]
  prizes?: EventPrizeItem[]
  prizePool?: string
  teamSize?: string
  eligibility?: string
  officialWebsite?: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface Milestone {
  year: string
  title: string
  description: string
  image: string
  badge: string
}

// ── Team Data ──────────────────────────────────────────────────
export const TEAM: TeamMember[] = [
  // Leadership
  {
    id: 'anwesha',
    name: 'Anwesha Sen',
    title: 'President',
    avatarUrl: '/images/Team/Anwesha.png',
    department: 'Leadership',
    isLeader: true,
    social: {
      github: 'https://github.com/anwesha1367',
      linkedin: 'https://www.linkedin.com/in/anwesha-sen-97170227b',
      instagram: 'https://www.instagram.com/anwesha_sen9405',
    },
  },
  {
    id: 'abdullah',
    name: 'M. Abdullah Meraj',
    title: 'Vice President',
    avatarUrl: '/images/Team/Abdullah.png',
    department: 'Leadership',
    isLeader: true,
    social: {
      github: 'https://github.com/mohdabdullahmeraj',
      linkedin: 'https://www.linkedin.com/in/mohdabdullahmeraj/',
      instagram: 'https://www.instagram.com/mohdabdullahmeraj/',
    },
  },
  {
    id: 'priyal',
    name: 'Priyal Jain',
    title: 'Secretary',
    avatarUrl: '/images/Team/Priyal.png',
    department: 'Leadership',
    isLeader: true,
    social: {
      github: 'https://github.com/pihu404',
      linkedin: 'https://www.linkedin.com/in/priyal-jain-92863b282',
      instagram: 'https://www.instagram.com/priyal2936',
    },
  },
  {
    id: 'vanshika',
    name: 'Vanshika S.',
    title: 'Treasurer',
    avatarUrl: '/images/Team/Vanshika.png',
    department: 'Leadership',
    isLeader: true,
    social: {
      github: 'https://github.com/Vanshika-Srivastava79',
      linkedin: 'https://www.linkedin.com/in/vanshikasrivastava79',
      instagram: 'https://www.instagram.com/vannssszzz/',
    },
  },
  // Technical
  {
    id: 'ayush-kumar',
    name: 'Ayush Kumar S.',
    title: 'Technical Head',
    avatarUrl: '/images/Team/Ayush_Kumar.png',
    department: 'Technical',
    social: {
      github: 'https://github.com/ayushkumarsingh14',
      linkedin: 'https://www.linkedin.com/in/ayush-kumar-singh-7ba5862ba',
      instagram: 'https://www.instagram.com/ayush.feb14/',
    },
  },
  {
    id: 'ankit',
    name: 'Ankit Choudhary',
    title: 'Technical Co-Head',
    avatarUrl: '/images/Team/Ankit.png',
    department: 'Technical',
    social: {
      github: 'https://github.com/ankit77003',
      linkedin: 'https://www.linkedin.com/in/ankit-choudhary-978a11266/',
      instagram: 'https://www.instagram.com/ankitchoudhary4141/',
    },
  },
  // Graphics
  {
    id: 'avishka',
    name: 'Avishka Bhardwaj',
    title: 'Graphics Head',
    avatarUrl: '/images/Team/Avishka.png',
    department: 'Graphics',
    social: {
      github: 'https://github.com/avishkabhardwaj',
      linkedin: 'https://www.linkedin.com/in/avishka-bhardwaj-091807327',
      instagram: 'https://www.instagram.com/avishka.20',
    },
  },
  {
    id: 'arin',
    name: 'Anantabh Kashyap',
    title: 'Graphics Co-Head',
    avatarUrl: '/images/Team/Arin.png',
    department: 'Graphics',
    social: {
      github: 'https://github.com/arxnkshyp/',
      linkedin: 'https://www.linkedin.com/in/arin-kashyap/',
      instagram: 'https://www.instagram.com/arxnkshyp/',
    },
  },
  // Management
  {
    id: 'atulya',
    name: 'Atulya Mukesh',
    title: 'Management Head',
    avatarUrl: '/images/Team/Atulya.png',
    department: 'Management',
    social: {
      github: 'https://github.com/atulya-mukesh',
      linkedin: 'https://www.linkedin.com/in/atulya-mukesh-12716a2ba',
      instagram: 'https://www.instagram.com/atulya.mukesh/',
    },
  },
  {
    id: 'akshat-jain',
    name: 'Akshat Jain',
    title: 'Management Co-Head',
    avatarUrl: '/images/Team/Akshat_Jain.png',
    department: 'Management',
    social: {
      github: 'https://github.com/Akshatjain2411',
      linkedin: 'https://www.linkedin.com/in/Akshatjain',
      instagram: 'https://www.instagram.com/akshatjain2411',
    },
  },
  // Content
  {
    id: 'shreya',
    name: 'Shreya Sai',
    title: 'Content Head',
    avatarUrl: '/images/Team/Shreya.png',
    department: 'Content',
    social: {
      github: 'https://github.com/sst2105',
      linkedin: 'https://www.linkedin.com/in/shreya-sai-thanikella/',
      instagram: 'https://www.instagram.com/l_.shreya._l',
    },
  },
  {
    id: 'rimi',
    name: 'Rimi Kumari',
    title: 'Content Co-Head',
    avatarUrl: '/images/Team/Rimi.png',
    department: 'Content',
    social: {
      github: 'https://github.com/rimikumari',
      linkedin: 'https://www.linkedin.com/in/rimi-kumari-technical/',
      instagram: 'https://www.instagram.com/rimikumari.tech/',
    },
  },
  // Social Media
  {
    id: 'pratyush',
    name: 'Pratyush Patwal',
    title: 'Social Media Head',
    avatarUrl: '/images/Team/Pratyush.png',
    department: 'Social Media',
    social: {
      github: 'https://github.com/pratyush1279',
      linkedin: 'https://www.linkedin.com/in/pratyush-patwal-198144333',
      instagram: 'https://www.instagram.com/ohhpratyush',
    },
  },
  {
    id: 'ayush-parashar',
    name: 'Ayush Parashar',
    title: 'Social Media Co-Head',
    avatarUrl: '/images/Team/Ayush_Parashar.png',
    department: 'Social Media',
    social: {
      github: 'https://github.com/ayushparashar91',
      linkedin: 'https://www.linkedin.com/in/ayush-parashar-49a596213',
      instagram: 'https://www.instagram.com/ayushparashar19',
    },
  },
  // Members
  {
    id: 'amisha',
    name: 'Amisha',
    title: 'Member',
    avatarUrl: '/images/Team/Amisha.png',
    department: 'Member',
    social: {
      github: 'https://github.com/Amisha1kumari',
      linkedin: 'https://www.linkedin.com/in/amisha-kumari-04bb10328',
      instagram: 'https://www.instagram.com/amixh.aa',
    },
  },
  {
    id: 'kartik',
    name: 'Kartik Mishra',
    title: 'Member',
    avatarUrl: '/images/Team/Kartik.png',
    department: 'Member',
    social: {
      github: 'https://github.com/codelawyer-max',
      linkedin: 'https://www.linkedin.com/in/kartik-mishra-6139b9335',
      instagram: 'https://www.instagram.com/kartikkmishraaa',
    },
  },
  {
    id: 'prince',
    name: 'Prince Kumar',
    title: 'Member',
    avatarUrl: '/images/Team/Prince.png',
    department: 'Member',
    social: {
      github: 'https://github.com/Princekr267',
      linkedin: 'https://www.linkedin.com/in/prince-kumar-27a12b315',
      instagram: 'https://www.instagram.com/princekrr267',
    },
  },
  {
    id: 'dilawar',
    name: 'Dilawar Ali',
    title: 'Member',
    avatarUrl: '/images/Team/Dilawar.png',
    department: 'Member',
    social: {
      github: 'https://github.com/Dilawar-ali313',
      linkedin: 'https://www.linkedin.com/in/dilawar-ali-4533ab335',
      instagram: 'https://www.instagram.com/dilawarzaidi._',
    },
  },
  {
    id: 'suhani',
    name: 'Suhani Mittal',
    title: 'Member',
    avatarUrl: '/images/Team/Suhani.png',
    department: 'Member',
    social: {
      github: 'https://github.com/suhani-ux123',
      linkedin: 'https://www.linkedin.com/in/suhani-mittal-a650a2381',
      instagram: 'https://www.instagram.com/suuhanii__m',
    },
  },
  {
    id: 'kushagra',
    name: 'Kushagra Pandey',
    title: 'Member',
    avatarUrl: '/images/Team/Kushagra.png',
    department: 'Member',
    social: {
      github: 'https://github.com/kushagra0333',
      linkedin: "https://www.linkedin.com/in/its-kushagra-pandey",
      instagram: 'https://www.instagram.com/its_kushagra_pandey',
    },
  },
  {
    id: 'tanvi',
    name: 'Tanvi Salhotra',
    title: 'Member',
    avatarUrl: '/images/Team/tanvi_salhotra.png',
    department: 'Member',
    social: {
      github: 'https://github.com/tan07vi',
      linkedin: 'http://www.linkedin.com/in/tanvi7709',
      instagram: 'https://www.instagram.com/nikoniko_7t',
    },
  },
  {
    id: 'anushka',
    name: 'Anushka Dua',
    title: 'Member',
    avatarUrl: '/images/Team/Anushka_Dua.png',
    department: 'Member',
    social: {
      github: 'https://github.com/anushkadua23',
      linkedin: 'https://www.linkedin.com/in/anushka-dua-06427131a',
      instagram: 'https://www.instagram.com/anushkaa_dua',
    },
  },
  {
    id: 'rimjhim',
    name: 'Rimjhim Shukla',
    title: 'Member',
    avatarUrl: '/images/Team/Rimjhim.png',
    department: 'Member',
    social: {
      github: 'https://github.com/shuklarimjhim87-a11y',
      linkedin: 'https://www.linkedin.com/in/rimjhim-shukla-a264203a8',
      instagram: 'https://www.instagram.com/_rimjhimshuklaa_',
    },
  },
  {
    id: 'bhumika',
    name: 'Bhumika Dobhal',
    title: 'Member',
    avatarUrl: '/images/Team/Bhumika_Dobhal.png',
    department: 'Member',
    social: {
      github: 'https://github.com/dobhalbhumikaaa',
      linkedin: 'https://www.linkedin.com/in/bhumika-dobhal-06118b381',
      instagram: 'https://www.instagram.com/bhumika_dobhal',
    },
  },
]

// ── Events Data ────────────────────────────────────────────────
export const EVENTS: Event[] = [
  {
    id: 'hacktivate2',
    title: 'Hacktivate 2.0',
    description: '36 hours. One Venue. Filled with talented builders. Hacktivate 2.0 is a 36-hour offline hackathon organized by Hashtag, where students, developers and tech enthusiasts from across India come together to stop talking about ideas and actually build them.',
    tag: 'Hackathon',
    status: 'past',
    registerUrl: 'https://hackculture.io/hackathons/hacktivate-2-0',
    officialWebsite: 'https://hacktivate-2-0-sigma.vercel.app/',
    poster: '/images/Events/posters/poster.png',
    gradientFrom: '#edac03',
    gradientTo: '#221643',
    duration: '36 Hours',
    venue: 'JIMS Greater Noida',
    teamSize: '2-4 Members required',
    prizePool: '₹15L+',
    eligibility: 'Open to all UG and PG students across India',
    tracks: [
      'ASI:ONE',
      'Best use of n8n',
      'Sports-Tech',
      'Cloud Computing',
      'Disaster Management',
      'Road Safety',
      'Agriculture',
      'Healthcare Management',
      'Environment Management',
      'Open Innovation'
    ],
    prizes: [
      { title: 'First Prize', amount: '₹ 15,000', winners: '1 winner' },
      { title: 'Second Prize', amount: '₹ 10,000', winners: '1 winner' },
      { title: 'Third Prize', amount: '₹ 5,000', winners: '1 winner' },
      { title: 'ASI:ONE Track Prize', amount: 'Internship Opportunity', winners: '1 winner' },
      { title: 'Best Beginners Team', amount: '₹ 1,000 in Goodies', winners: '1 winner' },
      { title: 'Best All Female Team', amount: '₹ 1,000 in Goodies', winners: '1 winner' }
    ],
    timeline: [
      {
        date: 'Jun 1 – Aug 26, 2026',
        location: 'Online',
        title: 'Registration 📝',
        description: 'Hackathon registration period. Sign up, form your team, and claim your spot at Hacktivate 2.0. Open from Jun 1 at 12:00 AM to Aug 26 at 11:59 PM.'
      },
      {
        date: 'Jun 1 – Aug 26, 2026',
        location: 'Online',
        title: 'Team Formation 🤝',
        description: 'Form teams and collaborate with other participants. Find your dream team before registrations close on Aug 26 at 11:59 PM.'
      },
      {
        date: 'Jun 1 – Aug 26, 2026',
        location: 'Online',
        title: 'Presentation Submission 📊',
        description: 'Submit your project idea presentation for evaluation. Window open from Jun 1 at 12:00 AM to Aug 26 at 11:59 PM.'
      },
      {
        date: 'To Be Announced',
        location: 'Online',
        title: 'Online Presentation Round 🖥️',
        description: 'Selected teams will showcase their ideas online to our panel of judges. Date and details to be announced soon.'
      },
      {
        date: 'To Be Announced',
        location: 'Online',
        title: 'Shortlisted Teams Announced 🎉',
        description: 'Teams selected for the offline hackathon at JIMSEMTC, Greater Noida are revealed. Date to be announced soon.'
      },
      {
        date: '11–12 Sep 2026',
        location: 'Offline at JIMS Greater Noida',
        title: 'Offline Hacking Round 🚀',
        description: '36 hours of non-stop building, mentoring, and pitching to industry experts at the campus.'
      }
    ]
  },
  {
    id: 'troubleshoot',
    title: 'TroubleShoot Ideathon',
    description:
      'A flagship ideathon hosted with Microsoft where students pitched real product ideas to industry experts. Attendees sharpened their problem framing, delivery, and presentation skills under professional mentorship.',
    tag: 'Ideathon',
    status: 'past',
    poster: '/images/Events/posters/troubleshoot.jpg',
    registerUrl: 'https://reskilll.com/hack/troubleshoot',
    gradientFrom: '#8ff5ff',
    gradientTo: '#00fc40',
  },
  {
    id: 'hack-battle',
    title: 'Hack Battle',
    description:
      'A high-energy Valorant tournament that brought competitive tech culture to campus. The event reinforced teamwork, strategy, and community spirit while celebrating the energy of student gaming culture.',
    tag: 'Gaming',
    status: 'past',
    poster: '/images/Events/posters/hack-battle.jpg',
    gradientFrom: '#ac89ff',
    gradientTo: '#ff6b9b',
  },
  {
    id: 'ideautsav',
    title: 'IdeaUtsav',
    description:
      'Our flagship innovation festival where teams turned insights into solutions. Participants pitched creative technology concepts and received expert feedback, recognition, and growth opportunities.',
    tag: 'Ideathon',
    status: 'past',
    poster: '/images/Events/posters/ideautsav.jpg',
    gradientFrom: '#00fc40',
    gradientTo: '#8ff5ff',
  },
  {
    id: 'brand-brawl',
    title: 'Brand Brawl',
    description:
      'A design-driven build challenge where students created websites with bold themes and strong brand storytelling. Teams were evaluated on usability, visual polish, and creativity under tight timelines.',
    tag: 'Design',
    status: 'past',
    poster: '/images/Events/posters/brand-brawl.jpg',
    gradientFrom: '#ac89ff',
    gradientTo: '#8ff5ff',
  },
  {
    id: 'cryptic-hunt',
    title: 'Cryptic Hunt',
    description:
      'A strategic puzzle challenge that tested logic, teamwork, and problem solving. Participants decoded clues across multiple rounds, sharpening analytical thinking and rapid decision-making.',
    tag: 'Hunt',
    status: 'past',
    poster: '/images/Events/posters/cryptic-hunt.jpg',
    gradientFrom: '#ff6b9b',
    gradientTo: '#ac89ff',
  },
  {
    id: 'treasure-hunt',
    title: 'Treasure Hunt',
    description:
      'A campus adventure designed around suspense and clever challenges. Teams navigated hidden clues, collaborated under pressure, and competed for the final prize with sharp problem solving.',
    tag: 'Hunt',
    status: 'past',
    poster: '/images/Events/posters/treasure-hunt.jpg',
    gradientFrom: '#8ff5ff',
    gradientTo: '#ac89ff',
  },
  {
    id: 'codetrek',
    title: 'CodeTrek',
    description:
      'A flagship coding competition where teams raced through real-time algorithmic challenges. The event highlighted technical skill, teamwork, and a strong drive to deliver polished solutions.',
    tag: 'Coding',
    status: 'past',
    poster: '/images/Events/posters/codetrek.jpg',
    gradientFrom: '#ac89ff',
    gradientTo: '#00fc40',
  },
]

// ── Blogs Data ────────────────────────────────────────────────
export interface Blog {
  id: string
  title: string
  excerpt: string
  tag: string
  readTime: string
  accent: string
  date: string
  featured: boolean
  coverImage?: string
}

export const BLOGS: Blog[] = [
  {
    id: 'defuse-or-die-the-ultimate-valorant-showdown',
    title: 'Defuse Or Die: The Ultimate Valorant Showdown',
    excerpt: 'A competitive Valorant tournament hosted by Hashtag, showcasing team strategy, esports spirit, and campus gaming culture.',
    tag: 'Gaming',
    readTime: '6 min read',
    accent: '#ff2e93',
    date: 'March 2025',
    featured: true,
    coverImage: '/images/Blogs/valorant-showdown.jpg',
  },
  {
    id: 'troubleshoot-at-microsoft-noida',
    title: 'Pitching Live at Microsoft Noida: Inside TroubleShoot',
    excerpt: 'From 3 AM wireframes to presenting live in front of industry mentors at Microsoft Office Noida — how our teams turned raw ideas into real prototypes.',
    tag: 'Hackathon',
    readTime: '7 min read',
    accent: '#06b6d4',
    date: 'February 2025',
    featured: true,
    coverImage: '/images/Events/posters/troubleshoot.jpg',
  },
  {
    id: 'welcome-to-hashtag',
    title: 'Welcome To Hashtag: Since 2019',
    excerpt: 'An inside look at Hashtag — our mission, retro-tech spirit, and student-led innovation culture at JIMS Greater Noida.',
    tag: 'Culture',
    readTime: '5 min read',
    accent: '#e5ff00',
    date: '2024',
    featured: false,
    coverImage: '/images/Blogs/welcome-to-hashtag.png',
  },
  {
    id: 'codetrek-recap',
    title: 'CodeTrek: Speed Meets Logic',
    excerpt: 'Timed algorithmic rounds push teams to write cleaner code faster than any textbook. Recapping our loudest, sharpest campus coding sprints.',
    tag: 'Engineering',
    readTime: '5 min read',
    accent: '#a3e635',
    date: 'October 2024',
    featured: false,
    coverImage: '/images/Events/posters/codetrek.jpg',
  },
  {
    id: 'designing-brands-and-bold-ideas',
    title: 'Brand Brawl & IdeaUtsav: Designing Under Pressure',
    excerpt: 'How designers, storytellers, and developers collided to craft full product identities and startup pitches in just a few hours.',
    tag: 'Design',
    readTime: '4 min read',
    accent: '#c084fc',
    date: 'November 2024',
    featured: false,
    coverImage: '/images/Events/posters/brand-brawl.jpg',
  },
  {
    id: 'behind-the-scenes-event-craft',
    title: 'How 24 Students Run Campus-Wide Tech Fests',
    excerpt: 'Sponsors, stage rigs, midnight checklists, and backup plans — the untold story of what it takes to organize Hashtag events.',
    tag: 'Community',
    readTime: '6 min read',
    accent: '#facc15',
    date: 'January 2025',
    featured: false,
    coverImage: '/images/Events/photos/img1.png',
  },
]


// ── Stats ──────────────────────────────────────────────────────
export const STATS: Stat[] = [
  { value: 25, suffix: '', label: 'Members' },
  { value: 9, suffix: '+', label: 'Events' },
  { value: 15, suffix: '+', label: 'Industry Partners' },
]

// ── Timeline Milestones ────────────────────────────────────────
export const MILESTONES: Milestone[] = [
  {
    year: '2019',
    title: 'Founded',
    description: 'Hashtag Official was born at JIMS Greater Noida with a vision to bridge the gap between academics and industry.',
    image: '/images/team-hero.jpg',
    badge: 'CHAPTER 01 · ORIGIN',
  },
  {
    year: '2019',
    title: 'First Event — Treasure Hunt',
    description: 'Our debut campus event was a mystery-filled adventure that sparked our signature collaborative culture.',
    image: '/images/Events/posters/treasure-hunt.jpg',
    badge: 'CHAPTER 02 · DEBUT HUNT',
  },
  {
    year: '2024',
    title: 'CodeTrek & Brand Brawl',
    description: 'Expanded into technical arenas — timed coding sprints, UI/UX brand battles, and creative dev competitions.',
    image: '/images/Events/posters/codetrek.jpg',
    badge: 'CHAPTER 03 · TECH ARENA',
  },
  {
    year: '2024',
    title: 'IdeaUtsav',
    description: 'Hosted our flagship ideation festival, celebrating startup thinking, rapid prototyping, and cross-campus pitches.',
    image: '/images/Events/posters/ideautsav.jpg',
    badge: 'CHAPTER 04 · IDEATION',
  },
  {
    year: '2025',
    title: 'Microsoft Partnership',
    description: 'Partnered with Microsoft for the TroubleShoot Ideathon — students pitching live at Microsoft Office Noida.',
    image: '/images/Events/posters/troubleshoot.jpg',
    badge: 'CHAPTER 05 · INDUSTRY',
  },
]

// ── Marquee Events (for scrolling banner) ─────────────────────
export const MARQUEE_EVENTS: string[] = [
  'TroubleShoot Ideathon',
  'Brand Brawl',
  'IdeaUtsav',
  'CodeTrek',
  'Cryptic Hunt',
  'Hack Battle',
  'Treasure Hunt',
]

// ── Event Moments Gallery ─────────────────────────────────────
export interface EventMomentImage {
  src: string
  alt: string
}

export const EVENT_MOMENTS: EventMomentImage[] = [
  { src: '/images/Events/photos/img8.jpeg', alt: 'Event Moment' },
  { src: '/images/Events/photos/img10.jpeg', alt: 'Event Moment' },
  { src: '/images/Events/photos/img9.jpeg', alt: 'Event Moment' },
  { src: '/images/Events/photos/img11.jpeg', alt: 'Event Moment' },
  { src: '/images/Events/photos/img12.jpeg', alt: 'Event Moment' },
  { src: '/images/Events/photos/img3.png', alt: 'Event Moment' },
  { src: '/images/Events/photos/img1.png', alt: 'Event Moment' },
  { src: '/images/Events/photos/img5.png', alt: 'Event Moment' },
  { src: '/images/Events/photos/img2.png', alt: 'Event Moment' },
  { src: '/images/Events/photos/img7.png', alt: 'Event Moment' },
  { src: '/images/Events/photos/img4.png', alt: 'Event Moment' },
  { src: '/images/Events/photos/img6.png', alt: 'Event Moment' },
]

// ── Departments ────────────────────────────────────────────────
export const DEPARTMENTS = [
  'All',
  'Leadership',
  'Technical',
  'Management',
  'Graphics',
  'Content',
  'Social Media',
  'Member',
] as const

export type Department = (typeof DEPARTMENTS)[number]

// ── About Content ──────────────────────────────────────────────

export const ABOUT_CONTENT = `Hashtag Society is a student-run technical community at JIMS Greater Noida that stands for hands-on learning, collaborative problem-solving, and inclusive tech leadership. We are committed to empowering members through workshops, projects, and partnerships that make technology education more accessible and career-ready.

Our mission is to bridge the gap between academic learning and industry standards, empowering students to build real-world projects, host exciting hackathons, and foster a thriving community of tech enthusiasts.`

export const JIMS_RELATION = `Hashtag is JIMS Greater Noida's premier student community, dedicated to cultivating a thriving network of developers, designers, and innovators. We work closely with the institution to provide students with opportunities to learn cutting-edge technologies, collaborate on meaningful projects, and prepare for successful careers in the tech industry.`
