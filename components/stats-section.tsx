export function StatsSection() {
  const stats = [
    { value: "10M+", label: "Students learning", company: "Worldwide" },
    { value: "50K+", label: "Active courses", company: "Created" },
    { value: "98%", label: "Satisfaction rate", company: "From educators" },
    { value: "150+", label: "Countries", company: "Using EduFlow" },
  ]

  return (
    <section className="border-y border-border bg-card py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm font-medium text-foreground mb-1">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.company}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
