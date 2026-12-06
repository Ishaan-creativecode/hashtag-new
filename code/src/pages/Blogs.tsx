import { motion } from 'framer-motion'
import { BLOGS } from '../constants/data'
import AcertinityCard3D from '../components/visuals/AcertinityCard3D'

export default function Blogs(): JSX.Element {
  const allPosts = BLOGS

  return (
    <div className="relative z-10 pt-24">
      <section className="section px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center flex flex-col items-center mx-auto mb-12 md:mb-16"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.0] mb-6 tracking-tight text-white drop-shadow-[4px_4px_0_#111]">
              Stories from the<br />
              <span className="text-[#e5ff00]">Frontier</span>
            </h1>
            <p className="text-text-muted text-base md:text-lg max-w-2xl font-body leading-relaxed mx-auto">
              Technical deep-dives, community culture, and campus innovation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 mb-16">
            {allPosts.map((blog, idx) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="h-full flex justify-center"
              >
                <AcertinityCard3D
                  id={blog.id}
                  image={blog.coverImage}
                  header={blog.title}
                  readTime={blog.readTime}
                  desc={blog.excerpt}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
