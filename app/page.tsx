'use client';

import { AnimatedBackground } from '@/components/animated-background'
import { InteractiveCursor } from '@/components/interactive-cursor'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Navbar } from '@/components/navbar'
import { Rocket, Building, Compass } from 'lucide-react'

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      <InteractiveCursor />
      <Navbar />

      {/* Hero Section */}
      <main className="relative z-10 min-h-screen flex items-center justify-center pt-24 px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center space-y-12"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-9xl font-black leading-none uppercase italic pb-4 mb-4"
            >
              from <span className="gradient-text inline-block pr-12">campus</span> <br className="hidden md:block" /> to career
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium italic opacity-80"
            >
              The definitive platform for engineering excellence. Navigate your professional journey from campus to career with top industry leaders.
            </motion.p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center pt-4"
          >
            <Link href="/explore">
              <Button
                size="lg"
                className="h-16 px-10 text-lg rounded-2xl gradient-primary text-white shadow-xl shadow-primary/20 hover:scale-105 transition-all duration-300 font-bold border-0"
              >
                Explore Opportunities
              </Button>
            </Link>
            <Link href="/partner">
              <Button
                size="lg"
                variant="outline"
                className="h-16 px-10 text-lg rounded-2xl hover:bg-primary/10 transition-all duration-300 bg-background/50 backdrop-blur-sm border-2 font-bold"
              >
                Become a Partner
              </Button>
            </Link>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-4 md:gap-12 pt-20 border-t border-border/50"
          >
            {[
              { label: 'Students', value: '1000+' },
              { label: 'Companies', value: '50+' },
              { label: 'Offers', value: '200+' },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1 text-center group">
                <p className="text-4xl md:text-5xl font-black gradient-text group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </main>

      {/* Trust Section */}
      <section className="relative z-10 py-32 px-4 md:px-8 bg-background/40 backdrop-blur-md border-y border-border/50">
        <div className="max-w-6xl mx-auto space-y-24">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-black">
              Platform <span className="gradient-text">Powerhouse</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              Everything you need to navigate your professional future.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'For Students',
                description: 'Unlock exclusive job offers and internships tailored to your profile and skills.',
                icon: <Rocket className="w-10 h-10 text-primary" />,
                color: 'from-pink-500/10 to-transparent'
              },
              {
                title: 'For Companies',
                description: 'Recruit the next generation of engineers directly from the campus to your career pipeline.',
                icon: <Building className="w-10 h-10 text-orange-500" />,
                color: 'from-orange-500/10 to-transparent'
              },
              {
                title: 'Global Network',
                description: 'Join a thriving community of pioneers and industry leaders.',
                icon: <Compass className="w-10 h-10 text-blue-500" />,
                color: 'from-blue-500/10 to-transparent'
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`p-10 rounded-[2.5rem] border border-border/50 bg-card hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 relative overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="mb-6 relative z-10">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed relative z-10 font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border bg-card/80 backdrop-blur-md py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6 text-foreground">
              <div className="flex items-center gap-2 group">
                <div className="w-10 h-10 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform shadow-lg">
                  <img src="/logo-01.png" alt="LINKED Logo" className="w-full h-full object-cover" />
                </div>
                <span className="font-black text-2xl tracking-tighter italic">LINKED</span>
              </div>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                Empowering the next generation of tech leaders through meaningful connections.
              </p>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold uppercase tracking-widest text-[10px] text-muted-foreground">Resources</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li><Link href="/explore" className="hover:text-primary transition-colors">Browse Jobs</Link></li>
                <li><Link href="/explore" className="hover:text-primary transition-colors">Internships</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold uppercase tracking-widest text-[10px] text-muted-foreground">Company</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                <li><Link href="/partner" className="hover:text-primary transition-colors">Post an Offer</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold uppercase tracking-widest text-[10px] text-muted-foreground">Legal</h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-muted-foreground font-black uppercase tracking-widest">
              © 2024 LINKED. from campus to career.
            </p>
            <div className="flex gap-6">
              {/* Social icons could go here */}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
