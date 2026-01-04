'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Accordion, { AccordionItem } from '@/components/ui/Accordion'
import { Scale, Search, Users, Shield, MessageSquare, CheckCircle, ArrowRight, Star, Bot } from 'lucide-react'
import Badge from '@/components/ui/Badge'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-14 sm:pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] sm:min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary to-secondary" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.1),transparent_50%)]" />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="inline-block mb-4 sm:mb-6"
              >
                <div className="px-4 py-2 glass rounded-full inline-flex items-center gap-2 mb-4 sm:mb-6">
                  <Scale className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                  <span className="text-xs sm:text-sm font-medium text-text-secondary">
                    Trusted by 2,450+ Users
                  </span>
                </div>
              </motion.div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 font-display leading-tight tracking-tight">
                Smart Legal Help.
                <br />
                <span className="text-gradient bg-clip-text">Trusted Professionals.</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-text-secondary mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
                Connect with verified lawyers and specialists. Get AI-powered legal assistance. 
                Solve your legal problems with confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                <Link href="/workers" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8">
                    Find a Lawyer
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 inline" />
                  </Button>
                </Link>
                <Link href="/ai-tutor" className="w-full sm:w-auto">
                  <Button variant="accent" size="lg" className="w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8">
                    Ask AI Assistant
                    <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 ml-2 inline" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-12 sm:py-16 lg:py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10 sm:mb-12 lg:mb-16"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 font-display">
                How LEXIFY Works
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-text-secondary max-w-2xl mx-auto px-4">
                Three simple steps to get the legal help you need
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  step: '01',
                  title: 'Describe Your Problem',
                  description: 'Tell us about your legal issue or question. Our AI assistant can help you articulate it clearly.',
                  icon: MessageSquare,
                },
                {
                  step: '02',
                  title: 'Choose a Lawyer or Specialist',
                  description: 'Browse verified professionals, read reviews, and select the right expert for your needs.',
                  icon: Users,
                },
                {
                  step: '03',
                  title: 'Get Your Solution',
                  description: 'Send your request, communicate securely, and receive professional legal guidance.',
                  icon: CheckCircle,
                },
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Card className="text-center h-full group relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors" />
                      <div className="relative z-10">
                        <div className="text-5xl sm:text-6xl font-bold text-accent/10 mb-3 sm:mb-4 font-display">{item.step}</div>
                        <div className="flex justify-center mb-4 sm:mb-6">
                          <motion.div 
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="p-3 sm:p-4 glass rounded-full bg-accent/10"
                          >
                            <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                          </motion.div>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 font-display">{item.title}</h3>
                        <p className="text-sm sm:text-base text-text-secondary leading-relaxed px-2">{item.description}</p>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Professions Section */}
        <section className="py-12 sm:py-16 lg:py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10 sm:mb-12 lg:mb-16"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 font-display">
                Our Professionals
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-text-secondary max-w-2xl mx-auto px-4">
                Verified experts ready to help you
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                {
                  title: 'Lawyers',
                  description: 'Verified legal experts for all your legal needs',
                  icon: Scale,
                  featured: true,
                },
                {
                  title: 'Developers',
                  description: 'Tech specialists for legal tech solutions',
                  icon: Search,
                  featured: false,
                },
                {
                  title: 'Designers',
                  description: 'Creative professionals for legal branding',
                  icon: Search,
                  featured: false,
                },
                {
                  title: 'SMM Specialists',
                  description: 'Marketing experts for legal practice growth',
                  icon: Search,
                  featured: false,
                },
              ].map((profession, index) => {
                const Icon = profession.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Card
                      className={`h-full relative overflow-hidden group ${
                        profession.featured
                          ? 'border-2 border-accent bg-accent/10 shadow-lg shadow-accent/20'
                          : ''
                      }`}
                    >
                      {profession.featured && (
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-accent" />
                      )}
                      <div className="flex items-center justify-center mb-4 sm:mb-6">
                        <motion.div 
                          whileHover={{ scale: 1.1, rotate: -5 }}
                          className="p-3 sm:p-4 glass rounded-full bg-accent/10"
                        >
                          <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-accent" />
                        </motion.div>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-center flex flex-col sm:flex-row items-center justify-center gap-2 font-display">
                        <span>{profession.title}</span>
                        {profession.featured && (
                          <Badge variant="primary" className="text-xs">
                            Primary
                          </Badge>
                        )}
                      </h3>
                      <p className="text-sm sm:text-base text-text-secondary text-center leading-relaxed px-2">
                        {profession.description}
                      </p>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* AI Legal Assistant Preview */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
                AI Legal Assistant
              </h2>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                Get instant legal guidance powered by AI
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="max-w-4xl mx-auto">
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 glass rounded-full">
                      <MessageSquare className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <div className="glass rounded-lg p-4 mb-2">
                        <p className="text-sm">
                          I need help with a contract dispute. What should I do?
                        </p>
                      </div>
                      <p className="text-xs text-text-secondary">User</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="p-2 glass rounded-full bg-accent/20">
                      <Bot className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <div className="glass rounded-lg p-4 mb-2">
                        <p className="text-sm">
                          For a contract dispute, I recommend: 1) Review the contract terms carefully,
                          2) Document all communications, 3) Consult with a verified lawyer on our platform
                          for personalized advice. Would you like me to connect you with a contract law specialist?
                        </p>
                      </div>
                      <p className="text-xs text-text-secondary">AI Legal Assistant</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-glass-border">
                  <Link href="/ai-tutor">
                    <Button variant="accent" className="w-full">
                      Try AI Assistant
                      <ArrowRight className="w-4 h-4 ml-2 inline" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Why Trust Lexify */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
                Why Trust LEXIFY
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Verified Lawyers',
                  description: 'All professionals are thoroughly verified and certified',
                  icon: Shield,
                },
                {
                  title: 'Legal Accuracy',
                  description: 'AI-powered assistance backed by legal expertise',
                  icon: CheckCircle,
                },
                {
                  title: 'Secure Communication',
                  description: 'End-to-end encrypted messaging for your privacy',
                  icon: Shield,
                },
              ].map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="text-center">
                      <div className="flex justify-center mb-4">
                        <div className="p-4 glass rounded-full">
                          <Icon className="w-8 h-8 text-success" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                      <p className="text-text-secondary">{feature.description}</p>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 sm:py-16 lg:py-20 relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10 sm:mb-12 lg:mb-16"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 font-display">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <Accordion>
              <AccordionItem title="How do I find a lawyer on LEXIFY?">
                Browse our verified lawyers directory, filter by specialization, read reviews,
                and send a request directly to the lawyer you choose.
              </AccordionItem>
              <AccordionItem title="Is the AI Legal Assistant free?">
                Yes, you can try our AI Legal Assistant for free with limited queries. 
                Full access requires registration.
              </AccordionItem>
              <AccordionItem title="Are all lawyers verified?">
                Yes, all lawyers on our platform undergo a thorough verification process 
                to ensure they are licensed and qualified.
              </AccordionItem>
              <AccordionItem title="How secure is my information?">
                We use end-to-end encryption and follow strict privacy policies to protect 
                your personal and legal information.
              </AccordionItem>
              <AccordionItem title="Can I book other professionals besides lawyers?">
                Yes, you can also book developers, designers, and SMM specialists for 
                legal tech and marketing needs.
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}


