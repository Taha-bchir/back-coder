'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { motion } from 'framer-motion'
import {
  User as UserIcon,
  Save,
  Loader2,
  Mail,
  Phone,
  Linkedin,
  GraduationCap,
  Code,
  FileText,
  Plus,
  X,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import type { UpdateStudentProfileData } from '@/lib/types'
import Link from 'next/link'

export default function StudentProfilePage() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<UpdateStudentProfileData>({
    fullName: '',
    level: '',
    specialization: '',
    skills: [],
    phone: '',
    linkedin: '',
    cvUrl: '',
  })
  const [skillInput, setSkillInput] = useState('')

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await apiClient.getStudentProfile()
      if (response.success && response.data) {
        setFormData({
          fullName: response.data.fullName || '',
          level: response.data.level || '',
          specialization: response.data.specialization || '',
          skills: response.data.skills || [],
          phone: response.data.phone || '',
          linkedin: response.data.linkedin || '',
          cvUrl: response.data.cvUrl || '',
        })
      }
    } catch (err) {
      console.error("Failed to fetch profile", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const response = await apiClient.updateStudentProfile(formData)
      if (response.success) {
        alert('Profile updated successfully!')
      } else {
        alert(response.error || 'Failed to update profile')
      }
    } catch (err) {
      alert('An error occurred while saving')
    } finally {
      setSaving(false)
    }
  }

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills?.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...(formData.skills || []), skillInput.trim()]
      })
      setSkillInput('')
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setFormData({
      ...formData,
      skills: formData.skills?.filter(s => s !== skillToRemove)
    })
  }

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-10 pb-20 text-foreground">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-black mb-2 tracking-tight">
          Your <span className="gradient-text font-black">Profile</span>
        </h1>
        <p className="text-muted-foreground text-lg font-medium">Manage your professional identity and credentials</p>
      </motion.div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-10">
          {/* Personal Details */}
          <div className="p-10 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/2 rounded-full -mr-16 -mt-16" />
            <h3 className="text-2xl font-black flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                <UserIcon className="w-6 h-6" />
              </div>
              Personal Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Full Name</Label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="h-14 pl-12 rounded-2xl bg-muted/30 border-border focus:border-primary/50 text-base transition-all"
                    placeholder="John Doe"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    value={user?.email || ''}
                    disabled
                    className="h-14 pl-12 rounded-2xl bg-muted border-transparent opacity-60 cursor-not-allowed italic"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Academic Profile */}
          <div className="p-10 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8">
            <h3 className="text-2xl font-black flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600">
                <GraduationCap className="w-6 h-6" />
              </div>
              Academic profile
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Current Level</Label>
                <select
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  className="w-full h-14 px-6 rounded-2xl border border-border bg-muted/30 text-base outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Select Level</option>
                  <option value="1st Year">1st Year Engineering</option>
                  <option value="2nd Year">2nd Year Engineering</option>
                  <option value="3rd Year (PFE)">3rd Year (PFE)</option>
                  <option value="Master">Master Student</option>
                </select>
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Specialization</Label>
                <Input
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  className="h-14 px-6 rounded-2xl bg-muted/30 border-border"
                  placeholder="e.g. Software Engineering"
                />
              </div>
            </div>
          </div>

          {/* Skills & Expertise */}
          <div className="p-10 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8">
            <h3 className="text-2xl font-black flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600">
                <Code className="w-6 h-6" />
              </div>
              Skills & Expertise
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <Input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  placeholder="Add a skill (e.g. React, Python)"
                  className="h-14 px-6 rounded-2xl bg-muted/30 border-border flex-1"
                />
                <Button type="button" onClick={addSkill} className="h-14 w-14 rounded-2xl gradient-primary text-white font-black shrink-0">
                  <Plus className="w-6 h-6" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-3">
                {formData.skills?.map(skill => (
                  <motion.span
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    key={skill}
                    className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-primary/10 text-primary text-sm font-black border border-primary/10 group/skill"
                  >
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="hover:text-rose-500 transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </motion.span>
                ))}
                {(!formData.skills || formData.skills.length === 0) && (
                  <p className="text-sm text-muted-foreground font-medium italic opacity-50">No skills added yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contacts & Resume */}
        <div className="space-y-10">
          <div className="p-10 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8">
            <h3 className="text-2xl font-black flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-600">
                <Phone className="w-6 h-6" />
              </div>
              Contacts
            </h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Phone Number</Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="h-14 px-6 rounded-2xl bg-muted/30 border-border"
                  placeholder="+216 22 123 456"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">LinkedIn Profile</Label>
                <div className="relative">
                  <Linkedin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-600" />
                  <Input
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    className="h-14 pl-12 rounded-2xl bg-muted/30 border-border"
                    placeholder="linkedin.com/in/..."
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="p-10 rounded-[2.5rem] border border-border bg-card shadow-sm space-y-8">
            <h3 className="text-2xl font-black flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-600">
                <FileText className="w-6 h-6" />
              </div>
              Resume / CV
            </h3>
            <div className="p-10 border-2 border-dashed border-border rounded-[2rem] text-center bg-muted/20 group hover:border-primary/50 transition-colors">
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-10 group-hover:opacity-30 transition-opacity" />
              <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-6">PDF Document</p>
              <input
                type="file"
                id="cvUpload"
                className="hidden"
                accept=".pdf"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    setFormData({ ...formData, cvUrl: `uploads/${file.name}` })
                    alert(`File "${file.name}" selected. Placeholder path set for demo.`)
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                className="w-full h-14 rounded-2xl border-2 font-black tracking-wide hover:bg-muted"
                onClick={() => document.getElementById('cvUpload')?.click()}
              >
                Upload CV
              </Button>
            </div>
            <div className="space-y-3">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">Link to Online Portfolio</Label>
              <Input
                value={formData.cvUrl}
                onChange={(e) => setFormData({ ...formData, cvUrl: e.target.value })}
                className="h-14 px-6 rounded-2xl bg-muted/30 border-border italic text-xs"
                placeholder="Google Drive, Dropbox, or Personal Portfolio URL"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={saving}
            className="w-full h-20 rounded-[2rem] shadow-2xl shadow-primary/20 gradient-primary text-white text-xl font-black active:scale-95 transition-all"
          >
            {saving ? <Loader2 className="w-8 h-8 animate-spin" /> : "Save Profile"}
          </Button>

          <div className="p-8 rounded-[2rem] bg-slate-900 text-white shadow-xl space-y-6 relative overflow-hidden text-center sm:text-left">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -mr-16 -mt-16" />
            <h4 className="text-xl font-black relative z-10 italic">Quick Tip</h4>
            <p className="text-white/60 font-medium text-sm leading-relaxed relative z-10">
              A complete profile with a CV increases your chances of being contacted by recruiters by <span className="text-primary font-black">400%</span>.
            </p>
          </div>
        </div>
      </form>
    </div>
  )
}
