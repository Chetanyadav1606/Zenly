"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, BookOpen, Trash2, Calendar } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/hooks/use-auth"

interface JournalEntry {
  id: string
  content: string
  date: string
  timestamp: number
}

function JournalContent() {
  const [currentEntry, setCurrentEntry] = useState("")
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      const savedEntries = localStorage.getItem(`journalEntries_${user.id}`)
      if (savedEntries) {
        setEntries(JSON.parse(savedEntries))
      }
    }
  }, [user])

  const saveEntry = () => {
    if (!currentEntry.trim() || !user) return

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      content: currentEntry,
      date: new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      timestamp: Date.now(),
    }

    const updatedEntries = [newEntry, ...entries]
    setEntries(updatedEntries)
    localStorage.setItem(`journalEntries_${user.id}`, JSON.stringify(updatedEntries))
    setCurrentEntry("")
  }

  const deleteEntry = (id: string) => {
    if (!user) return

    const updatedEntries = entries.filter((entry) => entry.id !== id)
    setEntries(updatedEntries)
    localStorage.setItem(`journalEntries_${user.id}`, JSON.stringify(updatedEntries))
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/90 via-teal-50/80 to-green-50/90 dark:from-slate-900/95 dark:via-emerald-900/30 dark:to-green-900/40" />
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

          <h1 className="text-3xl font-bold text-foreground mb-2">Personal Journal</h1>
          <p className="text-muted-foreground">Express your thoughts and feelings freely</p>
        </div>

        {/* New Entry Card */}
        <Card className="mb-8 backdrop-blur-sm bg-card/90 border-primary/20 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-indigo-600" />
              <span>Write New Entry</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={currentEntry}
              onChange={(e) => setCurrentEntry(e.target.value)}
              placeholder="What's on your mind today? Write about your thoughts, feelings, experiences, or anything you'd like to remember..."
              className="min-h-[200px] mb-4"
            />
            <Button onClick={saveEntry} disabled={!currentEntry.trim()}>
              Save Entry
            </Button>
          </CardContent>
        </Card>

        {/* Previous Entries */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-foreground">Previous Entries</h2>

          {entries.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No journal entries yet. Start writing your first entry above!</p>
              </CardContent>
            </Card>
          ) : (
            entries.map((entry) => (
              <Card
                key={entry.id}
                className="hover:shadow-xl transition-all backdrop-blur-sm bg-card/90 border-primary/10 hover:border-primary/30"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{entry.date}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteEntry(entry.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-foreground whitespace-pre-wrap leading-relaxed">{entry.content}</p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default function JournalPage() {
  return (
    <AuthGuard>
      <JournalContent />
    </AuthGuard>
  )
}
