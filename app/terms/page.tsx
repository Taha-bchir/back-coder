'use client'

import { AnimatedBackground } from '@/components/animated-background'
import { InteractiveCursor } from '@/components/interactive-cursor'
import { ThemeToggle } from '@/components/theme-toggle'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Gavel, CheckSquare, AlertTriangle, Scale } from 'lucide-react'

export default function TermsPage() {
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
                <div className="max-w-4xl mx-auto space-y-12">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
                        <div className="inline-flex p-4 rounded-3xl bg-secondary/10 text-secondary mb-2">
                            <Gavel className="w-10 h-10" />
                        </div>
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic">Terms <span className="gradient-text">of Service</span></h1>
                        <p className="text-xl text-muted-foreground font-medium italic">Agreement with LINKED - from campus to career</p>
                    </motion.div>

                    <section className="p-10 md:p-16 rounded-[3rem] border border-border/50 bg-card/40 backdrop-blur-xl shadow-xl space-y-10 font-medium">
                        <div className="space-y-4">
                            <h2 className="text-2xl font-black flex items-center gap-3 text-secondary italic"><CheckSquare className="w-6 h-6" /> 1. Acceptance of Terms</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                By creating an account on LINKED, you agree to comply with and be bound by these terms. If you do not agree, please do not use the platform.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-black flex items-center gap-3 text-primary italic"><Scale className="w-6 h-6" /> 2. User Responsibilities</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Users are responsible for providing accurate information. Companies must only post legitimate job offers. Students must represent their skills honestly as they transition from campus to career.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-black flex items-center gap-3 text-orange-500 italic"><AlertTriangle className="w-6 h-6" /> 3. Prohibited Activities</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                You may not use the platform to harass others, post fraudulent content, or attempt to bypass security measures. LINKED administrators reserve the right to ban users who violate these rules.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h2 className="text-2xl font-black italic">4. Termination</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                We reserve the right to terminate or suspend access to our service immediately, without prior notice or liability, for any reason whatsoever.
                            </p>
                        </div>

                        <div className="pt-10 border-t border-border/50 text-center uppercase tracking-widest text-[10px] font-black">
                            <p className="text-muted-foreground italic">These terms are subject to change. Continued use of LINKED constitutes acceptance of updated terms.</p>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    )
}
