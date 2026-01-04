'use client'

import { motion } from 'framer-motion'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import { Inbox, CheckCircle, XCircle, DollarSign, TrendingUp } from 'lucide-react'

export default function WorkerDashboard() {
  const stats = [
    {
      title: 'Incoming Requests',
      value: '12',
      icon: Inbox,
      change: '+5 new',
      color: 'text-accent',
    },
    {
      title: 'Accepted Cases',
      value: '45',
      icon: CheckCircle,
      change: '+8 this month',
      color: 'text-success',
    },
    {
      title: 'Rejected Requests',
      value: '3',
      icon: XCircle,
      change: 'This month',
      color: 'text-danger',
    },
    {
      title: 'Total Earnings',
      value: '$12,450',
      icon: DollarSign,
      change: '+$2,100 this month',
      color: 'text-success',
    },
  ]

  const recentRequests = [
    {
      id: 1,
      client: 'Alice Johnson',
      subject: 'Contract Review Needed',
      date: '2 hours ago',
      status: 'pending',
    },
    {
      id: 2,
      client: 'Bob Williams',
      subject: 'Legal Consultation',
      date: '5 hours ago',
      status: 'pending',
    },
    {
      id: 3,
      client: 'Carol Davis',
      subject: 'Document Review',
      date: '1 day ago',
      status: 'accepted',
    },
  ]

  return (
    <div className="min-h-screen">
      <main className="ml-64 pt-20 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-8 font-display">Worker Dashboard</h1>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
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

          {/* Recent Requests */}
          <Card>
            <h2 className="text-2xl font-bold mb-6">Recent Requests</h2>
            <div className="space-y-4">
              {recentRequests.map((request) => (
                <div
                  key={request.id}
                  className="p-4 glass rounded-lg hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{request.subject}</h3>
                      <p className="text-sm text-text-secondary mb-2">
                        Client: <span className="text-accent">{request.client}</span>
                      </p>
                      <p className="text-xs text-text-secondary">{request.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          request.status === 'accepted'
                            ? 'success'
                            : request.status === 'pending'
                            ? 'secondary'
                            : 'danger'
                        }
                      >
                        {request.status}
                      </Badge>
                      <button className="px-4 py-2 glass rounded-lg hover:bg-white/5 transition-colors text-sm">
                        View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}

