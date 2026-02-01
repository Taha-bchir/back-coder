'use client'

import { AnimatedBackground } from '@/components/animated-background'
import { InteractiveCursor } from '@/components/interactive-cursor'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle2, Building, Handshake, Users, Trophy } from 'lucide-react'

export default function PartnerPage() {
    const benefits = [
        { title: 'Top Talent Access', description: 'Connect with over 1,000 engineering students specializing in Software, Electronics, and Telecommunications.', icon: <Users className="w-8 h-8 text-primary" /> },
        { title: 'Brand Visibility', description: 'Showcase your company brand to the next generation of tech leaders through our platform and annual event.', icon: <Trophy className="w-8 h-8 text-secondary" /> },
        { title: 'Streamlined Recruitment', description: 'Manage offers and applications efficiently with nuestra dedicated company dashboard.', icon: <CheckCircle2 className="w-8 h-8 text-green-500" /> },
        { title: 'Industry Collaboration', description: 'Bridge the gap between academia and industry by participating in workshops and seminars.', icon: <Handshake className="w-8 h-8 text-blue-500" /> },
    ]

    return (
        <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
            <AnimatedBackground />
            <InteractiveCursor />

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 md:px-12 md:py-6">
                <Link href="/" className="text-2xl font-black gradient-text italic">
                    LINKED
                </Link>
                <ThemeToggle />
            </nav>

            <main className="relative z-10 pt-32 pb-20 px-6 md:px-12">
                <div className="max-w-6xl mx-auto space-y-24">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center space-y-6"
                    >
                        <h1 className="text-5xl md:text-7xl font-black tracking-tight">
                            Partner with <span className="gradient-text">Excellence</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                            Join dozens of industry leaders in shaping the future of engineering talent.
                            The premier platform for connecting campus to career.
                        </p>
                        <div className="flex justify-center gap-4 pt-4">
                            <Link href="/auth/register?role=company">
                                <Button size="lg" className="gradient-primary text-white h-14 px-10 rounded-2xl shadow-xl hover:scale-105 transition-all">
                                    Register as Partner
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button size="lg" variant="outline" className="h-14 px-10 rounded-2xl border-border/50 bg-transparent">
                                    Contact Support
                                </Button>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Benefits Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 rounded-[2.5rem] border border-border/50 bg-card/40 backdrop-blur-xl hover:border-primary/30 transition-all group"
                            >
                                <div className="mb-6">{benefit.icon}</div>
                                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Trusted By Placeholder */}
                    <div className="text-center space-y-12">
                        <h2 className="text-3xl font-bold opacity-50 uppercase tracking-[0.2em]">Trusted By Industry Leaders</h2>
                        <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40 contrast-125">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className="flex items-center gap-2 font-black text-3xl">
                                    <Building className="w-8 h-8" /> LOGO
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer Call to Action */}
                    <motion.div
                        className="p-12 md:p-20 rounded-[3rem] border border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 text-center space-y-8"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-black">Ready to scale your team?</h2>
                        <p className="text-lg text-muted-foreground max-w-xl mx-auto italic">&quot;LINKED has been our primary source of talent for the last 3 years. The quality of students is exceptional.&quot;</p>
                        <Link href="/auth/register?role=company">
                            <Button size="lg" className="gradient-primary text-white h-14 px-12 rounded-2xl font-black tracking-tight">
                                Start Your Partnership Today
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </main>

            <footer className="text-center py-10 opacity-50 text-[10px] font-black uppercase tracking-widest">
                © 2024 LINKED. from campus to career.
            </footer>
        </div>
    )
}
