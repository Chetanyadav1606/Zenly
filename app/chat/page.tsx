"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Send, Bot, User, Lightbulb } from "lucide-react"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/hooks/use-auth"

interface Message {
  id: string
  text: string
  sender: "user" | "ai"
  timestamp: number
}

const questionSuggestions = [
  "How can I manage stress better?",
  "I'm feeling anxious, what should I do?",
  "How do I improve my sleep quality?",
  "I'm feeling overwhelmed at work",
  "How can I build better habits?",
  "I'm struggling with motivation",
  "How do I practice mindfulness?",
  "I feel lonely, how can I connect with others?",
  "How can I boost my self-confidence?",
  "I'm having trouble focusing",
]

const getAIResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase()

  // Stress-related responses
  if (message.includes("stress") || message.includes("stressed")) {
    const stressResponses = [
      "Stress is a natural response, but there are ways to manage it. Try deep breathing exercises - inhale for 4 counts, hold for 4, exhale for 6. This activates your parasympathetic nervous system.",
      "When feeling stressed, try the 5-4-3-2-1 grounding technique: name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste.",
      "Stress often comes from feeling overwhelmed. Try breaking your tasks into smaller, manageable steps. What's one small thing you could tackle right now?",
    ]
    return stressResponses[Math.floor(Math.random() * stressResponses.length)]
  }

  // Anxiety-related responses
  if (message.includes("anxious") || message.includes("anxiety") || message.includes("worried")) {
    const anxietyResponses = [
      "Anxiety can feel overwhelming, but remember - you've gotten through difficult times before. Try focusing on what you can control right now, rather than what might happen.",
      "When anxiety strikes, try the 4-7-8 breathing technique: breathe in for 4, hold for 7, exhale for 8. This helps calm your nervous system.",
      "Anxiety often involves our mind jumping to worst-case scenarios. Ask yourself: 'What evidence do I have that this will actually happen?' and 'What would I tell a friend in this situation?'",
    ]
    return anxietyResponses[Math.floor(Math.random() * anxietyResponses.length)]
  }

  // Sleep-related responses
  if (message.includes("sleep") || message.includes("tired") || message.includes("insomnia")) {
    const sleepResponses = [
      "Good sleep is crucial for mental health. Try creating a bedtime routine: dim lights 1 hour before bed, avoid screens, and try reading or gentle stretching.",
      "Sleep troubles often stem from an overactive mind. Try writing down your thoughts or tomorrow's tasks before bed to 'park' them outside your head.",
      "Consider the 10-3-2-1-0 rule: No caffeine 10 hours before bed, no food 3 hours before, no work 2 hours before, no screens 1 hour before, and 0 snoozes in the morning.",
    ]
    return sleepResponses[Math.floor(Math.random() * sleepResponses.length)]
  }

  // Motivation-related responses
  if (message.includes("motivation") || message.includes("motivated") || message.includes("lazy")) {
    const motivationResponses = [
      "Motivation often follows action, not the other way around. Start with just 5 minutes of the task - often you'll find momentum builds naturally.",
      "Low motivation might be your mind's way of saying you need rest or a different approach. What's one tiny step you could take today without pressure?",
      "Remember your 'why' - what's the deeper reason behind your goals? Sometimes reconnecting with our purpose can reignite motivation.",
    ]
    return motivationResponses[Math.floor(Math.random() * motivationResponses.length)]
  }

  // Overwhelm-related responses
  if (message.includes("overwhelmed") || message.includes("too much") || message.includes("busy")) {
    const overwhelmResponses = [
      "Feeling overwhelmed is a sign you're taking on a lot. Try the 'brain dump' technique: write everything down, then categorize by urgent/important. Focus on one thing at a time.",
      "When everything feels urgent, nothing truly is. What's the one thing that, if completed today, would make the biggest positive impact?",
      "Overwhelm often comes from trying to do everything perfectly. What if 'good enough' was actually good enough for some tasks?",
    ]
    return overwhelmResponses[Math.floor(Math.random() * overwhelmResponses.length)]
  }

  // Loneliness-related responses
  if (message.includes("lonely") || message.includes("alone") || message.includes("isolated")) {
    const lonelinessResponses = [
      "Loneliness is a common human experience, and reaching out here shows strength. Consider joining a local group, volunteering, or even just smiling at a stranger - small connections matter.",
      "Quality connections matter more than quantity. Is there one person you could reach out to today, even just to say hello?",
      "Sometimes we feel lonely even around others. This might be a sign to work on self-compassion - treat yourself with the same kindness you'd show a good friend.",
    ]
    return lonelinessResponses[Math.floor(Math.random() * lonelinessResponses.length)]
  }

  // Confidence-related responses
  if (message.includes("confidence") || message.includes("self-doubt") || message.includes("insecure")) {
    const confidenceResponses = [
      "Confidence grows through action. Start with small challenges you can succeed at, then gradually increase the difficulty. Each success builds your confidence bank.",
      "Self-doubt is often louder than self-belief. Try keeping a 'wins journal' - write down 3 things you did well each day, no matter how small.",
      "Remember: everyone feels insecure sometimes, even the most confident-seeming people. What would you do if you knew you couldn't fail?",
    ]
    return confidenceResponses[Math.floor(Math.random() * confidenceResponses.length)]
  }

  // Focus-related responses
  if (message.includes("focus") || message.includes("distracted") || message.includes("concentrate")) {
    const focusResponses = [
      "Difficulty focusing is common in our distraction-filled world. Try the Pomodoro Technique: 25 minutes of focused work, then a 5-minute break.",
      "Your brain might be trying to tell you something. Are you well-rested, hydrated, and taking breaks? Sometimes poor focus is about basic needs.",
      "Consider doing a 'focus audit' - what environments, times of day, and conditions help you concentrate best? Then design your work around these insights.",
    ]
    return focusResponses[Math.floor(Math.random() * focusResponses.length)]
  }

  // Mindfulness-related responses
  if (message.includes("mindful") || message.includes("present") || message.includes("meditation")) {
    const mindfulnessResponses = [
      "Mindfulness is about noticing the present moment without judgment. Start simple: when you drink your next glass of water, really taste it and feel the temperature.",
      "You don't need to meditate for hours. Even 3 minutes of focused breathing can help. Try counting your breaths from 1 to 10, then start over.",
      "Mindfulness can be practiced anywhere. Try the 'STOP' technique: Stop what you're doing, Take a breath, Observe your thoughts and feelings, Proceed with awareness.",
    ]
    return mindfulnessResponses[Math.floor(Math.random() * mindfulnessResponses.length)]
  }

  // Default supportive responses
  const defaultResponses = [
    "Thank you for sharing that with me. Your feelings are completely valid, and it takes courage to express them.",
    "I hear you, and what you're experiencing sounds really challenging. You're not alone in feeling this way.",
    "It sounds like you're going through a lot right now. Remember, it's okay to take things one day at a time.",
    "Your awareness of how you're feeling is actually a strength. Many people struggle to identify their emotions so clearly.",
    "Every person's journey is unique, and there's no 'right' timeline for healing or growth. Be patient with yourself.",
    "What you're feeling is part of being human. Is there one small thing that might bring you a moment of peace today?",
  ]

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
}

