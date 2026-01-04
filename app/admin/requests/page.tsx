'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Input from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'
import { Search, Trash2, Eye, FileText, User, Clock } from 'lucide-react'

export default function AdminRequestsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRequest, setSelectedRequest] = useState<number | null>(null)
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'accepted' | 'completed' | 'rejected'>('all')

  const requests = [
    {
      id: 1,
      user: 'Alice Johnson',
      worker: 'John Smith',
      subject: 'Contract Review Needed',
      description: 'I need help reviewing a commercial contract before signing.',
      category: 'Contract Law',
      status: 'accepted',
      date: '2024-01-15',
    },
    {
      id: 2,
      user: 'Bob Williams',
      worker: 'Sarah Johnson',
      subject: 'Legal Consultation',
      description: 'Questions about employment law regarding termination procedures.',
      category: 'Employment Law',
      status: 'pending',
      date: '2024-01-14',
    },
    {
      id: 3,
      user: 'Carol Davis',
      worker: 'Michael Brown',
      subject: 'Document Review',
      description: 'Need assistance reviewing a lease agreement for my business.',
      category: 'Commercial Law',
      status: 'completed',
      date: '2024-01-10',
    },
    {
      id: 4,
      user: 'David Miller',
      worker: null,
      subject: 'Legal Advice',
      description: 'Questions about intellectual property rights for my startup.',
      category: 'IP Law',
      status: 'pending',
      date: '2024-01-12',
    },
  ]

  const filteredRequests = requests.filter(
    (req) =>
      (statusFilter === 'all' || req.status === statusFilter) &&
      (req.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        req.user.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success'
      case 'accepted':
        return 'primary'
      case 'rejected':
        return 'danger'
      default:
        return 'secondary'
    }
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
          <h1 className="text-4xl font-bold mb-8 font-display">Job Requests</h1>

          {/* Filters */}
          <Card className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                placeholder="Search requests..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="flex gap-2">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'pending', label: 'Pending' },
                  { id: 'accepted', label: 'Accepted' },
                  { id: 'completed', label: 'Completed' },
                  { id: 'rejected', label: 'Rejected' },
                ].map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setStatusFilter(filter.id as any)}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      statusFilter === filter.id
                        ? 'bg-accent text-white'
                        : 'glass text-text-secondary hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Requests List */}
          <div className="space-y-4">
            {filteredRequests.map((request, index) => (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <FileText className="w-5 h-5 text-accent" />
                        <h3 className="text-xl font-bold">{request.subject}</h3>
                        <Badge variant={getStatusVariant(request.status)}>
                          {request.status}
                        </Badge>
                        <Badge variant="secondary">{request.category}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-text-secondary mb-3">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          User: {request.user}
                        </div>
                        {request.worker && (
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            Worker: {request.worker}
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {request.date}
                        </div>
                      </div>
                      <p className="text-text-secondary mb-4">{request.description}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedRequest(request.id)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-danger hover:text-danger hover:bg-danger/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredRequests.length === 0 && (
            <Card className="text-center py-12">
              <p className="text-text-secondary text-lg">
                No requests found matching your criteria.
              </p>
            </Card>
          )}
        </motion.div>

        {/* Request Details Modal */}
        <Modal
          isOpen={selectedRequest !== null}
          onClose={() => setSelectedRequest(null)}
          title="Request Details"
          size="lg"
        >
          {selectedRequest && (
            <div className="space-y-4">
              {(() => {
                const request = requests.find((r) => r.id === selectedRequest)
                if (!request) return null
                return (
                  <>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{request.subject}</h3>
                      <div className="flex items-center gap-2 mb-4">
                        <Badge variant={getStatusVariant(request.status)}>
                          {request.status}
                        </Badge>
                        <Badge variant="secondary">{request.category}</Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-text-secondary mb-1">User</p>
                        <p className="font-semibold">{request.user}</p>
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary mb-1">Assigned Worker</p>
                        <p className="font-semibold">{request.worker || 'Not assigned'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary mb-1">Date</p>
                        <p className="font-semibold">{request.date}</p>
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary mb-1">Category</p>
                        <p className="font-semibold">{request.category}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary mb-2">Description</p>
                      <p className="text-text-secondary">{request.description}</p>
                    </div>
                    <div className="flex gap-4 pt-4 border-t border-glass-border">
                      <Button variant="primary" className="flex-1">
                        Assign Worker
                      </Button>
                      <Button variant="outline" className="flex-1">
                        View Full Details
                      </Button>
                    </div>
                  </>
                )
              })()}
            </div>
          )}
        </Modal>
      </main>
    </div>
  )
}

