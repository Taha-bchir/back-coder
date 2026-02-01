'use client'

import Link from 'next/link'
import { AnimatedBackground } from '@/components/animated-background'
import { InteractiveCursor } from '@/components/interactive-cursor'
import { Navbar } from '@/components/navbar'
import { motion } from 'framer-motion'
import { Calendar, Users, Award, ExternalLink, History } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const pastForums = [
    {
        id: '1',
        title: 'ENET\'COM Forum 2023',
        year: 2023,
        theme: 'Innovating for a Sustainable Future',
        description: 'The 10th edition focused on green technology and sustainable development in the IT sector. Featuring over 40 companies and 800 students.',
        stats: { students: '800+', companies: '45+', offers: '150+' },
        color: 'from-emerald-500/20 to-transparent'
    },
    {
        id: '2',
        title: 'ENET\'COM Forum 2022',
        year: 2022,
        theme: 'Artificial Intelligence & Large Scale Data',
        description: 'A deep dive into the world of AI, machine learning and big data analytics. Celebrating the return to physical events after the pandemic.',
        stats: { students: '700+', companies: '35+', offers: '120+' },
        color: 'from-blue-500/20 to-transparent'
    },
    {
        id: '3',
        title: 'ENET\'COM Forum 2021',
        year: 2021,
        theme: 'The Digital Transformation Era',
        description: 'A fully virtual experience that broke boundaries and connected students with international tech giants despite global challenges.',
        stats: { students: '1200+', companies: '50+', offers: '200+' },
        color: 'from-purple-500/20 to-transparent'
    }
]

export default function PastForumsPage() {
    return (
        <div className="relative min-h-screen overflow-hidden bg-background">
            <AnimatedBackground />
            <InteractiveCursor />
            <Navbar />

            <main className="relative z-10 pt-32 px-4 md:px-8 pb-32">
                <div className="max-w-7xl mx-auto space-y-20">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center max-w-3xl mx-auto space-y-6"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest border border-primary/20">
                            <History className="w-4 h-4" />
                            Archive Exploration
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter">
                            Our <span className="gradient-text">Legacy</span>
                        </h1>
                        <p className="text-xl text-muted-foreground font-medium italic">
                            &quot;from campus to career&quot; - Through the years of connecting excellence.
                        </p>
                    </motion.div>

                    {/* Timeline Grid */}
                    <div className="grid gap-12">
                        {pastForums.map((forum, idx) => (
                            <motion.div
                                key={forum.id}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="group relative"
                            >
                                <div className="grid md:grid-cols-2 gap-8 items-center">
                                    <div className={cn(
                                        "order-2 md:order-none space-y-6 p-10 rounded-[3rem] bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 shadow-xl group-hover:shadow-primary/5",
                                        idx % 2 === 0 ? "" : "md:order-last"
                                    )}>
                                        <div className="flex items-center justify-between">
                                            <span className="text-5xl font-black text-primary/20 group-hover:text-primary/40 transition-colors uppercase tracking-widest italic">{forum.year}</span>
                                            <Award className="w-8 h-8 text-primary opacity-50" />
                                        </div>
                                        <div className="space-y-2">
                                            <h3 className="text-3xl font-black tracking-tight group-hover:text-primary transition-colors">{forum.title}</h3>
                                            <p className="text-sm font-bold text-primary italic">&quot;{forum.theme}&quot;</p>
                                        </div>
                                        <p className="text-muted-foreground font-medium leading-relaxed">
                                            {forum.description}
                                        </p>
                                        <div className="grid grid-cols-3 gap-4 pt-6 mt-6 border-t border-border/50">
                                            <div>
                                                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Students</p>
                                                <p className="text-xl font-black">{forum.stats.students}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Companies</p>
                                                <p className="text-xl font-black">{forum.stats.companies}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Offers</p>
                                                <p className="text-xl font-black">{forum.stats.offers}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="relative h-full min-h-[300px] rounded-[3rem] overflow-hidden bg-muted group-hover:scale-[1.02] transition-transform duration-700 shadow-2xl">
                                        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-60", forum.color)} />
                                        <div className="absolute inset-x-8 bottom-8 p-8 rounded-[2rem] bg-background/40 backdrop-blur-xl border border-white/10 text-foreground hidden sm:block">
                                            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-2 opacity-70">Event Highlight</p>
                                            <p className="font-bold flex items-center justify-between">
                                                Explore Year in Review
                                                <Button size="icon" variant="ghost" className="rounded-full h-8 w-8 bg-white/10 hover:bg-white text-foreground hover:text-background">
                                                    <ExternalLink className="w-4 h-4" />
                                                </Button>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="p-16 rounded-[4rem] bg-primary text-white text-center space-y-8 relative overflow-hidden group shadow-2xl shadow-primary/20"
                    >
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
                        <h2 className="text-4xl md:text-6xl font-black relative z-10 leading-tight tracking-tighter uppercase italic">
                            Be part of the <br /> <span className="text-white/40">next chapter</span>
                        </h2>
                        <div className="flex justify-center gap-4 relative z-10 pt-4">
                            <Link href="/register">
                                <Button size="lg" className="h-16 px-12 rounded-2xl bg-white text-primary hover:bg-white/90 font-black uppercase tracking-widest text-xs border-0 shadow-xl">
                                    Join LINKED Today
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    )
}

