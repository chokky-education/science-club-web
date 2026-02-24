import { getEvents } from "@/lib/googleSheets";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarDays, MapPin, ExternalLink, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
    title: "Events Calendar | Science Club",
    description: "Browse upcoming workshops, seminars, and social events organized by the Faculty of Science Student Club.",
};

export default async function EventsPage() {
    const events = await getEvents();

    return (
        <div className="flex flex-col w-full">

            {/* Hero header */}
            <section className="relative hero-mesh py-20 px-4 md:px-8 overflow-hidden">
                <div className="orb orb-cyan w-52 h-52 -top-10 right-0 animate-float-slow" />
                <div className="orb orb-violet w-36 h-36 bottom-0 left-20 animate-float delay-300" />

                <div className="relative z-10 container mx-auto max-w-4xl space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-slide-up">
                        <Sparkles className="h-4 w-4" />
                        What&apos;s Happening
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight animate-slide-up delay-100">
                        Events <span className="gradient-text">Calendar</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl animate-slide-up delay-200">
                        Stay up to date with the latest workshops, seminars, and social gatherings.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 md:px-8 py-16 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {events.length === 0 ? (
                        <div className="col-span-full glass rounded-2xl p-16 text-center">
                            <p className="text-muted-foreground text-lg">
                                There are no upcoming events at the moment. Please check back later.
                            </p>
                        </div>
                    ) : (
                        events.map((event, i) => (
                            <Card
                                key={event.id}
                                className={`glass border-border/30 overflow-hidden flex flex-col group hover:border-primary/30 hover:-translate-y-1 transition-all duration-500 animate-slide-up delay-${((i % 4) + 1) * 100}`}
                            >
                                {event.imageUrl && (
                                    <div className="h-52 w-full relative bg-muted/20 overflow-hidden">
                                        <Image
                                            src={event.imageUrl}
                                            alt={event.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                                    </div>
                                )}
                                <CardHeader className="p-6 pb-4 relative">
                                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary mb-3 bg-primary/10 w-fit px-3 py-1.5 rounded-full border border-primary/20">
                                        <CalendarDays className="h-4 w-4" />
                                        {new Date(event.date).toLocaleDateString('en-GB', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </div>
                                    <CardTitle className="text-2xl group-hover:text-primary transition-colors duration-300">
                                        <Link href={`/events/${event.id}`}>
                                            {event.title}
                                        </Link>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6 pt-0 flex-1 space-y-3">
                                    {event.location && (
                                        <div className="flex items-center gap-2 text-muted-foreground font-medium text-sm">
                                            <MapPin className="h-4 w-4 text-chart-2" />
                                            {event.location}
                                        </div>
                                    )}
                                    <p className="text-muted-foreground leading-relaxed">
                                        {event.description}
                                    </p>
                                </CardContent>
                                <CardFooter className="p-6 pt-0 mt-auto">
                                    <Button asChild className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 transition-opacity glow-sm" size="lg">
                                        <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                                            Register Now <ExternalLink className="ml-2 h-4 w-4" />
                                        </a>
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
