import { motion } from 'framer-motion'
import AlumniCard3D from '../components/ui/AlumniCard3D'

const ALUMNI = [
  {
    name: 'Anwesha Sen',
    role: 'President',
    photo: '/images/Alumni/Anwesha.png',
    accent: '#e5ff00',
    social: {
      github: 'https://github.com/anwesha1367',
      linkedin: 'https://www.linkedin.com/in/anwesha-sen-97170227b',
      instagram: 'https://www.instagram.com/anwesha_sen9405',
    },
  },
  {
    name: 'M. Abdullah Meraj',
    role: 'Vice-President',
    photo: '/images/Alumni/Abdullah.png',
    accent: '#a3e635',
    social: {
      github: 'https://github.com/mohdabdullahmeraj',
      linkedin: 'https://www.linkedin.com/in/mohdabdullahmeraj/',
      instagram: 'https://www.instagram.com/mohdabdullahmeraj/',
    },
  },
  {
    name: 'Priyal Jain',
    role: 'Secretary',
    photo: '/images/Alumni/Priyal.png',
    accent: '#c084fc',
    social: {
      github: 'https://github.com/pihu404',
      linkedin: 'https://www.linkedin.com/in/priyal-jain-92863b282',
      instagram: 'https://www.instagram.com/priyal2936',
    },
  },
  {
    name: 'Vanshika S.',
    role: 'Treasurer',
    photo: '/images/Alumni/Vanshika.png',
    accent: '#ff2e93',
    social: {
      github: 'https://github.com/Vanshika-Srivastava79',
      linkedin: 'https://www.linkedin.com/in/vanshikasrivastava79',
      instagram: 'https://www.instagram.com/vannssszzz/',
    },
  },
  {
    name: 'Ayush Kumar S.',
    role: 'Technical Head',
    photo: '/images/Alumni/Ayush_Kumar.png',
    accent: '#06b6d4',
    social: {
      github: 'https://github.com/ayushkumarsingh14',
      linkedin: 'https://www.linkedin.com/in/ayush-kumar-singh-7ba5862ba',
      instagram: 'https://www.instagram.com/ayush.feb14/',
    },
  },
  {
    name: 'Ankit Choudhary',
    role: 'Technical Co-Head',
    photo: '/images/Alumni/Ankit.png',
    accent: '#e5ff00',
    social: {
      github: 'https://github.com/ankit77003',
      linkedin: 'https://www.linkedin.com/in/ankit-choudhary-978a11266/',
      instagram: 'https://www.instagram.com/ankitchoudhary4141/',
    },
  },
  {
    name: 'Akshat Jain',
    role: 'Management Co-Head',
    photo: '/images/Alumni/Akshat_Jain.png',
    accent: '#c084fc',
    social: {
      github: 'https://github.com/Akshatjain2411',
      linkedin: 'https://www.linkedin.com/in/Akshatjain',
      instagram: 'https://www.instagram.com/akshatjain2411',
    },
  },
  {
    name: 'Shreya Sai',
    role: 'Content Head',
    photo: '/images/Alumni/Shreya.png',
    accent: '#ff2e93',
    social: {
      github: 'https://github.com/sst2105',
      linkedin: 'https://www.linkedin.com/in/shreya-sai-thanikella/',
      instagram: 'https://www.instagram.com/l_.shreya._l',
    },
  },
  {
    name: 'Pratyush Patwal',
    role: 'Social Media Head',
    photo: '/images/Alumni/Pratyush.png',
    accent: '#06b6d4',
    social: {
      github: 'https://github.com/pratyush1279',
      linkedin: 'https://www.linkedin.com/in/pratyush-patwal-198144333',
      instagram: 'https://www.instagram.com/ohhpratyush',
    },
  },
  {
    name: 'Ayush Parashar',
    role: 'Social Media Co-Head',
    photo: '/images/Alumni/Ayush_Parashar.png',
    accent: '#a3e635',
    social: {
      github: 'https://github.com/ayushparashar91',
      linkedin: 'https://www.linkedin.com/in/ayush-parashar-49a596213',
      instagram: 'https://www.instagram.com/ayushparashar19',
    },
  },
  {
    name: 'Asmit Kumar Roy',
    role: 'President',
    photo: '/images/Alumni/Asmit.png',
    accent: '#e5ff00',
    social: {
      github: 'https://github.com/asmitkumarroy',
      linkedin: 'https://www.linkedin.com/in/asmit-kumar-roy',
      instagram: 'https://www.instagram.com/_asmit_2304',
    },
  },
  {
    name: 'Neelesh Kumar',
    role: 'Vice-President',
    photo: '/images/Alumni/Neelesh.png',
    accent: '#a3e635',
    social: {
      github: 'https://github.com/neeleshkr22',
      linkedin: 'https://www.linkedin.com/in/neelesh-kumar-rana/',
      instagram: 'https://www.instagram.com/i.neeleshk',
    },
  },
  {
    name: 'Akshat Tyagi',
    role: 'Secretary',
    photo: '/images/Alumni/Akshat_Tyagi.png',
    accent: '#c084fc',
    social: {
      github: 'https://github.com/DastroG/',
      linkedin: 'https://www.linkedin.com/in/xyz/',
      instagram: 'https://www.instagram.com/akshattyagi_17/',
    },
  },
  {
    name: 'Kangna Shrivastava',
    role: 'Treasurer',
    photo: '/images/Alumni/Kangna.png',
    accent: '#ff2e93',
    social: {
      github: 'https://github.com/KangnaShrivastva',
      linkedin: 'http://www.linkedin.com/in/kangna-shrivastva-9b542523a',
      instagram: 'https://www.instagram.com/kangnaa._?igsh=MWVuNmcwMzFtMzc0aw==',
    },
  },
  {
    name: 'Rishabh Verma',
    role: 'Deputy Head',
    photo: '/images/Alumni/Rishabh.png',
    accent: '#06b6d4',
    social: {
      github: 'https://github.com/RishabhV28',
      linkedin: 'https://www.linkedin.com/in/rishabh-verma-9a4997262/',
      instagram: 'https://www.instagram.com/wh0.zip__',
    },
  },
  {
    name: 'Alok Kumar Jha',
    role: 'Head',
    photo: '/images/Alumni/Alok.png',
    accent: '#e5ff00',
    social: {
      github: 'https://github.com/alokjha099',
      linkedin: 'https://www.linkedin.com/in/alok-kumar-jha-3521a1265',
      instagram: 'https://www.instagram.com/alokjha245',
    },
  },
  {
    name: 'Harsh Naagar',
    role: 'Co-Head',
    photo: '/images/Alumni/Harsh.png',
    accent: '#c084fc',
    social: {
      github: 'https://github.com/HarshNaagar77',
      linkedin: 'https://www.linkedin.com/in/harsh-naagar-a4b5b8207',
      instagram: 'https://www.instagram.com/hnaagar04',
    },
  },
  {
    name: 'Sanskriti Bishnoi',
    role: 'Head',
    photo: '/images/Alumni/Sanskriti.png',
    accent: '#ff2e93',
    social: {
      github: 'https://github.com/Sanskriti-Vishnoi',
      linkedin: 'https://www.linkedin.com/in/sanskriti-vishnoi-00866926a',
      instagram: 'https://www.instagram.com/sanskriti_bishnoi/',
    },
  },
  { name: 'Nishit Mehta', role: 'Application Engineer @Quadrafort', photo: '/images/Alumni/Nishit.png', accent: '#06b6d4', email: 'nishit@example.com', linkedin: 'https://linkedin.com/in/nishit' },
  { name: 'Manav Sharma', role: 'Software Engineer @ Irdeto', photo: '/images/Alumni/Manav.jpeg', accent: '#a3e635', email: 'manav@example.com', linkedin: 'https://linkedin.com/in/manav' },
  { name: 'Agamjot Singh', role: 'Full Stack Developer @ Mojo Web', photo: '/images/Alumni/Agamjot.jpg', accent: '#c084fc', email: 'agamjot@example.com', linkedin: 'https://linkedin.com/in/agamjot' },
  { name: 'Divyanshu S', role: 'Founder @2ByteCode', photo: '/images/Alumni/Divyanshu.jpeg', accent: '#ff2e93', email: 'divyanshu@example.com', linkedin: 'https://linkedin.com/in/divyanshu' },
  { name: 'Satyajeet Sau', role: 'Engineer @IUS Digital Solutions', photo: '/images/Alumni/satya.jpg', accent: '#e5ff00', email: 'satyajeet@example.com', linkedin: 'https://linkedin.com/in/satyajeet' },
  { name: 'Mayank Pruthi', role: 'Frontend Dev @White Light IT', photo: '/images/Alumni/Mayank.jpg', accent: '#a3e635', email: 'mayank@example.com', linkedin: 'https://linkedin.com/in/mayank' },
  { name: 'Mehul Anand', role: 'Intern @IIT Delhi', photo: '/images/Alumni/Mehul.jpeg', accent: '#c084fc', email: 'mehul@example.com', linkedin: 'https://linkedin.com/in/mehul' },
  { name: 'Harsh Nainwaya', role: 'Intern @BirchStreet Systems', photo: '/images/Alumni/Harsh_Nainwaya.jpg', accent: '#ff2e93', email: 'harsh@example.com', linkedin: 'https://linkedin.com/in/harsh' },
  { name: 'Tanuja Pujari', role: 'Ex Software Dev Intern @SUEZ', photo: '/images/Alumni/Tanuja.jpg', accent: '#06b6d4', email: 'tanuja@example.com', linkedin: 'https://linkedin.com/in/tanuja' },
  { name: 'Charu Aggarwal', role: 'System Engineer @TCS', photo: '/images/Alumni/charu.jpeg', accent: '#a3e635', email: 'charu@example.com', linkedin: 'https://linkedin.com/in/charu' },
  { name: 'Nikhil Aswal', role: 'Frontend Dev @Staar Payout', photo: '/images/Alumni/Nikhil.jpg', accent: '#c084fc', email: 'nikhil@example.com', linkedin: 'https://linkedin.com/in/nikhil' },
  { name: 'Kunal Singh', role: 'Tech Intern @ Spay India', photo: '/images/Alumni/Kunal.jpg', accent: '#ff2e93', email: 'kunal@example.com', linkedin: 'https://linkedin.com/in/kunal' },
]

export default function Alumni(): JSX.Element {
  return (
    <div className="relative z-10 pt-24">
      <section className="section-sm px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.2, 0, 0, 1] }}
            className="text-center flex flex-col items-center mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-white drop-shadow-[4px_4px_0_#111]">
              The Legacy<br />
              <span className="text-[#e5ff00]">Lives On</span>
            </h1>
            <p className="text-text-muted text-base md:text-lg max-w-xl font-body leading-relaxed mx-auto">
              Our alumni have gone on to work at top companies and startups.
              They built Hashtag — and Hashtag built them.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {ALUMNI.map((a) => (
              <div key={a.name} className="h-full">
                <AlumniCard3D member={a} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
