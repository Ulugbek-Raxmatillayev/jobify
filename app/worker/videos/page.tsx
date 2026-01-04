'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Badge from '@/components/ui/Badge'
import { Video, Upload, Eye, Trash2, Edit } from 'lucide-react'

export default function WorkerVideosPage() {
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadData, setUploadData] = useState({
    title: '',
    description: '',
    category: '',
    tags: '',
  })

  const videos = [
    {
      id: 1,
      title: 'Understanding Contract Terms',
      description: 'A comprehensive guide to reading and understanding contract terms.',
      category: 'Contract Law',
      views: 1250,
      uploadDate: '2024-01-10',
      thumbnail: 'CT',
    },
    {
      id: 2,
      title: 'Employment Law Basics',
      description: 'Essential information about employment rights and obligations.',
      category: 'Employment Law',
      views: 890,
      uploadDate: '2024-01-05',
      thumbnail: 'EL',
    },
    {
      id: 3,
      title: 'Business Contract Essentials',
      description: 'Key elements every business contract should include.',
      category: 'Commercial Law',
      views: 2100,
      uploadDate: '2023-12-28',
      thumbnail: 'BC',
    },
  ]

  const categoryOptions = [
    { value: 'contract', label: 'Contract Law' },
    { value: 'employment', label: 'Employment Law' },
    { value: 'commercial', label: 'Commercial Law' },
    { value: 'family', label: 'Family Law' },
    { value: 'criminal', label: 'Criminal Law' },
  ]

  const handleUpload = () => {
    console.log('Upload video:', uploadData)
    setShowUploadModal(false)
    setUploadData({ title: '', description: '', category: '', tags: '' })
  }

  return (
    <div className="min-h-screen">
      <main className="ml-64 pt-20 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold font-display">My Videos</h1>
            <Button
              variant="primary"
              onClick={() => setShowUploadModal(true)}
            >
              <Upload className="w-5 h-5 mr-2" />
              Upload Video
            </Button>
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col">
                  <div className="aspect-video bg-gradient-accent rounded-lg mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    {video.thumbnail}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="primary">{video.category}</Badge>
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Eye className="w-4 h-4" />
                        {video.views}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{video.title}</h3>
                    <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                      {video.description}
                    </p>
                    <p className="text-xs text-text-secondary mb-4">
                      Uploaded: {video.uploadDate}
                    </p>
                  </div>
                  <div className="flex gap-2 pt-4 border-t border-glass-border">
                    <Button variant="ghost" size="sm" className="flex-1">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 text-danger hover:text-danger hover:bg-danger/10">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {videos.length === 0 && (
            <Card className="text-center py-12">
              <Video className="w-16 h-16 text-text-secondary mx-auto mb-4" />
              <p className="text-text-secondary text-lg mb-4">
                You haven't uploaded any videos yet.
              </p>
              <Button variant="primary" onClick={() => setShowUploadModal(true)}>
                Upload Your First Video
              </Button>
            </Card>
          )}
        </motion.div>

        {/* Upload Modal */}
        <Modal
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          title="Upload Solution Video"
          size="lg"
        >
          <div className="space-y-4">
            <div className="border-2 border-dashed border-glass-border rounded-lg p-12 text-center">
              <Upload className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <p className="text-text-secondary mb-2">
                Click to upload or drag and drop
              </p>
              <p className="text-sm text-text-secondary">
                MP4, MOV, AVI (max 500MB)
              </p>
            </div>

            <Input
              label="Video Title"
              placeholder="Enter video title"
              value={uploadData.title}
              onChange={(e) =>
                setUploadData({ ...uploadData, title: e.target.value })
              }
            />

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Description
              </label>
              <textarea
                className="w-full px-4 py-3 glass rounded-lg text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all min-h-[100px]"
                placeholder="Describe your video content..."
                value={uploadData.description}
                onChange={(e) =>
                  setUploadData({ ...uploadData, description: e.target.value })
                }
              />
            </div>

            <Select
              label="Category"
              options={categoryOptions}
              value={uploadData.category}
              onChange={(e) =>
                setUploadData({ ...uploadData, category: e.target.value })
              }
            />

            <Input
              label="Tags (comma-separated)"
              placeholder="contract, legal, business"
              value={uploadData.tags}
              onChange={(e) =>
                setUploadData({ ...uploadData, tags: e.target.value })
              }
            />

            <div className="flex gap-4">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowUploadModal(false)}
              >
                Cancel
              </Button>
              <Button variant="primary" className="flex-1" onClick={handleUpload}>
                Upload Video
              </Button>
            </div>
          </div>
        </Modal>
      </main>
    </div>
  )
}

