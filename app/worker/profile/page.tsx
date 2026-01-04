'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Badge from '@/components/ui/Badge'
import { User, Briefcase, MapPin, Star, Video, Edit } from 'lucide-react'

export default function WorkerProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Smith',
    profession: 'Lawyer',
    specialization: 'Contract Law',
    bio: 'Experienced contract law attorney with over 10 years of practice. Specialized in commercial contracts, employment agreements, and business negotiations.',
    location: 'Tashkent, Uzbekistan',
    experience: '10+ years',
    skills: ['Contract Review', 'Legal Consultation', 'Business Law', 'Employment Law'],
  })

  const videos = [
    { id: 1, title: 'Understanding Contract Terms', views: 1250 },
    { id: 2, title: 'Employment Law Basics', views: 890 },
    { id: 3, title: 'Business Contract Essentials', views: 2100 },
  ]

  return (
    <div className="min-h-screen">
      <main className="ml-64 pt-20 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto"
        >
          {/* Profile Header */}
          <Card className="mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-32 h-32 rounded-full bg-gradient-accent flex items-center justify-center text-white font-bold text-4xl">
                JS
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold font-display mb-2">
                      {profileData.firstName} {profileData.lastName}
                    </h1>
                    <p className="text-xl text-text-secondary">{profileData.profession}</p>
                  </div>
                  <Button
                    variant={isEditing ? 'primary' : 'outline'}
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    {isEditing ? 'Save Changes' : 'Edit Profile'}
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {profileData.location}
                  </div>
                  <div className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    {profileData.experience}
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
                    4.9 (127 reviews)
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bio */}
              <Card>
                <h2 className="text-2xl font-bold mb-4">About</h2>
                {isEditing ? (
                  <textarea
                    className="w-full px-4 py-3 glass rounded-lg text-white placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all min-h-[150px]"
                    value={profileData.bio}
                    onChange={(e) =>
                      setProfileData({ ...profileData, bio: e.target.value })
                    }
                  />
                ) : (
                  <p className="text-text-secondary leading-relaxed">{profileData.bio}</p>
                )}
              </Card>

              {/* Skills */}
              <Card>
                <h2 className="text-2xl font-bold mb-4">Skills & Expertise</h2>
                {isEditing ? (
                  <Input
                    placeholder="Enter skills separated by commas"
                    value={profileData.skills.join(', ')}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        skills: e.target.value.split(',').map((s) => s.trim()),
                      })
                    }
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {profileData.skills.map((skill) => (
                      <Badge key={skill} variant="primary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </Card>

              {/* Videos */}
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold">My Videos</h2>
                  <Badge variant="secondary">{videos.length} videos</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {videos.map((video) => (
                    <div
                      key={video.id}
                      className="p-4 glass rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center mb-2">
                        <Video className="w-5 h-5 text-accent mr-2" />
                        <h3 className="font-semibold">{video.title}</h3>
                      </div>
                      <p className="text-sm text-text-secondary">{video.views} views</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <h3 className="font-bold mb-4">Profile Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Total Views</span>
                    <span className="font-semibold">4,240</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Completed Jobs</span>
                    <span className="font-semibold">234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Response Rate</span>
                    <span className="font-semibold">95%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Average Rating</span>
                    <span className="font-semibold">4.9</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

