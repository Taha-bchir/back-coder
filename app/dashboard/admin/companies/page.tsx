'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import {
    Building2,
    CheckCircle2,
    XCircle,
    Search,
    Check,
    Clock,
    Trash2,
    Edit2,
    Save,
    X,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

type CompanyItem = { _id: string; email?: string; status?: string; profile?: { _id: string; name: string; verified: boolean; description?: string }; name?: string; verified?: boolean; description?: string }

export default function AdminCompaniesPage() {
    const { logout } = useAuth()
    const [companies, setCompanies] = useState<CompanyItem[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [filterStatus, setFilterStatus] = useState<'all' | 'verified' | 'pending'>('all')
    const [editingCompany, setEditingCompany] = useState<CompanyItem | null>(null)
    const [editData, setEditData] = useState({ name: '', description: '' })

    useEffect(() => {
        fetchCompanies()
    }, [])

    const fetchCompanies = async () => {
        setLoading(true)
        const response = await apiClient.getCompanies()
        if (response.success && response.data) {
            setCompanies(response.data)
        }
        setLoading(false)
    }

    const handleToggleVerification = async (companyId: string, isActive: boolean) => {
        const newStatus = isActive ? 'PENDING' : 'ACTIVE'
        const response = await apiClient.updateCompanyStatus(companyId, newStatus)
        if (response.success) {
            setCompanies(prev => prev.map(c =>
                c._id === companyId ? { ...c, status: newStatus } : c
            ))
            fetchCompanies()
        }
    }

    const handleDeleteCompany = async (company: CompanyItem) => {
        const userId = company._id
        if (!confirm(`Are you sure you want to delete ${getCompanyName(company)}? This will remove all their offers and applications.`)) return

        const response = await apiClient.deleteCompany(userId)
        if (response.success) {
            setCompanies(prev => prev.filter(c => c._id !== company._id))
            alert('Company deleted successfully')
        } else {
            alert(response.error || 'Failed to delete company')
        }
    }

    const startEditing = (company: CompanyItem) => {
        setEditingCompany(company)
        setEditData({
            name: getCompanyName(company),
            description: company.profile?.description || company.description || ''
        })
    }

    const handleUpdateCompany = async () => {
        if (!editingCompany) return
        const userId = editingCompany._id
        const response = await apiClient.updateCompany(userId, editData)
        if (response.success) {
            fetchCompanies()
            setEditingCompany(null)
            alert('Company updated successfully')
        } else {
            alert(response.error || 'Failed to update company')
        }
    }

    const getCompanyName = (c: CompanyItem) => c.profile?.name || c.name || c.email || 'Company'
    const isVerified = (c: CompanyItem) => c.status === 'ACTIVE' || c.profile?.verified || c.verified

    const filteredCompanies = companies.filter(company => {
        const name = getCompanyName(company)
        const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase())
        const verified = isVerified(company)
        const matchesFilter =
            filterStatus === 'all' ||
            (filterStatus === 'verified' && verified) ||
            (filterStatus === 'pending' && !verified)
        return matchesSearch && matchesFilter
    })

    return (
        <div className="space-y-10 pb-20 text-foreground">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-4xl font-black mb-2 tracking-tight">Company <span className="gradient-text font-black">Management</span></h1>
                <p className="text-muted-foreground text-lg font-medium">Coordinate partnerships and authenticate organizational identities.</p>
            </motion.div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
                <div className="relative w-full md:w-[500px] group">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input
                        placeholder="Search by company name, email..."
                        className="pl-14 h-14 rounded-2xl bg-card border-border focus:border-primary/50 text-base"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex bg-muted/50 p-1.5 rounded-2xl border border-border shrink-0">
                    {[
                        { id: 'all', label: 'All Partners' },
                        { id: 'pending', label: 'Pending' },
                        { id: 'verified', label: 'Verified' }
                    ].map((btn) => (
                        <button
                            key={btn.id}
                            onClick={() => setFilterStatus(btn.id as any)}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300",
                                filterStatus === btn.id
                                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Edit Panel */}
            {editingCompany && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-10 rounded-[2.5rem] border-2 border-primary/20 bg-primary/5 space-y-8 relative overflow-hidden"
                >
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-black">Update Entity: <span className="text-primary">{getCompanyName(editingCompany)}</span></h2>
                        <Button variant="ghost" className="rounded-xl hover:bg-rose-500/10 hover:text-rose-600" onClick={() => setEditingCompany(null)}><X className="w-5 h-5" /></Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                            <Label className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-50">Public Name</Label>
                            <Input value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })} className="h-14 rounded-xl bg-background border-border" />
                        </div>
                        <div className="space-y-3">
                            <Label className="text-[10px] font-black uppercase tracking-widest ml-1 opacity-50">Operational Focus</Label>
                            <Input value={editData.description} onChange={e => setEditData({ ...editData, description: e.target.value })} className="h-14 rounded-xl bg-background border-border" />
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <Button onClick={handleUpdateCompany} className="h-14 px-8 rounded-2xl gradient-primary text-white font-black shadow-lg shadow-primary/20 border-0">Commit Changes</Button>
                        <Button variant="outline" onClick={() => setEditingCompany(null)} className="h-14 px-8 rounded-2xl border-2 font-black">Cancel</Button>
                    </div>
                </motion.div>
            )}

            {/* Content Table */}
            {loading ? (
                <div className="space-y-6">
                    {[1, 2, 3].map(i => <div key={i} className="h-24 bg-muted/40 animate-pulse rounded-[2rem] border border-border" />)}
                </div>
            ) : filteredCompanies.length === 0 ? (
                <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-border bg-muted/10">
                    <Building2 className="w-20 h-20 mx-auto text-muted-foreground/20 mb-6" />
                    <h3 className="text-2xl font-black mb-2">No organizations found</h3>
                    <p className="text-muted-foreground font-medium">Try adjusting your filters or search criteria.</p>
                </div>
            ) : (
                <div className="rounded-[2.5rem] border border-border bg-card shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border bg-muted/20">
                                    <th className="px-10 py-6 text-left text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Entity Details</th>
                                    <th className="px-10 py-6 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Status</th>
                                    <th className="px-10 py-6 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Registry Date</th>
                                    <th className="px-10 py-6 text-right text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Governance</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCompanies.map((company, idx) => (
                                    <motion.tr
                                        key={company._id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.03 }}
                                        className="border-b border-border hover:bg-muted/30 transition-colors group"
                                    >
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center font-black text-primary text-xl border border-border group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                                    {getCompanyName(company).charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-black text-lg tracking-tight">{getCompanyName(company)}</p>
                                                    <p className="text-xs font-bold text-muted-foreground line-clamp-1 max-w-[300px]">{(company as any).profile?.description || (company as any).description || company.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-center">
                                            {isVerified(company) ? (
                                                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                                                    <CheckCircle2 className="w-3.5 h-3.5 mr-2" /> Verified Partner
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-500/10 text-amber-600 border border-amber-500/20 shadow-sm">
                                                    <Clock className="w-3.5 h-3.5 mr-2" /> Pending Authentication
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-10 py-6 text-center text-sm font-bold text-muted-foreground">
                                            {(company as any).createdAt ? new Date((company as any).createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}
                                        </td>
                                        <td className="px-10 py-6 text-right">
                                            <div className="flex justify-end gap-3">
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    className="w-11 h-11 rounded-xl bg-muted/50 hover:bg-blue-500 hover:text-white transition-all"
                                                    onClick={() => startEditing(company)}
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </Button>
                                                {isVerified(company) ? (
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="w-11 h-11 rounded-xl bg-muted/50 hover:bg-amber-500 hover:text-white transition-all text-amber-600"
                                                        onClick={() => handleToggleVerification(company._id, true)}
                                                    >
                                                        <XCircle className="w-4 h-4" />
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        size="icon"
                                                        variant="ghost"
                                                        className="w-11 h-11 rounded-xl bg-muted/50 hover:bg-emerald-500 hover:text-white transition-all text-emerald-600"
                                                        onClick={() => handleToggleVerification(company._id, false)}
                                                    >
                                                        <Check className="w-4 h-4" />
                                                    </Button>
                                                )}
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    className="w-11 h-11 rounded-xl bg-muted/50 hover:bg-rose-500 hover:text-white transition-all text-rose-500"
                                                    onClick={() => handleDeleteCompany(company)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )
}
