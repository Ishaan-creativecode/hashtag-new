import { motion } from 'framer-motion'
import AlumniCard3D from '../components/ui/AlumniCard3D'

const ALUMNI = [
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
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {ALUMNI.map((a, idx) => (
              <motion.div
                key={a.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04, duration: 0.45 }}
              >
                <AlumniCard3D member={a} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
