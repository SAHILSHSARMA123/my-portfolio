'use client'

import { motion } from 'framer-motion'
import { Code, Zap, Palette } from 'lucide-react'

const About = () => {
  const skills = [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
      icon: Code,
      color: 'from-blue-400 to-cyan-400',
    },
    {
      category: 'Performance',
      items: ['Web Optimization', 'Responsive Design', 'SEO', 'Accessibility'],
      icon: Zap,
      color: 'from-purple-400 to-pink-400',
    },
    {
      category: 'Design',
      items: ['UI/UX Design', 'Figma', 'Animations', 'Component Design'],
      icon: Palette,
      color: 'from-pink-400 to-rose-400',
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate frontend developer with expertise in building modern, scalable web applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              I&apos;m a Frontend Developer based in Hamirpur, Himachal Pradesh, with a passion for creating beautiful and functional web experiences. Currently working at AiMantra, I specialize in React, Next.js, and modern frontend technologies.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              With a BTech in Information Technology from Chandigarh University, I bring both technical expertise and creative thinking to every project. I love collaborating with designers and backend developers to deliver seamless user experiences.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              When I&apos;m not coding, you can find me exploring new web technologies, contributing to open-source projects, or crafting the next big idea.
            </p>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-3 pt-4 border-t border-purple-500/20"
            >
              <div className="flex items-center gap-3">
                <span className="text-purple-400 font-semibold">📍</span>
                <span className="text-gray-300">Hamirpur, Himachal Pradesh</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-purple-400 font-semibold">📧</span>
                <span className="text-gray-300">sahilmodgil102@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-purple-400 font-semibold">📱</span>
                <span className="text-gray-300">+91 62308 54845</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              { label: 'Projects Completed', value: '10+', emoji: '🚀' },
              { label: 'Happy Clients', value: '5+', emoji: '😊' },
              { label: 'Years Experience', value: '2+', emoji: '⚡' },
              { label: 'Tech Skills', value: '8+', emoji: '🛠️' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 text-center group hover:border-purple-500/50 transition-all duration-300"
              >
                <p className="text-3xl mb-2 group-hover:scale-125 transition-transform duration-300">
                  {stat.emoji}
                </p>
                <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <motion.div
                key={skill.category}
                variants={item}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative"
              >
                {/* Glassmorphism Card */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />

                <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 group-hover:border-purple-500/60 transition-all duration-300">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`inline-block p-3 rounded-lg bg-gradient-to-r ${skill.color} bg-opacity-20 mb-4`}
                  >
                    <Icon className={`w-6 h-6 text-transparent bg-gradient-to-r ${skill.color} bg-clip-text`} />
                  </motion.div>

                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                    {skill.category}
                  </h3>

                  <ul className="space-y-2">
                    {skill.items.map((skillItem, i) => (
                      <motion.li
                        key={skillItem}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * i }}
                        className="flex items-center gap-2 text-gray-300 group-hover:text-gray-200 transition-colors"
                      >
                        <motion.span
                          className="w-1.5 h-1.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + 0.1 * i }}
                        />
                        {skillItem}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default About
