'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import Link from 'next/link'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Hotel Management System',
      description: 'A comprehensive system to manage hotel bookings, room availability, and customer records with a responsive UI.',
      tags: ['React.js', 'Tailwind CSS', 'JavaScript'],
      github: 'https://github.com',
      live: 'https://example.com',
      date: 'May 2025 - June 2025',
    },
    {
      id: 2,
      title: 'Personal Portfolio',
      description: 'A full-stack portfolio website to showcase projects and technical skills with dynamic sections and smooth transitions.',
      tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
      github: 'https://github.com',
      live: 'https://example.com',
      date: 'July 2025 - August 2025',
    },
    {
      id: 3,
      title: 'Expense Management App',
      description: 'A system to track and manage daily expenses with category-wise filtering and real-time data updates.',
      tags: ['React.js', 'CSS', 'JavaScript'],
      github: 'https://github.com',
      live: 'https://example.com',
      date: 'September 2025 - December 2025',
    },
    {
      id: 4,
      title: 'Spotify Clone',
      description: 'A music streaming web app replicating core functionalities with responsive design and interactive features.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com',
      live: 'https://example.com',
      date: 'February 2023 - May 2023',
    },
    {
      id: 5,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with product listings, shopping cart, and checkout functionality.',
      tags: ['React.js', 'Next.js', 'Tailwind CSS'],
      github: 'https://github.com',
      live: 'https://example.com',
      date: 'October 2024 - January 2025',
    },
    {
      id: 6,
      title: 'Task Management Dashboard',
      description: 'A productivity dashboard with task creation, editing, and tracking features with beautiful animations.',
      tags: ['React.js', 'TypeScript', 'Tailwind CSS'],
      github: 'https://github.com',
      live: 'https://example.com',
      date: 'March 2024 - May 2024',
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
              Featured Projects
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A selection of my recent projects showcasing my skills in web development
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={item}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative h-full"
            >
              {/* Glassmorphism Card */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />

              <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-purple-500/30 rounded-2xl overflow-hidden h-full flex flex-col group-hover:border-purple-500/60 transition-all duration-300">
                {/* Project Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 overflow-hidden">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-pink-500/30"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
                      {project.id}
                    </span>
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="flex gap-2 w-full">
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white text-sm font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                      >
                        <Github size={16} />
                        Code
                      </Link>
                      <Link
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/50 rounded-lg text-white text-sm font-semibold hover:bg-purple-500/30 transition-all duration-300 backdrop-blur-sm"
                      >
                        <ExternalLink size={16} />
                        Live
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  <p className="text-gray-500 text-xs mb-4 font-medium">
                    {project.date}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="px-2 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-purple-500/50 text-purple-300 text-xs font-semibold"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link href="#contact" className="group">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 inline-block">
              View All Projects
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
