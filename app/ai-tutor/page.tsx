'use client'

import { motion } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Bot, Send, User, Sparkles } from 'lucide-react'

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function AITutorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: 'Hello! I\'m your AI Legal Assistant. How can I help you with your legal question today?',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages([...messages, userMessage])
    const currentInput = inputValue
    setInputValue('')
    setIsLoading(true)

    try {
      const { aiTutorApi } = await import('@/lib/api/ai-tutor')
      const response = await aiTutorApi.chat({
        question: currentInput,
        profession: 'LAWYER',
      })

      const aiMessage: Message = {
        id: messages.length + 2,
        role: 'assistant',
        content: response.aiResponse,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
    } catch (error: any) {
      const errorMessage: Message = {
        id: messages.length + 2,
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again or contact support.',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Sidebar role="user" />
      <main className="lg:ml-56 xl:ml-64 pt-14 sm:pt-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] flex flex-col">
        <div className="flex-1 overflow-hidden flex flex-col p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 sm:mb-6"
          >
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <div className="p-2 glass rounded-full">
                <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display">AI Legal Assistant</h1>
            </div>
            <p className="text-sm sm:text-base text-text-secondary">
              Get instant legal guidance powered by AI. Ask any legal question.
            </p>
          </motion.div>

          {/* Chat Container */}
          <Card className="flex-1 flex flex-col overflow-hidden mb-4 sm:mb-6">
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-2 sm:gap-4 ${
                    message.role === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === 'user'
                        ? 'bg-gradient-accent'
                        : 'glass bg-accent/20'
                    }`}
                  >
                    {message.role === 'user' ? (
                      <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                    )}
                  </div>
                  <div
                    className={`flex-1 ${
                      message.role === 'user' ? 'text-right' : ''
                    }`}
                  >
                    <div
                      className={`inline-block p-3 sm:p-4 rounded-lg max-w-[85%] sm:max-w-[80%] ${
                        message.role === 'user'
                          ? 'bg-accent text-white'
                          : 'glass text-white'
                      }`}
                    >
                      <p className="text-xs sm:text-sm leading-relaxed">{message.content}</p>
                    </div>
                    <p className="text-xs text-text-secondary mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full glass bg-accent/20 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="glass p-4 rounded-lg inline-block">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-accent rounded-full animate-bounce" />
                        <div
                          className="w-2 h-2 bg-accent rounded-full animate-bounce"
                          style={{ animationDelay: '0.2s' }}
                        />
                        <div
                          className="w-2 h-2 bg-accent rounded-full animate-bounce"
                          style={{ animationDelay: '0.4s' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 sm:p-4 border-t border-glass-border">
              <div className="flex gap-2 sm:gap-4">
                <Input
                  placeholder="Ask your legal question..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  className="flex-1 text-sm sm:text-base"
                />
                <Button
                  variant="accent"
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isLoading}
                  size="sm"
                  className="px-3 sm:px-4"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              </div>
              <p className="text-xs text-text-secondary mt-2 text-center px-2">
                AI responses are for informational purposes only. Consult a verified lawyer for legal advice.
              </p>
            </div>
          </Card>

          {/* Quick Suggestions */}
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setInputValue('What are my rights in a contract dispute?')}
              className="text-xs sm:text-sm"
            >
              Contract Disputes
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setInputValue('How do I file for divorce?')}
              className="text-xs sm:text-sm"
            >
              Family Law
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setInputValue('What are employment law requirements?')}
              className="text-xs sm:text-sm"
            >
              Employment Law
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setInputValue('How to start a business legally?')}
              className="text-xs sm:text-sm"
            >
              Business Law
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}

