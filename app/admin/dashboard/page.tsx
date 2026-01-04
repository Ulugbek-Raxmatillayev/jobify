'use client'

import { motion } from 'framer-motion'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import { Users, Briefcase, FileText, TrendingUp, Scale } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts'

export default function AdminDashboard() {
  const stats = [
    {
      title: 'Total Users',
      value: '2,450',
      icon: Users,
      change: '+12% this month',
      color: 'text-accent',
    },
    {
      title: 'Total Lawyers',
      value: '156',
      icon: Scale,
      change: '+8 this month',
      color: 'text-success',
    },
    {
      title: 'Other Professionals',
      value: '89',
      icon: Briefcase,
      change: '+5 this month',
      color: 'text-accent',
    },
    {
      title: 'Total Job Requests',
      value: '1,234',
      icon: FileText,
      change: '+23% this month',
      color: 'text-success',
    },
    {
      title: 'Active Legal Problems',
      value: '456',
      icon: FileText,
      change: '+15% this month',
      color: 'text-warning',
    },
  ]

  const userGrowthData = [
    { month: 'Jan', users: 1200, lawyers: 120 },
    { month: 'Feb', users: 1500, lawyers: 135 },
    { month: 'Mar', users: 1800, lawyers: 142 },
    { month: 'Apr', users: 2100, lawyers: 148 },
    { month: 'May', users: 2300, lawyers: 152 },
    { month: 'Jun', users: 2450, lawyers: 156 },
  ]

  const requestData = [
    { category: 'Contract Law', requests: 320 },
    { category: 'Family Law', requests: 245 },
    { category: 'Employment Law', requests: 189 },
    { category: 'Commercial Law', requests: 156 },
    { category: 'Criminal Law', requests: 98 },
  ]

  return (
    <div className="min-h-screen">
      <Sidebar role="admin" />
      <main className="ml-64 pt-16 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-8 font-display">Admin Dashboard</h1>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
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

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
              <h2 className="text-2xl font-bold mb-6">User Growth</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(13, 22, 30, 0.95)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    name="Users"
                  />
                  <Line
                    type="monotone"
                    dataKey="lawyers"
                    stroke="#22C55E"
                    strokeWidth={2}
                    name="Lawyers"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <h2 className="text-2xl font-bold mb-6">Requests by Category</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={requestData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="category" stroke="#94A3B8" angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(13, 22, 30, 0.95)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="requests" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

