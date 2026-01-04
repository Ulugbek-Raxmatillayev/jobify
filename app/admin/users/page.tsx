'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import { Search, Eye, Trash2, UserPlus, User } from 'lucide-react'

export default function AdminUsersPage() {
  const [selectedUser, setSelectedUser] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const users = [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@example.com',
      role: 'user',
      requests: 12,
      assignedLawyers: ['John Smith', 'Sarah Johnson'],
      status: 'active',
      joinDate: '2024-01-15',
    },
    {
      id: 2,
      name: 'Bob Williams',
      email: 'bob@example.com',
      role: 'user',
      requests: 8,
      assignedLawyers: ['Michael Brown'],
      status: 'active',
      joinDate: '2024-01-10',
    },
    {
      id: 3,
      name: 'Carol Davis',
      email: 'carol@example.com',
      role: 'user',
      requests: 5,
      assignedLawyers: [],
      status: 'active',
      joinDate: '2024-01-05',
    },
  ]

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen">
      <Sidebar role="admin" />
      <main className="ml-64 pt-16 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold font-display">Users Management</h1>
            <Button variant="primary">
              <UserPlus className="w-5 h-5 mr-2" />
              Add User
            </Button>
          </div>

          {/* Search */}
          <Card className="mb-8">
            <Input
              placeholder="Search users by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </Card>

          {/* Users Table */}
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-glass-border">
                    <th className="text-left p-4 text-text-secondary font-semibold">User</th>
                    <th className="text-left p-4 text-text-secondary font-semibold">Email</th>
                    <th className="text-left p-4 text-text-secondary font-semibold">Requests</th>
                    <th className="text-left p-4 text-text-secondary font-semibold">Assigned Lawyers</th>
                    <th className="text-left p-4 text-text-secondary font-semibold">Status</th>
                    <th className="text-left p-4 text-text-secondary font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="border-b border-glass-border hover:bg-white/5 transition-colors"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center text-white font-bold">
                            {user.name.charAt(0)}
                          </div>
                          <span className="font-medium">{user.name}</span>
                        </div>
                      </td>
                      <td className="p-4 text-text-secondary">{user.email}</td>
                      <td className="p-4">
                        <Badge variant="secondary">{user.requests}</Badge>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {user.assignedLawyers.length > 0 ? (
                            user.assignedLawyers.map((lawyer, idx) => (
                              <Badge key={idx} variant="primary" className="text-xs">
                                {lawyer}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-text-secondary text-sm">None</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <Badge variant={user.status === 'active' ? 'success' : 'secondary'}>
                          {user.status}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedUser(user.id)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-danger hover:text-danger hover:bg-danger/10">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {filteredUsers.length === 0 && (
            <Card className="text-center py-12 mt-8">
              <p className="text-text-secondary text-lg">
                No users found matching your search.
              </p>
            </Card>
          )}
        </motion.div>

        {/* User Details Modal */}
        <Modal
          isOpen={selectedUser !== null}
          onClose={() => setSelectedUser(null)}
          title="User Details"
          size="lg"
        >
          {selectedUser && (
            <div className="space-y-4">
              {(() => {
                const user = users.find((u) => u.id === selectedUser)
                if (!user) return null
                return (
                  <>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-accent flex items-center justify-center text-white font-bold text-xl">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{user.name}</h3>
                        <p className="text-text-secondary">{user.email}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-text-secondary mb-1">Total Requests</p>
                        <p className="font-semibold">{user.requests}</p>
                      </div>
                      <div>
                        <p className="text-sm text-text-secondary mb-1">Join Date</p>
                        <p className="font-semibold">{user.joinDate}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary mb-2">Assigned Lawyers</p>
                      <div className="flex flex-wrap gap-2">
                        {user.assignedLawyers.map((lawyer, idx) => (
                          <Badge key={idx} variant="primary">
                            {lawyer}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-4 pt-4 border-t border-glass-border">
                      <Button variant="primary" className="flex-1">
                        Assign Lawyer
                      </Button>
                      <Button variant="outline" className="flex-1">
                        View Problems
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

