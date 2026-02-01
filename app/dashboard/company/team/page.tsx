'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
    Mail,
    Shield,
    UserPlus,
    MoreVertical,
    Search,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export default function CompanyTeamPage() {
    const { user } = useAuth()

    // Mock team members
    const [members] = useState([
        { id: 1, name: user?.email?.split('@')[0] || 'Admin', email: user?.email || '', role: 'Owner', status: 'Active' },
        { id: 2, name: 'Sarah Recruiter', email: 'sarah@company.com', role: 'Recruiter', status: 'Active' },
        { id: 3, name: 'Mike Manager', email: 'mike@company.com', role: 'Viewer', status: 'Pending' },
    ])

    return (
        <div className="space-y-10 pb-20 text-foreground">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black mb-2 tracking-tight">Team <span className="gradient-text font-black">Management</span></h1>
                    <p className="text-muted-foreground text-lg font-medium">Collaborate and manage access for your recruitment squadron.</p>
                </div>
                <Button size="lg" className="h-14 rounded-2xl px-8 gradient-primary text-white font-black shadow-xl shadow-primary/20 border-0 hover:scale-105 transition-all text-xs uppercase tracking-widest">
                    <UserPlus className="w-5 h-5 mr-3" /> Invite New Member
                </Button>
            </motion.div>

            {/* Controls */}
            <div className="relative w-full md:w-[450px] group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                    placeholder="Search members by name or email..."
                    className="h-14 pl-14 rounded-2xl bg-card border-border focus:border-primary/50 text-base"
                />
            </div>

            <div className="rounded-[2.5rem] border border-border bg-card shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-muted/20 border-b border-border">
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Team Member</th>
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Privilege Level</th>
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">State</th>
                                <th className="px-10 py-6 text-right text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {members.map((member, idx) => (
                                <motion.tr
                                    key={member.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="border-b border-border hover:bg-muted/10 transition-colors group"
                                >
                                    <td className="px-10 py-8">
                                        <div className="flex items-center gap-5">
                                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary/10 to-secondary/10 flex items-center justify-center font-black text-primary text-xl border border-primary/10 group-hover:scale-105 transition-transform">
                                                {member.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-black text-lg tracking-tight">{member.name}</p>
                                                <p className="text-xs font-bold text-muted-foreground flex items-center gap-2"><Mail className="w-3.5 h-3.5 opacity-50 text-primary" /> {member.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-8">
                                        <span className="flex items-center gap-2.5 text-sm font-black uppercase tracking-widest text-secondary">
                                            <Shield className="w-4 h-4" /> {member.role}
                                        </span>
                                    </td>
                                    <td className="px-10 py-8">
                                        <span className={cn(
                                            "inline-flex items-center px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border",
                                            member.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 shadow-sm' : 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                                        )}>
                                            <div className={cn("w-1.5 h-1.5 rounded-full mr-2", member.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse')} />
                                            {member.status}
                                        </span>
                                    </td>
                                    <td className="px-10 py-8 text-right">
                                        <Button variant="ghost" size="icon" className="w-11 h-11 rounded-xl bg-muted/50 hover:bg-muted">
                                            <MoreVertical className="w-5 h-5 text-muted-foreground" />
                                        </Button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
