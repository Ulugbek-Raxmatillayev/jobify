'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import { Star, MapPin, Briefcase, Clock, Video, MessageSquare, Send, Loader2, AlertCircle } from 'lucide-react'
import { workersApi, Worker } from '@/lib/api/workers'
import { videosApi, Video } from '@/lib/api/videos'
import { jobRequestsApi } from '@/lib/api/job-requests'
import { useApi } from '@/hooks/useApi'
import { useAuth } from '@/hooks/useAuth'

export default function WorkerProfilePage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [requestData, setRequestData] = useState({
    subject: '',
    description: '',
  })
  const { data: worker, loading: workerLoading, execute: fetchWorker } = useApi<Worker>()
  const { data: videosData, loading: videosLoading, execute: fetchVideos } = useApi<{ data: Video[] }>()
  const { loading: requestLoading, execute: sendRequest, error: requestError } = useApi()

  useEffect(() => {
    fetchWorker(() => workersApi.getWorkerById(params.id))
    fetchVideos(() => videosApi.getAllVideos(undefined, params.id, 1, 10))
  }, [params.id])

  const handleSendRequest = async () => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    if (!requestData.subject || !requestData.description) {
      return
    }

    if (!worker) return

    try {
      await sendRequest(() =>
        jobRequestsApi.createRequest({
          profession: worker.profession,
          subject: requestData.subject,
          problemDescription: requestData.description,
        })
      )
      setShowRequestModal(false)
      setRequestData({ subject: '', description: '' })
      // Optionally show success message or redirect
      router.push('/dashboard')
    } catch (err) {
      // Error handled in useApi
    }
  }

  if (workerLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    )
  }

  if (!worker) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-text-secondary">Worker not found</p>
      </div>
    )
  }

  const initials = `${worker.user.firstName[0]}${worker.user.lastName[0]}`.toUpperCase()
  const videos = videosData?.data || []

  return (
    <div className="min-h-screen">
      <Sidebar role="user" />
      <main className="lg:ml-56 xl:ml-64 pt-14 sm:pt-16 p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          {/* Profile Header */}
          <Card className="mb-6 sm:mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 sm:gap-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-accent flex items-center justify-center text-white font-bold text-2xl sm:text-3xl flex-shrink-0">
                {initials}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold font-display">
                    {worker.user.firstName} {worker.user.lastName}
                  </h1>
                  {worker.isApproved && (
                    <Badge variant="success">Verified</Badge>
                  )}
                </div>
                <p className="text-xl text-text-secondary mb-4 capitalize">{worker.profession.toLowerCase()}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
                    <span className="font-semibold text-white">{worker.rating.toFixed(1)}</span>
                    <span className="ml-1">({worker.totalReviews || 0} reviews)</span>
                  </div>
                  {worker.location && (
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {worker.location}
                    </div>
                  )}
                  {worker.experience && (
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {worker.experience}
                    </div>
                  )}
                  {worker.specialization && (
                    <div className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-1" />
                      {worker.specialization}
                    </div>
                  )}
                </div>
              </div>
              <Button
                variant="primary"
                size="lg"
                onClick={() => setShowRequestModal(true)}
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Send Request
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bio */}
              {worker.bio && (
                <Card>
                  <h2 className="text-2xl font-bold mb-4">About</h2>
                  <p className="text-text-secondary leading-relaxed">{worker.bio}</p>
                </Card>
              )}

              {/* Skills */}
              {worker.skills && worker.skills.length > 0 && (
                <Card>
                  <h2 className="text-2xl font-bold mb-4">Skills & Expertise</h2>
                  <div className="flex flex-wrap gap-2">
                    {worker.skills.map((skill, index) => (
                      <Badge key={index} variant="primary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              )}

              {/* Solution Videos */}
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold">Solution Videos</h2>
                  <Badge variant="secondary">{videos.length} videos</Badge>
                </div>
                {videosLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-accent" />
                  </div>
                ) : videos.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {videos.map((video) => (
                      <div
                        key={video.id}
                        className="p-4 glass rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center mb-2">
                          <Video className="w-5 h-5 text-accent mr-2" />
                          <h3 className="font-semibold">{video.title}</h3>
                        </div>
                        {video.description && (
                          <p className="text-sm text-text-secondary mb-2 line-clamp-2">
                            {video.description}
                          </p>
                        )}
                        <p className="text-sm text-text-secondary">{video.views} views</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-text-secondary text-center py-8">No videos available</p>
                )}
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <h3 className="font-bold mb-4">Quick Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Response Time</span>
                    <span className="font-semibold">Within 24h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Acceptance Rate</span>
                    <span className="font-semibold">95%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Completed Jobs</span>
                    <span className="font-semibold">234</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </motion.div>

        {/* Request Modal */}
        <Modal
          isOpen={showRequestModal}
          onClose={() => setShowRequestModal(false)}
          title="Send Request"
        >
          <div className="space-y-4">
            {requestError && (
              <div className="p-4 glass rounded-lg border border-danger/50 bg-danger/10 flex items-center gap-2 text-danger">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">{requestError}</span>
              </div>
            )}
            <Input
              label="Subject"
              placeholder="Brief description of your request"
              value={requestData.subject}
              onChange={(e) =>
                setRequestData({ ...requestData, subject: e.target.value })
              }
              disabled={requestLoading}
              required
            />
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Description
              </label>
              <textarea
                className="w-full px-4 py-3 glass rounded-lg text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all min-h-[150px]"
                placeholder="Describe your legal problem or question in detail..."
                value={requestData.description}
                onChange={(e) =>
                  setRequestData({ ...requestData, description: e.target.value })
                }
                disabled={requestLoading}
                required
              />
            </div>
            <div className="flex gap-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowRequestModal(false)}
                disabled={requestLoading}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={handleSendRequest}
                disabled={requestLoading || !requestData.subject || !requestData.description}
              >
                {requestLoading ? (
                  <Loader2 className="w-4 h-4 mr-2 inline animate-spin" />
                ) : (
                  <Send className="w-4 h-4 mr-2 inline" />
                )}
                Send Request
              </Button>
            </div>
          </div>
        </Modal>
      </main>
    </div>
  )
}

