'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Select from '@/components/ui/Select'
import Input from '@/components/ui/Input'
import { Search, Star, MapPin, Briefcase, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { workersApi, Worker } from '@/lib/api/workers'
import { useApi } from '@/hooks/useApi'

export default function WorkersPage() {
  const [filter, setFilter] = useState<'LAWYER' | 'DEVELOPER' | 'DESIGNER' | 'SMM' | ''>('LAWYER')
  const [searchQuery, setSearchQuery] = useState('')
  const { data: workersData, loading, execute: fetchWorkers } = useApi<{ data: Worker[]; total: number }>()

  const professionOptions = [
    { value: 'LAWYER', label: 'Lawyers' },
    { value: 'DEVELOPER', label: 'Developers' },
    { value: 'DESIGNER', label: 'Designers' },
    { value: 'SMM', label: 'SMM Specialists' },
  ]

  useEffect(() => {
    fetchWorkers(() => workersApi.getAllWorkers(filter || undefined, true, 1, 50))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter])

  const filteredWorkers = workersData?.data?.filter(
    (worker) =>
      (!searchQuery ||
        `${worker.user.firstName} ${worker.user.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        worker.specialization?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        worker.bio?.toLowerCase().includes(searchQuery.toLowerCase()))
  ) || []

  return (
    <div className="min-h-screen">
      <Sidebar role="user" />
      <main className="lg:ml-56 xl:ml-64 pt-14 sm:pt-16 p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 font-display">Find Professionals</h1>

          {/* Filters */}
          <Card className="mb-6 sm:mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
              <Select
                label="Profession"
                options={professionOptions}
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
              />
              <Input
                label="Search"
                placeholder="Search by name or specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="flex items-end">
                <Button variant="secondary" className="w-full">
                  Apply Filters
                </Button>
              </div>
            </div>
          </Card>

          {/* Workers Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredWorkers.map((worker, index) => {
                  const initials = `${worker.user.firstName[0]}${worker.user.lastName[0]}`.toUpperCase()
                  return (
                    <motion.div
                      key={worker.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="h-full flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 rounded-full bg-gradient-accent flex items-center justify-center text-white font-bold text-xl">
                              {initials}
                            </div>
                            <div>
                              <h3 className="font-bold text-lg flex items-center gap-2">
                                {worker.user.firstName} {worker.user.lastName}
                                {worker.isApproved && (
                                  <Badge variant="success" className="text-xs">
                                    Verified
                                  </Badge>
                                )}
                              </h3>
                              <p className="text-sm text-text-secondary capitalize">{worker.profession.toLowerCase()}</p>
                            </div>
                          </div>
                        </div>

                        <div className="mb-4">
                          <div className="flex items-center mb-2">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
                            <span className="font-semibold">{worker.rating.toFixed(1)}</span>
                            <span className="text-text-secondary text-sm ml-2">
                              ({worker.totalReviews || 0} reviews)
                            </span>
                          </div>
                          {worker.specialization && (
                            <div className="flex items-center text-sm text-text-secondary mb-2">
                              <Briefcase className="w-4 h-4 mr-2" />
                              {worker.specialization}
                            </div>
                          )}
                          {worker.location && (
                            <div className="flex items-center text-sm text-text-secondary">
                              <MapPin className="w-4 h-4 mr-2" />
                              {worker.location}
                            </div>
                          )}
                          {worker.experience && (
                            <p className="text-sm text-text-secondary mt-2">
                              Experience: {worker.experience}
                            </p>
                          )}
                          {worker.bio && (
                            <p className="text-sm text-text-secondary mt-2 line-clamp-2">
                              {worker.bio}
                            </p>
                          )}
                        </div>

                        <div className="mt-auto pt-4 border-t border-glass-border">
                          <Link href={`/workers/${worker.id}`}>
                            <Button variant="primary" className="w-full">
                              View Profile
                            </Button>
                          </Link>
                        </div>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>

              {filteredWorkers.length === 0 && (
                <Card className="text-center py-12">
                  <p className="text-text-secondary text-lg">
                    No professionals found matching your criteria.
                  </p>
                </Card>
              )}
            </>
          )}
        </motion.div>
      </main>
    </div>
  )
}

