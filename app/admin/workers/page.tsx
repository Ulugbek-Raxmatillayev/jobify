'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { Search, CheckCircle, XCircle, Trash2, Eye, Scale } from 'lucide-react'

export default function AdminWorkersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState<'all' | 'lawyer' | 'developer' | 'designer' | 'smm'>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'approved' | 'pending'>('all')

  const workers = [
    {
      id: 1,
      name: 'John Smith',
      profession: 'lawyer',
      specialization: 'Contract Law',
      email: 'john@example.com',
      status: 'approved',
      rating: 4.9,
      completedJobs: 234,
      joinDate: '2023-06-15',
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      profession: 'lawyer',
      specialization: 'Family Law',
      email: 'sarah@example.com',
      status: 'approved',
      rating: 4.8,
      completedJobs: 189,
      joinDate: '2023-07-20',
    },
    {
      id: 3,
      name: 'Michael Brown',
      profession: 'lawyer',
      specialization: 'Corporate Law',
      email: 'michael@example.com',
      status: 'pending',
      rating: 0,
      completedJobs: 0,
      joinDate: '2024-01-10',
    },
    {
      id: 4,
      name: 'Emily Davis',
      profession: 'developer',
      specialization: 'Legal Tech',
      email: 'emily@example.com',
      status: 'approved',
      rating: 4.7,
      completedJobs: 45,
      joinDate: '2023-09-05',
    },
  ]

  const professionOptions = [
    { value: 'all', label: 'All Professions' },
    { value: 'lawyer', label: 'Lawyers' },
    { value: 'developer', label: 'Developers' },
    { value: 'designer', label: 'Designers' },
    { value: 'smm', label: 'SMM Specialists' },
  ]

  const filteredWorkers = workers.filter(
    (worker) =>
      (filter === 'all' || worker.profession === filter) &&
      (statusFilter === 'all' || worker.status === statusFilter) &&
      (worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        worker.email.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const handleApprove = (id: number) => {
    console.log('Approve worker:', id)
  }

  const handleReject = (id: number) => {
    console.log('Reject worker:', id)
  }

  return (
    <div className="min-h-screen">
      <Sidebar role="admin" />
      <main className="ml-64 pt-16 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Scale className="w-8 h-8 text-accent" />
            <h1 className="text-4xl font-bold font-display">Workers Management</h1>
          </div>

          {/* Filters */}
          <Card className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="Search workers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Select
                options={professionOptions}
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
              />
              <Select
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'approved', label: 'Approved' },
                  { value: 'pending', label: 'Pending' },
                ]}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
              />
            </div>
          </Card>

          {/* Workers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkers.map((worker, index) => (
              <motion.div
                key={worker.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center text-white font-bold">
                        {worker.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold">{worker.name}</h3>
                        <p className="text-sm text-text-secondary">{worker.profession}</p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        worker.status === 'approved'
                          ? 'success'
                          : worker.status === 'pending'
                          ? 'secondary'
                          : 'danger'
                      }
                    >
                      {worker.status}
                    </Badge>
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-text-secondary">
                      <span className="font-medium">Specialization:</span> {worker.specialization}
                    </p>
                    <p className="text-sm text-text-secondary">
                      <span className="font-medium">Email:</span> {worker.email}
                    </p>
                    <p className="text-sm text-text-secondary">
                      <span className="font-medium">Completed Jobs:</span> {worker.completedJobs}
                    </p>
                    {worker.rating > 0 && (
                      <p className="text-sm text-text-secondary">
                        <span className="font-medium">Rating:</span> {worker.rating}/5.0
                      </p>
                    )}
                  </div>

                  <div className="mt-auto pt-4 border-t border-glass-border flex gap-2">
                    {worker.status === 'pending' && (
                      <>
                        <Button
                          variant="primary"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleApprove(worker.id)}
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleReject(worker.id)}
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </>
                    )}
                    {worker.status === 'approved' && (
                      <>
                        <Button variant="ghost" size="sm" className="flex-1">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="flex-1 text-danger hover:text-danger hover:bg-danger/10"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Block
                        </Button>
                      </>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredWorkers.length === 0 && (
            <Card className="text-center py-12">
              <p className="text-text-secondary text-lg">
                No workers found matching your criteria.
              </p>
            </Card>
          )}
        </motion.div>
      </main>
    </div>
  )
}

