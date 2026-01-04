'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import { Search, BookOpen, FileText } from 'lucide-react'

export default function LawsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All Laws' },
    { id: 'civil', label: 'Civil Law' },
    { id: 'criminal', label: 'Criminal Law' },
    { id: 'commercial', label: 'Commercial Law' },
    { id: 'labor', label: 'Labor Law' },
    { id: 'family', label: 'Family Law' },
  ]

  const laws = [
    {
      id: 1,
      title: 'Civil Code of the Republic of Uzbekistan',
      category: 'civil',
      description: 'Comprehensive legislation governing civil relations, property rights, and contracts.',
      articles: 1250,
      updated: '2023',
    },
    {
      id: 2,
      title: 'Criminal Code of the Republic of Uzbekistan',
      category: 'criminal',
      description: 'Legal framework for criminal offenses and penalties.',
      articles: 450,
      updated: '2023',
    },
    {
      id: 3,
      title: 'Commercial Code',
      category: 'commercial',
      description: 'Regulations governing commercial activities and business operations.',
      articles: 320,
      updated: '2022',
    },
    {
      id: 4,
      title: 'Labor Code',
      category: 'labor',
      description: 'Employment rights, obligations, and labor relations.',
      articles: 280,
      updated: '2023',
    },
    {
      id: 5,
      title: 'Family Code',
      category: 'family',
      description: 'Marriage, divorce, and family relations legislation.',
      articles: 180,
      updated: '2022',
    },
  ]

  const filteredLaws = laws.filter(
    (law) =>
      (selectedCategory === 'all' || law.category === selectedCategory) &&
      (law.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        law.description.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="min-h-screen">
      <Sidebar role="user" />
      <main className="ml-64 pt-16 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-8 h-8 text-accent" />
            <h1 className="text-4xl font-bold font-display">Uzbekistan Laws</h1>
          </div>

          {/* Search and Filters */}
          <Card className="mb-8">
            <div className="space-y-4">
              <Input
                placeholder="Search laws by keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      selectedCategory === category.id
                        ? 'bg-accent text-white'
                        : 'glass text-text-secondary hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {/* Laws List */}
          <div className="space-y-4">
            {filteredLaws.map((law, index) => (
              <motion.div
                key={law.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <FileText className="w-5 h-5 text-accent" />
                        <h3 className="text-xl font-bold">{law.title}</h3>
                        <Badge variant="secondary">{law.category}</Badge>
                      </div>
                      <p className="text-text-secondary mb-4">{law.description}</p>
                      <div className="flex items-center gap-4 text-sm text-text-secondary">
                        <span>{law.articles} articles</span>
                        <span>•</span>
                        <span>Updated: {law.updated}</span>
                      </div>
                    </div>
                    <button className="ml-4 px-4 py-2 glass rounded-lg hover:bg-white/5 transition-colors">
                      View Details
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredLaws.length === 0 && (
            <Card className="text-center py-12">
              <p className="text-text-secondary text-lg">
                No laws found matching your search criteria.
              </p>
            </Card>
          )}
        </motion.div>
      </main>
    </div>
  )
}

