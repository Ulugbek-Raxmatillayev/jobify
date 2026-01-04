'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { User, Mail, Lock, Clock, FileText, Loader2, AlertCircle, CheckCircle } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { usersApi } from '@/lib/api/users'
import { jobRequestsApi, JobRequest } from '@/lib/api/job-requests'
import { useApi } from '@/hooks/useApi'
interface ProfileType {
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
}
export default function ProfilePage() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'history'>('profile')
  const [profileData, setProfileData] = useState<ProfileType>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [saveSuccess, setSaveSuccess] = useState(false)
  const { data: userProfile, loading: profileLoading, execute: fetchProfile } = useApi()
  const { data: requestsData, loading: requestsLoading, execute: fetchRequests } = useApi<{ data: JobRequest[] }>()
  const { loading: updateLoading, execute: updateProfile, error: updateError } = useApi()

  useEffect(() => {
    fetchProfile(() => usersApi.getProfile())
    fetchRequests(() => jobRequestsApi.getUserRequests(1, 50))
  }, [])

  useEffect(() => {
    if (userProfile) {
      setProfileData({
        firstName: userProfile.firstName || '',
        lastName: userProfile.lastName || '',
        email: userProfile.email || '',
        phone: userProfile.phone || '',
      })
    }
  }, [userProfile])

  const handleSaveProfile = async () => {
    try {
      await updateProfile(() => usersApi.updateProfile(profileData))
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (err) {
      // Error handled in useApi
    }
  }

  const requestHistory = requestsData?.data?.map((req) => ({
    id: req.id,
    title: req.subject,
    lawyer: req.worker
      ? `${req.worker.user.firstName} ${req.worker.user.lastName}`
      : 'Not assigned',
    status: req.status.toLowerCase(),
    date: new Date(req.createdAt).toLocaleDateString(),
  })) || []

  return (
    <div className="min-h-screen">
      <Sidebar role="user" />
      <main className="ml-64 pt-16 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-8 font-display">Profile Settings</h1>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-glass-border">
            {[
              { id: 'profile', label: 'Profile', icon: User },
              { id: 'password', label: 'Password', icon: Lock },
              { id: 'history', label: 'Request History', icon: FileText },
            ].map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${activeTab === tab.id
                      ? 'border-accent text-accent'
                      : 'border-transparent text-text-secondary hover:text-white'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <Card>
              <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
              {profileLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 animate-spin text-accent" />
                </div>
              ) : (
                <div className="space-y-6">
                  {saveSuccess && (
                    <div className="p-4 glass rounded-lg border border-success/50 bg-success/10 flex items-center gap-2 text-success">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm">Profile updated successfully!</span>
                    </div>
                  )}
                  {updateError && (
                    <div className="p-4 glass rounded-lg border border-danger/50 bg-danger/10 flex items-center gap-2 text-danger">
                      <AlertCircle className="w-5 h-5" />
                      <span className="text-sm">{updateError}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      value={profileData.firstName}
                      onChange={(e) =>
                        setProfileData({ ...profileData, firstName: e.target.value })
                      }
                      disabled={updateLoading}
                    />
                    <Input
                      label="Last Name"
                      value={profileData.lastName}
                      onChange={(e) =>
                        setProfileData({ ...profileData, lastName: e.target.value })
                      }
                      disabled={updateLoading}
                    />
                  </div>
                  <Input
                    label="Email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) =>
                      setProfileData({ ...profileData, email: e.target.value })
                    }
                    disabled={updateLoading}
                  />
                  <Input
                    label="Phone"
                    value={profileData.phone}
                    onChange={(e) =>
                      setProfileData({ ...profileData, phone: e.target.value })
                    }
                    disabled={updateLoading}
                  />
                  <Button
                    variant="primary"
                    onClick={handleSaveProfile}
                    disabled={updateLoading}
                  >
                    {updateLoading ? 'Saving...' : 'Save Changes'}
                  </Button>
                </div>
              )}
            </Card>
          )}

          {/* Password Tab */}
          {activeTab === 'password' && (
            <Card>
              <h2 className="text-2xl font-bold mb-6">Change Password</h2>
              <div className="space-y-6">
                <Input
                  label="Current Password"
                  type="password"
                  placeholder="Enter current password"
                />
                <Input
                  label="New Password"
                  type="password"
                  placeholder="Enter new password"
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  placeholder="Confirm new password"
                />
                <Button variant="primary">Update Password</Button>
              </div>
            </Card>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <Card>
              <h2 className="text-2xl font-bold mb-6">Request History</h2>
              {requestsLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 animate-spin text-accent" />
                </div>
              ) : requestHistory.length > 0 ? (
                <div className="space-y-4">
                  {requestHistory.map((request) => (
                    <div
                      key={request.id}
                      className="p-4 glass rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{request.title}</h3>
                          <p className="text-sm text-text-secondary mb-2">
                            Professional: <span className="text-accent">{request.lawyer}</span>
                          </p>
                          <div className="flex items-center gap-4 text-sm text-text-secondary">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {request.date}
                            </div>
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${request.status === 'completed'
                                  ? 'bg-success/20 text-success'
                                  : request.status === 'accepted'
                                    ? 'bg-accent/20 text-accent'
                                    : request.status === 'pending'
                                      ? 'bg-glass-bg text-text-secondary'
                                      : 'bg-danger/20 text-danger'
                                }`}
                            >
                              {request.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-text-secondary text-center py-12">No request history</p>
              )}
            </Card>
          )}
        </motion.div>
      </main>
    </div>
  )
}

