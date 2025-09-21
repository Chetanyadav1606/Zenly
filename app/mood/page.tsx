"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Sparkles } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/hooks/use-auth"

const moods = [
  { emoji: "😔", label: "Sad", value: 1 },
  { emoji: "😐", label: "Neutral", value: 2 },
  { emoji: "🙂", label: "Good", value: 3 },
  { emoji: "😍", label: "Amazing", value: 4 },
]

const quotes = [
  "Every day is a new beginning. Take a deep breath and start again.",
  "You are stronger than you think and more capable than you imagine.",
  "Progress, not perfection. Every small step counts.",
  "Your mental health is just as important as your physical health.",
  "It's okay to not be okay. What matters is that you're trying.",
  "You've survived 100% of your worst days. You're doing great.",
  "Healing isn't linear. Be patient with yourself.",
  "You are worthy of love, especially from yourself.",
]

function MoodContent() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [quote, setQuote] = useState("")
  const [showQuote, setShowQuote] = useState(false)
  const { user } = useAuth()

  const handleMoodSelect = (moodValue: number) => {
    if (!user) return

    setSelectedMood(moodValue)

    const moodEntry = {
      mood: moodValue,
      date: new Date().toISOString(),
      timestamp: Date.now(),
    }

    const existingMoods = JSON.parse(localStorage.getItem(`moods_${user.id}`) || "[]")
    existingMoods.push(moodEntry)
    localStorage.setItem(`moods_${user.id}`, JSON.stringify(existingMoods))

    // Show random quote
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
    setQuote(randomQuote)
    setShowQuote(true)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50/90 via-pink-50/80 to-orange-50/90 dark:from-slate-900/95 dark:via-rose-900/30 dark:to-orange-900/40" />
      <div className="absolute inset-0 bg-[url('/abstract-nature-pattern-with-leaves-and-organic-sh.jpg')] opacity-8 bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-2">How are you feeling today?</h1>
          <p className="text-muted-foreground">Select your current mood to get started</p>
        </div>

        <Card className="mb-8 backdrop-blur-sm bg-card/90 border-primary/20 shadow-xl">
          <CardHeader>
            <CardTitle className="text-center">Mood Check-in</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {moods.map((mood) => (
                <Button
                  key={mood.value}
                  variant={selectedMood === mood.value ? "default" : "outline"}
                  className="h-24 flex flex-col items-center justify-center space-y-2 text-lg hover:scale-105 transition-transform"
                  onClick={() => handleMoodSelect(mood.value)}
                >
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="text-sm">{mood.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {showQuote && (
          <Card className="animate-in fade-in-50 duration-500 backdrop-blur-sm bg-card/90 border-primary/20 shadow-xl">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-gradient-to-br from-primary/20 to-emerald-500/20 rounded-full backdrop-blur-sm border border-primary/20">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
              </div>
              <blockquote className="text-lg font-medium text-foreground mb-4 text-balance">"{quote}"</blockquote>
              <p className="text-sm text-muted-foreground">Thank you for checking in with yourself today. 💙</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default function MoodPage() {
  return (
    <AuthGuard>
      <MoodContent />
    </AuthGuard>
  )
}
