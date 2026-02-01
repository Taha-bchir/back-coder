'use client'

import { AnimatedBackground } from '@/components/animated-background'
import { InteractiveCursor } from '@/components/interactive-cursor'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Navbar } from '@/components/navbar'

export default function ContactPage() {
    const [sending, setSending] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSending(true)
        setTimeout(() => {
            setSending(false)
            alert('Message sent successfully! We will get back to you soon.')
        }, 1500)
    }

    return (
        <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
            <AnimatedBackground />
            <InteractiveCursor />
            <Navbar />

            <main className="relative z-10 pt-40 pb-20 px-6 md:px-12">
                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
                    {/* Left Side: Info */}
                    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
                        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9]">
                            Get in <span className="gradient-text">Touch</span>
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                            Have questions about the forum? Need technical support? Use the form to reach out to our team.
                        </p>

                        <div className="space-y-8">
                            {[
                                { icon: <Mail className="w-6 h-6" />, label: 'Email', value: 'contact@forum-enetcom.com' },
                                { icon: <Phone className="w-6 h-6" />, label: 'Phone', value: '+216 74 123 456' },
                                { icon: <MapPin className="w-6 h-6" />, label: 'Location', value: 'Technopôle de Sfax, 3021 Sfax, Tunisia' },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-6 group">
                                    <div className="p-5 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">{item.label}</p>
                                        <p className="font-bold text-xl">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-10 md:p-14 rounded-[3rem] border border-border bg-card shadow-2xl relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 group-hover:scale-110 transition-transform duration-700" />

                        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <Label className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Full Name</Label>
                                    <Input required placeholder="John Doe" className="h-14 bg-background/50 rounded-2xl border-border px-6 font-medium focus:ring-4 focus:ring-primary/10 transition-all" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Email Address</Label>
                                    <Input required type="email" placeholder="john@example.com" className="h-14 bg-background/50 rounded-2xl border-border px-6 font-medium focus:ring-4 focus:ring-primary/10 transition-all" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <Label className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Subject</Label>
                                <Input required placeholder="How can we help?" className="h-14 bg-background/50 rounded-2xl border-border px-6 font-medium focus:ring-4 focus:ring-primary/10 transition-all" />
                            </div>
                            <div className="space-y-3">
                                <Label className="text-xs font-black uppercase tracking-widest opacity-60 ml-1">Message</Label>
                                <textarea
                                    required
                                    rows={5}
                                    placeholder="Type your message here..."
                                    className="w-full p-6 rounded-[2rem] border border-border bg-background/50 outline-none focus:ring-4 focus:ring-primary/10 transition-all text-sm resize-none font-medium"
                                />
                            </div>
                            <Button
                                disabled={sending}
                                type="submit"
                                className="w-full h-16 rounded-[2rem] gradient-primary text-white font-black text-xl shadow-xl shadow-primary/20 hover:scale-[1.03] transition-all active:scale-95 border-0"
                            >
                                {sending ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Send className="w-5 h-5 mr-3" /> Send Message</>}
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </main>
        </div>
    )
}
