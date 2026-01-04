'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { Clock, User, FileText, CheckCircle, XCircle, MessageSquare } from 'lucide-react'

export default function WorkerRequestsPage() {
  const [selectedRequest, setSelectedRequest] = useState<number | null>(null)
  const [filter, setFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all')

  const requests = [
    {
      id: 1,
      client: 'Alice Johnson',
      subject: 'Contract Review Needed',
      description: 'I need help reviewing a commercial contract before signing. Can you check for any potential issues?',
      date: '2 hours ago',
      status: 'pending',
      category: 'Contract Law',
    },
    {
      id: 2,
      client: 'Bob Williams',
      subject: 'Legal Consultation',
      description: 'I have questions about employment law regarding termination procedures.',
      date: '5 hours ago',
      status: 'pending',
      category: 'Employment Law',
    },
    {
      id: 3,
      client: 'Carol Davis',
      subject: 'Document Review',
      description: 'Need assistance reviewing a lease agreement for my business.',
      date: '1 day ago',
      status: 'accepted',
      category: 'Commercial Law',
    },
    {
      id: 4,
      client: 'David Miller',
      subject: 'Legal Advice',
      description: 'Questions about intellectual property rights for my startup.',
      date: '2 days ago',
      status: 'rejected',
      category: 'IP Law',
    },
  ]

  const filteredRequests = requests.filter(
    (req) => filter === 'all' || req.status === filter
  )

  const handleAccept = (id: number) => {
    console.log('Accept request:', id)
  }

  const handleReject = (id: number) => {
    console.log('Reject request:', id)
  }

  return (
    <div className="min-h-screen">
      <main className="ml-64 pt-20 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold mb-8 font-display">Incoming Requests</h1>

          {/* Filters */}
          <div className="flex gap-4 mb-8">
            {[
              { id: 'all', label: 'All' },
              { id: 'pending', label: 'Pending' },
              { id: 'accepted', label: 'Accepted' },
              { id: 'rejected', label: 'Rejected' },
            ].map((filterOption) => (
              <button
                key={filterOption.id}
                onClick={() => setFilter(filterOption.id as any)}
                className={`px-6 py-2 rounded-lg transition-all ${
                  filter === filterOption.id
                    ? 'bg-accent text-white'
                    : 'glass text-text-secondary hover:text-white hover:bg-white/5'
                }`}
              >
                {filterOption.label}
              </button>
            ))}
          </div>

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
                        <Badge
                          variant={
                            request.status === 'accepted'
                              ? 'success'
                              : request.status === 'rejected'
                              ? 'danger'
                              : 'secondary'
                          }
                        >
                          {request.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-text-secondary mb-3">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {request.client}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {request.date}
                        </div>
                        <Badge variant="secondary">{request.category}</Badge>
                      </div>
                      <p className="text-text-secondary mb-4">{request.description}</p>
                      {request.status === 'pending' && (
                        <div className="flex gap-3">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleAccept(request.id)}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Accept
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleReject(request.id)}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedRequest(request.id)}
                          >
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Reply
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredRequests.length === 0 && (
            <Card className="text-center py-12">
              <p className="text-text-secondary text-lg">
                No requests found matching your filter.
              </p>
            </Card>
          )}
        </motion.div>

        {/* Reply Modal */}
        <Modal
          isOpen={selectedRequest !== null}
          onClose={() => setSelectedRequest(null)}
          title="Reply to Request"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Your Response
              </label>
              <textarea
                className="w-full px-4 py-3 glass rounded-lg text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all min-h-[150px]"
                placeholder="Type your response here..."
              />
            </div>
            <div className="flex gap-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setSelectedRequest(null)}
              >
                Cancel
              </Button>
              <Button variant="primary" className="flex-1">
                Send Reply
              </Button>
            </div>
          </div>
        </Modal>
      </main>
    </div>
  )
}

