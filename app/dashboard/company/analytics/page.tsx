'use client'

import { motion } from 'framer-motion'
import {
    ClipboardList,
    Users,
    Eye,
    MousePointer2,
    CheckCircle2,
    Calendar,
    Download,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function CompanyAnalyticsPage() {
    const stats = [
        { label: 'Total Views', value: '4,285', icon: <Eye className="w-6 h-6" />, detail: '+12% from last month' },
        { label: 'Applications', value: '156', icon: <ClipboardList className="w-6 h-6" />, detail: '8% conversion rate' },
        { label: 'Avg. Clicks', value: '842', icon: <MousePointer2 className="w-6 h-6" />, detail: '+5% engagement' },
        { label: 'Success Hires', value: '12', icon: <CheckCircle2 className="w-6 h-6" />, detail: 'Target: 15' },
    ]

    return (
        <div className="space-y-10 pb-20 text-foreground">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black mb-2 tracking-tight">Recruitment <span className="gradient-text font-black">Analytics</span></h1>
                    <p className="text-muted-foreground text-lg font-medium">Global intelligence for organizational growth and talent acquisition.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="h-14 px-6 rounded-2xl border-2 font-black text-xs uppercase tracking-widest hover:bg-muted">
                        <Calendar className="w-5 h-5 mr-3 opacity-50" /> Annual Perspective
                    </Button>
                    <Button className="h-14 px-8 rounded-2xl gradient-primary text-white font-black shadow-xl shadow-primary/20 border-0 hover:scale-105 transition-all text-xs uppercase tracking-widest">
                        <Download className="w-5 h-5 mr-3" /> Intelligence Report
                    </Button>
                </div>
            </motion.div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-8 rounded-[2.5rem] border border-border bg-card shadow-sm group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-4 rounded-2xl bg-muted text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
                                {stat.icon}
                            </div>
                        </div>
                        <div className="relative z-10">
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</p>
                            <p className="text-4xl font-black">{stat.value}</p>
                            <p className="text-xs font-bold text-emerald-500 mt-4 flex items-center gap-1.5 ">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                {stat.detail}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Chart Area 1 */}
                <motion.div
                    initial={{ opacity: 0, x: -25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="p-10 rounded-[3rem] border border-border bg-card shadow-sm flex flex-col items-center justify-center text-center space-y-8 relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    <div className="space-y-2 relative z-10">
                        <h3 className="text-2xl font-black tracking-tight">Application Trajectory</h3>
                        <p className="text-muted-foreground text-sm font-medium">Real-time volume analysis across active pipelines.</p>
                    </div>
                    <div className="w-full flex items-end justify-between gap-3 h-48 px-10 relative z-10">
                        {[40, 70, 45, 90, 65, 80, 50, 75, 40].map((h, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ delay: 0.6 + i * 0.05, duration: 1, ease: "circOut" }}
                                    className="w-full bg-gradient-to-t from-primary/20 to-primary rounded-t-xl group-hover:shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-shadow duration-500"
                                />
                                <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">S{i + 1}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Chart Area 2 */}
                <motion.div
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="p-10 rounded-[3rem] border border-border bg-card shadow-sm flex flex-col items-center justify-center text-center space-y-8 relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-secondary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    <div className="space-y-2 relative z-10">
                        <h3 className="text-2xl font-black tracking-tight">Talent Match Distribution</h3>
                        <p className="text-muted-foreground text-sm font-medium">Evaluation of technical alignment for current applicants.</p>
                    </div>
                    <div className="relative w-56 h-56 group-hover:scale-105 transition-transform duration-700 relative z-10">
                        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                            <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-muted/10" />
                            <motion.circle
                                cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="10" fill="transparent"
                                className="text-primary"
                                strokeDasharray="251.2"
                                initial={{ strokeDashoffset: 251.2 }}
                                animate={{ strokeDashoffset: 75 }}
                                transition={{ duration: 2, ease: "circOut" }}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-5xl font-black gradient-text">70%</span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mt-2">Precision</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