function ChatContent() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      const savedMessages = localStorage.getItem(`chatMessages_${user.id}`)
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages)
        setMessages(parsed)
        setShowSuggestions(parsed.length <= 1) // Hide suggestions if there are already conversations
      } else {
        // Welcome message with user's name
        const welcomeMessage: Message = {
          id: "1",
          text: `Hello ${user.name}! I'm your wellness assistant, here to provide support and guidance on your mental health journey. I can help with stress, anxiety, sleep, motivation, and more. How are you feeling today?`,
          sender: "ai",
          timestamp: Date.now(),
        }
        setMessages([welcomeMessage])
      }
    }
  }, [user])

  useEffect(() => {
    if (messages.length > 0 && user) {
      localStorage.setItem(`chatMessages_${user.id}`, JSON.stringify(messages))
    }
  }, [messages, user])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  const sendMessage = async (messageText?: string) => {
    const textToSend = messageText || inputValue
    if (!textToSend.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: textToSend,
      sender: "user",
      timestamp: Date.now(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)
    setShowSuggestions(false) // Hide suggestions after first message

    // Simulate AI typing delay
    setTimeout(() => {
      const aiResponse = getAIResponse(textToSend)
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: "ai",
        timestamp: Date.now(),
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendMessage()
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/90 via-teal-50/80 to-cyan-50/90 dark:from-slate-900/95 dark:via-emerald-900/30 dark:to-teal-900/40" />
      <div className="absolute inset-0 bg-[url('/abstract-nature-pattern-with-leaves-and-organic-sh.jpg')] opacity-10 bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-2">AI Wellness Coach</h1>
          <p className="text-foreground/80 font-medium">Your personal guide for mental health and wellbeing</p>
        </div>

        <Card className="h-[600px] flex flex-col backdrop-blur-sm bg-card/90 border-primary/20 shadow-2xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bot className="h-5 w-5 text-primary" />
              <span>Wellness Assistant</span>
            </CardTitle>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`flex items-start space-x-2 max-w-[80%] ${message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                  >
                    <div className={`p-2 rounded-full ${message.sender === "user" ? "bg-primary" : "bg-muted"}`}>
                      {message.sender === "user" ? (
                        <User className="h-4 w-4 text-primary-foreground" />
                      ) : (
                        <Bot className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                    <div
                      className={`p-3 rounded-lg ${
                        message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                  </div>
                </div>
              ))}

              {showSuggestions && (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Lightbulb className="h-4 w-4" />
                    <span className="text-sm font-medium">Try asking about:</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {questionSuggestions.slice(0, 6).map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="justify-start text-left h-auto py-2 px-3 text-xs hover:bg-primary/10 bg-transparent"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2 max-w-[80%]">
                    <div className="p-2 rounded-full bg-muted">
                      <Bot className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground/60 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="border-t p-4">
              <div className="flex space-x-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Share what's on your mind..."
                  className="flex-1"
                />
                <Button onClick={() => sendMessage()} disabled={!inputValue.trim() || isTyping}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function ChatPage() {
  return (
    <AuthGuard>
      <ChatContent />
    </AuthGuard>
  )
}
