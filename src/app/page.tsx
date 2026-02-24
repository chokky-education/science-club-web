import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getNews, getEvents } from "@/lib/googleSheets";
import { CalendarDays, ArrowRight, ExternalLink, Sparkles, Users, Calendar, Trophy } from "lucide-react";
import Image from "next/image";

export default async function Home() {
  const allNews = await getNews();
  const allEvents = await getEvents();

  const recentNews = allNews.slice(0, 3);
  const upcomingEvents = allEvents.slice(0, 2);

  return (
    <div className="flex flex-col items-center w-full">

      {/* ══════════════════════════════════════════
          HERO SECTION
          ══════════════════════════════════════════ */}
      <section className="relative w-full hero-mesh py-28 md:py-36 px-4 md:px-8 overflow-hidden">
        {/* Floating orbs */}
        <div className="orb orb-violet w-72 h-72 top-10 -left-20 animate-float-slow" />
        <div className="orb orb-cyan w-56 h-56 bottom-10 right-10 animate-float delay-300" />
        <div className="orb orb-pink w-40 h-40 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow" />

        <div className="relative z-10 container mx-auto text-center flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8 animate-slide-up">
            <Sparkles className="h-4 w-4" />
            Faculty of Science Student Club
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up delay-100">
            Welcome to the{' '}
            <span className="gradient-text">Science Club</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed animate-slide-up delay-200">
            Your central hub for academic resources, upcoming activities, and the vibrant life of Science students.
          </p>

          <div className="flex gap-4 flex-wrap justify-center animate-slide-up delay-300">
            <Button asChild size="lg" className="rounded-full px-8 bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 transition-opacity glow text-base font-semibold">
              <Link href="/events">
                <CalendarDays className="mr-2 h-5 w-5" />
                Upcoming Events
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-primary/30 hover:bg-primary/10 hover:border-primary/50 text-base font-semibold transition-all">
              <Link href="/about">About the Club</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          STATS STRIP
          ══════════════════════════════════════════ */}
      <section className="w-full -mt-12 relative z-20 px-4 md:px-8">
        <div className="container mx-auto">
          <div className="glass rounded-2xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 gradient-border">
            {[
              { icon: Users, value: '200+', label: 'Active Members', color: 'text-primary' },
              { icon: Calendar, value: '15+', label: 'Events / Year', color: 'text-chart-2' },
              { icon: Trophy, value: '5', label: 'Years Running', color: 'text-chart-5' },
              { icon: Sparkles, value: '100%', label: 'Student-Led', color: 'text-chart-4' },
            ].map((stat, i) => (
              <div key={stat.label} className={`flex flex-col items-center text-center gap-2 animate-slide-up delay-${(i + 1) * 100}`}>
                <stat.icon className={`h-6 w-6 ${stat.color} mb-1`} />
                <span className="text-3xl md:text-4xl font-extrabold tracking-tight">{stat.value}</span>
                <span className="text-sm text-muted-foreground font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          MAIN CONTENT
          ══════════════════════════════════════════ */}
      <div className="container mx-auto px-4 md:px-8 py-20 grid grid-cols-1 lg:grid-cols-3 gap-12">

        {/* Left Column: News */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tight gradient-text">Latest News</h2>
            <Button variant="ghost" asChild className="hidden sm:flex text-muted-foreground hover:text-primary">
              <Link href="/news" className="group">
                View All <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          <div className="gradient-divider" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {recentNews.length === 0 ? (
              <p className="text-muted-foreground py-8 col-span-full glass rounded-xl p-6 text-center">No news available at the moment.</p>
            ) : (
              recentNews.map((news, i) => (
                <Card key={news.id} className={`overflow-hidden flex flex-col group glass border-border/30 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:glow-sm animate-slide-up delay-${(i + 1) * 100}`}>
                  <div className="aspect-video relative overflow-hidden bg-muted/20">
                    {news.imageUrl && (
                      <Image
                        src={news.imageUrl}
                        alt={news.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    )}
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent" />
                  </div>
                  <CardHeader className="flex-1 space-y-2 relative">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/20">
                        {news.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{new Date(news.date).toLocaleDateString('en-GB')}</span>
                    </div>
                    <CardTitle className="line-clamp-2 text-xl group-hover:text-primary transition-colors duration-300">{news.title}</CardTitle>
                    <CardDescription className="line-clamp-3">{news.excerpt}</CardDescription>
                  </CardHeader>
                  <CardFooter className="pt-0 relative z-10">
                    <Button variant="link" className="p-0 h-auto font-semibold text-primary/80 hover:text-primary" asChild>
                      <Link href={`/news/${news.id}`}>
                        Read article <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>

          <Button variant="outline" className="w-full sm:hidden rounded-xl border-primary/20 hover:border-primary/40" asChild>
            <Link href="/news">View All News</Link>
          </Button>
        </div>

        {/* Right Column: Events & Quick Links */}
        <div className="space-y-10">

          {/* Upcoming Events */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold tracking-tight gradient-text">Upcoming Events</h3>
            <div className="gradient-divider" />

            <div className="flex flex-col gap-4">
              {upcomingEvents.length === 0 ? (
                <div className="glass rounded-xl p-6 text-center text-muted-foreground">No upcoming events.</div>
              ) : (
                upcomingEvents.map((event, i) => (
                  <Card key={event.id} className={`glass border-border/30 overflow-hidden hover:border-primary/30 transition-all duration-500 animate-slide-up delay-${(i + 1) * 100}`}>
                    <CardHeader className="p-4 pb-2">
                      <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-1">
                        <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
                          <CalendarDays className="h-4 w-4" />
                        </div>
                        {new Date(event.date).toLocaleDateString('en-GB', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </div>
                      <CardTitle className="text-lg leading-tight">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-1 text-sm text-muted-foreground line-clamp-2">
                      {event.location && <div className="font-medium text-foreground/70 text-xs mb-1">📍 {event.location}</div>}
                      {event.description}
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button asChild className="w-full rounded-xl bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 transition-opacity" size="sm">
                        <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                          Register Now <ExternalLink className="ml-2 h-3 w-3" />
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                ))
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="glass rounded-2xl p-6 gradient-border">
            <h3 className="text-lg font-bold mb-5 gradient-text">Quick Links</h3>
            <ul className="space-y-1">
              {[
                { label: 'Download Lab Templates', href: '#' },
                { label: 'Library Resource Booking', href: '#' },
                { label: 'Student Webmail', href: '#' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200 group"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-1 group-hover:translate-x-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
