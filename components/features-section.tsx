import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Users, BarChart3, Video, FileText, Award } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: BookOpen,
      title: "Course Management",
      description:
        "Create and organize courses with intuitive tools. Upload content, structure lessons, and manage curriculum effortlessly.",
    },
    {
      icon: Users,
      title: "Collaborative Learning",
      description: "Foster engagement with discussion forums, group projects, and peer-to-peer learning opportunities.",
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Track student progress, identify learning gaps, and make data-driven decisions to improve outcomes.",
    },
    {
      icon: Video,
      title: "Live & Recorded Classes",
      description:
        "Conduct live sessions or upload pre-recorded lectures. Support multiple formats and interactive elements.",
    },
    {
      icon: FileText,
      title: "Assessment Tools",
      description: "Create quizzes, assignments, and exams with automated grading and detailed feedback capabilities.",
    },
    {
      icon: Award,
      title: "Certifications",
      description: "Issue digital certificates and badges to recognize achievements and motivate learners.",
    },
  ]

  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4 text-balance">
            Everything you need to deliver exceptional learning
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Powerful features designed to streamline education and enhance the learning experience for everyone.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="border-border hover:border-primary/50 transition-colors">
              <CardContent className="pt-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
