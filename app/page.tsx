"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Moon, Sun, BookOpen, Sparkles, LogOut, User, Leaf, Brain } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import Image from "next/image"

export default function HomePage() {
  const [isDark, setIsDark] = useState(false)
  const { user, logout } = useAuth()

  useEffect(() => {
    const theme = localStorage.getItem("theme")
    if (theme === "dark") {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    if (newTheme) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-teal-50/60 to-cyan-50/80 dark:from-slate-900/90 dark:via-emerald-900/20 dark:to-teal-900/30" />
      <div className="absolute inset-0 bg-[url('/abstract-nature-pattern-with-leaves-and-organic-sh.jpg')] opacity-5 bg-cover bg-center" />

      {/* Navigation */}
      <nav className="relative border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Image src="/images/zenly-logo.png" alt="Zenly Logo" width={40} height={40} className="rounded-full" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">
                Zenly
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
                Home
              </Link>
              {user && (
                <>
                  <Link href="/mood" className="text-foreground hover:text-primary transition-colors font-medium">
                    Mood
                  </Link>
                  <Link href="/chat" className="text-foreground hover:text-primary transition-colors font-medium">
                    AI Chat
                  </Link>
                  <Link href="/journal" className="text-foreground hover:text-primary transition-colors font-medium">
                    Journal
                  </Link>
                  <Link href="/resources" className="text-foreground hover:text-primary transition-colors font-medium">
                    Resources
                  </Link>
                </>
              )}
            </div>

            <div className="flex items-center space-x-2">
              {user ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground hidden sm:block">Welcome, {user.name}</span>
                  <Button variant="ghost" size="sm" onClick={logout} className="hover:bg-primary/10">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link href="/login">
                    <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                      <User className="h-4 w-4 mr-2" />
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}
              <Button variant="ghost" size="icon" onClick={toggleTheme} className="ml-4 hover:bg-primary/10">
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content - Mobile First Design */}
      <main className="relative max-w-md mx-auto px-6 py-8 sm:max-w-2xl lg:max-w-4xl">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Image src="/images/zenly-logo.png" alt="Zenly Logo" width={60} height={60} className="rounded-full" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            We're Stronger
            <span className="block bg-gradient-to-r from-primary via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Together
            </span>
          </h1>

          <p className="text-lg text-foreground mb-8 max-w-2xl mx-auto text-pretty leading-relaxed font-semibold">
            We built this app on one simple idea: we're stronger together. This isn't just a tool; it's a community
            where you can find your people, share your journey, and never feel alone in your pursuit of a healthier
            life.
          </p>
        </div>

        <div className="space-y-6 mb-12">
          {user ? (
            <>
              <Link href="/mood" className="block">
                <Card className="group p-6 hover:shadow-xl transition-all duration-300 bg-card/90 backdrop-blur-sm border-primary/20 hover:border-primary/40 hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-0 flex items-center space-x-4">
                    <div className="p-4 bg-gradient-to-br from-rose-100 to-pink-100 dark:from-rose-900/30 dark:to-pink-900/30 rounded-2xl group-hover:scale-110 transition-transform">
                      <Heart className="h-8 w-8 text-rose-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-foreground">Mood Tracking</h3>
                      <p className="text-muted-foreground">Monitor your emotional patterns and celebrate growth</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/chat" className="block">
                <Card className="group p-6 hover:shadow-xl transition-all duration-300 bg-card/90 backdrop-blur-sm border-primary/20 hover:border-primary/40 hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-0 flex items-center space-x-4">
                    <div className="p-4 bg-gradient-to-br from-primary/20 to-teal-100 dark:from-primary/30 dark:to-teal-900/30 rounded-2xl group-hover:scale-110 transition-transform">
                      <Brain className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-foreground">AI Coach</h3>
                      <p className="text-muted-foreground">
                        Get personalized support and guidance from your AI companion
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/journal" className="block">
                <Card className="group p-6 hover:shadow-xl transition-all duration-300 bg-card/90 backdrop-blur-sm border-primary/20 hover:border-primary/40 hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-0 flex items-center space-x-4">
                    <div className="p-4 bg-gradient-to-br from-emerald-100 to-green-100 dark:from-emerald-900/30 dark:to-green-900/30 rounded-2xl group-hover:scale-110 transition-transform">
                      <BookOpen className="h-8 w-8 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-foreground">Journaling</h3>
                      <p className="text-muted-foreground">
                        Express your thoughts and reflect on your wellness journey
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/resources" className="block">
                <Card className="group p-6 hover:shadow-xl transition-all duration-300 bg-card/90 backdrop-blur-sm border-primary/20 hover:border-primary/40 hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-0 flex items-center space-x-4">
                    <div className="p-4 bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 rounded-2xl group-hover:scale-110 transition-transform">
                      <Sparkles className="h-8 w-8 text-violet-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-foreground">Resources</h3>
                      <p className="text-muted-foreground">Discover curated content to support your mental health</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-6">Sign up to access all wellness features</p>
              <Link href="/signup">
                <Button
                  size="lg"
                  className="text-lg px-10 py-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  <Leaf className="mr-2 h-5 w-5" />
                  Begin Your Wellness Journey
                </Button>
              </Link>
            </div>
          )}
        </div>

        <div className="mt-16">
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-emerald-500/5 border-primary/20 backdrop-blur-sm">
            <CardContent className="p-0 text-center">
              <blockquote className="text-xl md:text-2xl font-light text-foreground mb-4 italic">
                "The mind is like water. When agitated, it becomes difficult to see. When calm, everything becomes
                clear."
              </blockquote>
              <cite className="text-muted-foreground">— Ancient Wisdom</cite>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative border-t bg-background/80 backdrop-blur-md mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-3 mb-4">
              <Image src="/images/zenly-logo.png" alt="Zenly Logo" width={32} height={32} className="rounded-full" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">
                Zenly
              </span>
            </div>
            <p className="text-muted-foreground">&copy; 2025 Zenly Wellness App. Nurturing minds, growing together.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
