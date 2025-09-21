"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Phone, Sparkles, ExternalLink } from "lucide-react"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"

const helplines = [
  {
    name: "National Suicide Prevention Lifeline",
    number: "988",
    description: "24/7 crisis support",
  },
  {
    name: "Crisis Text Line",
    number: "Text HOME to 741741",
    description: "24/7 text-based crisis support",
  },
  {
    name: "SAMHSA National Helpline",
    number: "1-800-662-4357",
    description: "Mental health and substance abuse",
  },
]

const selfCareTips = [
  {
    title: "Practice Deep Breathing",
    description: "Take 5 deep breaths, inhaling for 4 counts and exhaling for 6 counts.",
    icon: "🫁",
  },
  {
    title: "Stay Hydrated",
    description: "Drink water throughout the day to keep your body and mind functioning well.",
    icon: "💧",
  },
  {
    title: "Get Moving",
    description: "Even a 10-minute walk can boost your mood and energy levels.",
    icon: "🚶",
  },
  {
    title: "Practice Gratitude",
    description: "Write down 3 things you're grateful for each day.",
    icon: "🙏",
  },
  {
    title: "Connect with Others",
    description: "Reach out to friends, family, or support groups when you need connection.",
    icon: "🤝",
  },
  {
    title: "Limit Screen Time",
    description: "Take regular breaks from devices to reduce stress and improve sleep.",
    icon: "📱",
  },
]

function ResourcesContent() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50/90 via-purple-50/80 to-indigo-50/90 dark:from-slate-900/95 dark:via-violet-900/30 dark:to-indigo-900/40" />
      <div className="absolute inset-0 bg-[url('/abstract-nature-pattern-with-leaves-and-organic-sh.jpg')] opacity-8 bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-2">Wellness Resources</h1>
          <p className="text-muted-foreground">Discover helpful content and support resources</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Meditation & Yoga Videos */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-foreground">Guided Meditation & Yoga</h2>

            <Card className="backdrop-blur-sm bg-card/90 border-primary/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg">5-Minute Morning Meditation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg mb-4 flex items-center justify-center">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/inpok4MKVLM"
                    title="5-Minute Morning Meditation"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="rounded-lg"
                  ></iframe>
                </div>
                <p className="text-sm text-muted-foreground">Start your day with mindfulness and intention</p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/90 border-primary/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg">Gentle Yoga for Stress Relief</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg mb-4 flex items-center justify-center">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/hJbRpHZr_d0"
                    title="Gentle Yoga for Stress Relief"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="rounded-lg"
                  ></iframe>
                </div>
                <p className="text-sm text-muted-foreground">Relax your body and calm your mind</p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-card/90 border-primary/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg">Breathing Exercise for Anxiety</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg mb-4 flex items-center justify-center">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/tybOi4hjZFQ"
                    title="Breathing Exercise for Anxiety"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="rounded-lg"
                  ></iframe>
                </div>
                <p className="text-sm text-muted-foreground">Quick techniques to manage anxiety and stress</p>
              </CardContent>
            </Card>
          </div>

          {/* Support & Self-Care */}
          <div className="space-y-6">
            {/* Crisis Helplines */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Crisis Support</h2>
              <div className="space-y-4">
                {helplines.map((helpline, index) => (
                  <Card key={index} className="border-l-4 border-l-red-500 backdrop-blur-sm bg-card/90 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <Phone className="h-5 w-5 text-red-500 mt-1" />
                        <div>
                          <h3 className="font-semibold text-foreground">{helpline.name}</h3>
                          <p className="text-lg font-mono text-red-600 dark:text-red-400">{helpline.number}</p>
                          <p className="text-sm text-muted-foreground">{helpline.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Self-Care Tips */}
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Self-Care Tips</h2>
              <div className="grid gap-4">
                {selfCareTips.map((tip, index) => (
                  <Card
                    key={index}
                    className="hover:shadow-xl transition-all backdrop-blur-sm bg-card/90 border-primary/10 hover:border-primary/30 hover:scale-105"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <span className="text-2xl">{tip.icon}</span>
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">{tip.title}</h3>
                          <p className="text-sm text-muted-foreground">{tip.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Additional Resources */}
            <Card className="backdrop-blur-sm bg-card/90 border-primary/20 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-indigo-600" />
                  <span>Additional Resources</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <a
                  href="https://www.mentalhealth.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent transition-colors hover:scale-105"
                >
                  <span className="font-medium">MentalHealth.gov</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="https://www.nami.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent transition-colors hover:scale-105"
                >
                  <span className="font-medium">NAMI (National Alliance on Mental Illness)</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="https://www.headspace.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent transition-colors hover:scale-105"
                >
                  <span className="font-medium">Headspace - Meditation App</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ResourcesPage() {
  return (
    <AuthGuard>
      <ResourcesContent />
    </AuthGuard>
  )
}
