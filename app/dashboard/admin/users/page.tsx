'use client'

import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Users,
    Search,
    UserCheck,
    Building,
    Mail,
    MoreHorizontal,
    Trash2,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import type { User } from '@/lib/types'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [roleFilter, setRoleFilter] = useState<string>('all')

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        setLoading(true)
        const response = await apiClient.getUsers()
        if (response.success && response.data) {
            setUsers(response.data)
        }
        setLoading(false)
    }

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.email.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesRole = roleFilter === 'all' || user.role === roleFilter
        return matchesSearch && matchesRole
    })

    return (
        <div className="space-y-10 pb-20 text-foreground">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-4xl font-black mb-2 tracking-tight">User <span className="gradient-text font-black">Administration</span></h1>
                <p className="text-muted-foreground text-lg font-medium">Global console for platform participants and access control.</p>
            </motion.div>

            <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
                <div className="relative w-full md:w-[500px] group">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input
                        placeholder="Search users by email or ID..."
                        className="h-14 pl-14 rounded-2xl bg-card border-border focus:border-primary/50 text-base"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex bg-muted/50 p-1.5 rounded-2xl border border-border shrink-0">
                    {['all', 'STUDENT', 'COMPANY', 'ADMIN'].map((role) => (
                        <button
                            key={role}
                            onClick={() => setRoleFilter(role)}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300",
                                roleFilter === role
                                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {role === 'all' ? 'Universal' : role}
                        </button>
                    ))}
                </div>
            </div>

            <div className="rounded-[2.5rem] border border-border bg-card shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/20 border-b border-border">
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Identity</th>
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Access Privilege</th>
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Registry Date</th>
                                <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Status</th>
                                <th className="px-10 py-6 text-right text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Commands</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {loading ? (
                                    Array(5).fill(0).map((_, i) => (
                                        <tr key={i} className="animate-pulse">
                                            <td colSpan={5} className="px-10 py-8 h-24 border-b border-border/20" />
                                        </tr>
                                    ))
                                ) : filteredUsers.map((user, idx) => (
                                    <motion.tr
                                        key={user._id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ delay: idx * 0.03 }}
                                        className="border-b border-border hover:bg-muted/10 transition-colors group"
                                    >
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-5">
                                                <div className={cn(
                                                    "w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black transition-all group-hover:scale-105 shadow-sm",
                                                    user.role === 'STUDENT' ? 'bg-blue-500/10 text-blue-600 border border-blue-500/20' :
                                                        user.role === 'COMPANY' ? 'bg-purple-500/10 text-purple-600 border border-purple-500/20' :
                                                            'bg-rose-500/10 text-rose-600 border border-rose-500/20'
                                                )}>
                                                    {user.email.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-black text-lg tracking-tight">{user.email.split('@')[0]}</p>
                                                    <p className="text-xs font-bold text-muted-foreground flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-primary/50" /> {user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <span className={cn(
                                                "inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border",
                                                user.role === 'STUDENT' ? 'bg-blue-500/5 text-blue-600 border-blue-500/10' :
                                                    user.role === 'COMPANY' ? 'bg-purple-500/5 text-purple-600 border-purple-500/10' :
                                                        'bg-rose-500/5 text-rose-600 border-rose-500/10'
                                            )}>
                                                {user.role === 'STUDENT' ? <UserCheck className="w-3.5 h-3.5" /> : <Building className="w-3.5 h-3.5" />}
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8 text-sm font-bold text-muted-foreground">
                                            {new Date(user.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </td>
                                        <td className="px-10 py-8">
                                            <span className={cn(
                                                "px-3 py-1.5 rounded-xl text-[10px] font-black tracking-[0.2em] uppercase border",
                                                user.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 shadow-sm' : 'bg-orange-500/10 text-orange-600 border-orange-500/20'
                                            )}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="w-11 h-11 rounded-xl bg-muted/50 hover:bg-rose-500 hover:text-white transition-all text-rose-500"
                                                    onClick={async () => {
                                                        if (confirm(`Authorize final deletion for ${user.email}? This action cannot be reversed.`)) {
                                                            const res = await apiClient.deleteUser(user._id)
                                                            if (res.success) {
                                                                setUsers(prev => prev.filter(u => u._id !== user._id))
                                                                alert('Identity purged successfully')
                                                            } else {
                                                                alert(res.error || 'Failed to purge identity')
                                                            }
                                                        }
                                                    }}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="w-11 h-11 rounded-xl bg-muted/50">
                                                    <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                                                </Button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
