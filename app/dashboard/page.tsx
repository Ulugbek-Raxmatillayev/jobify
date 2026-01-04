'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { Briefcase, Send, Clock, Users, TrendingUp, FileText, Loader2 } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { jobRequestsApi, JobRequest } from '@/lib/api/job-requests'
import { useApi } from '@/hooks/useApi'
import Link from 'next/link'

export default function UserDashboard() {
  const router = useRouter()
  const { user, isAuthenticated, isLoading: authLoading } = useAuth('USER')
  const { data: requestsData, loading: requestsLoading, execute: fetchRequests } = useApi<{ data: JobRequest[]; total: number }>()
  const [stats, setStats] = useState({
    activeCases: 0,
    totalRequests: 0,
    pendingResponses: 0,
    bookedProfessionals: 0,
  })

  useEffect(() => {
    if (isAuthenticated && user?.role === 'USER') {
      fetchRequests(() => jobRequestsApi.getUserRequests(1, 100))
    }
  }, [isAuthenticated, user])

  useEffect(() => {
    if (requestsData?.data) {
      const requests = requestsData.data
      const activeCases = requests.filter(
        (r) => r.status === 'ACCEPTED' || r.status === 'PENDING'
      ).length
      const pendingResponses = requests.filter((r) => r.status === 'PENDING').length
      const bookedProfessionals = new Set(
        requests.filter((r) => r.workerId).map((r) => r.workerId)
      ).size

      setStats({
        activeCases,
        totalRequests: requests.length,
        pendingResponses,
        bookedProfessionals,
      })
    }
  }, [requestsData])

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    )
  }

  if (!isAuthenticated || user?.role !== 'USER') {
    return null
  }

  const statsCards = [
    {
      title: 'Active Legal Cases',
      value: stats.activeCases.toString(),
      icon: Briefcase,
      change: `${stats.activeCases} active`,
      color: 'text-accent',
    },
    {
      title: 'Total Sent Requests',
      value: stats.totalRequests.toString(),
      icon: Send,
      change: `${stats.totalRequests} total`,
      color: 'text-success',
    },
    {
      title: 'Pending Responses',
      value: stats.pendingResponses.toString(),
      icon: Clock,
      change: 'Awaiting reply',
      color: 'text-warning',
    },
    {
      title: 'Booked Professionals',
      value: stats.bookedProfessionals.toString(),
      icon: Users,
      change: `${stats.bookedProfessionals} professionals`,
      color: 'text-accent',
    },
  ]

  const recentActivity = requestsData?.data
    ?.slice(0, 5)
    .map((request) => ({
      id: request.id,
      type: 'request',
      title: request.subject,
      lawyer: request.worker
        ? `${request.worker.user.firstName} ${request.worker.user.lastName}`
        : 'Not assigned',
      status: request.status.toLowerCase(),
      date: new Date(request.createdAt).toLocaleDateString(),
    })) || []

  return (
    <div className="min-h-screen">
      <Sidebar role="user" />
      <main className="lg:ml-56 xl:ml-64 pt-14 sm:pt-16 p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 font-display">Dashboard</h1>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {statsCards.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 glass rounded-lg ${stat.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <TrendingUp className="w-4 h-4 text-success" />
                    </div>
                    <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                    <p className="text-text-secondary text-sm mb-2">{stat.title}</p>
                    <p className="text-xs text-success">{stat.change}</p>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Recent Activity</h2>
                <FileText className="w-5 h-5 text-text-secondary" />
              </div>
              <div className="space-y-4">
                {requestsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-accent" />
                  </div>
                ) : recentActivity.length > 0 ? (
                  recentActivity.map((activity) => (
                    <div
                      key={activity.id}
                      className="p-4 glass rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium mb-1">{activity.title}</p>
                          <p className="text-sm text-text-secondary">
                            Professional: <span className="text-accent">{activity.lawyer}</span>
                          </p>
                          <p className="text-xs text-text-secondary mt-2">{activity.date}</p>
                        </div>
                        <Badge
                          variant={
                            activity.status === 'accepted'
                              ? 'success'
                              : activity.status === 'pending'
                              ? 'secondary'
                              : activity.status === 'completed'
                              ? 'primary'
                              : 'secondary'
                          }
                        >
                          {activity.status}
                        </Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-text-secondary text-center py-8">
                    No recent activity
                  </p>
                )}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card>
              <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
              <div className="space-y-4">
                <Link
                  href="/workers"
                  className="block w-full p-4 glass rounded-lg text-left hover:bg-white/5 transition-colors"
                >
                  <h3 className="font-semibold mb-1">Find a Lawyer</h3>
                  <p className="text-sm text-text-secondary">
                    Browse verified lawyers for your legal needs
                  </p>
                </Link>
                <Link
                  href="/ai-tutor"
                  className="block w-full p-4 glass rounded-lg text-left hover:bg-white/5 transition-colors"
                >
                  <h3 className="font-semibold mb-1">Ask AI Assistant</h3>
                  <p className="text-sm text-text-secondary">
                    Get instant legal guidance from our AI
                  </p>
                </Link>
                <Link
                  href="/laws"
                  className="block w-full p-4 glass rounded-lg text-left hover:bg-white/5 transition-colors"
                >
                  <h3 className="font-semibold mb-1">View Laws</h3>
                  <p className="text-sm text-text-secondary">
                    Browse Uzbekistan legal documentation
                  </p>
                </Link>
              </div>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

