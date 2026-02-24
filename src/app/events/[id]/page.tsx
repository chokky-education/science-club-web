import { getEventById, getEvents } from "@/lib/googleSheets";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EventDetailPageProps {
    params: Promise<{
        id: string;
    }>;
}

export async function generateStaticParams() {
    const events = await getEvents();
    return events.map((item) => ({
        id: item.id.toString(),
    }));
}

export async function generateMetadata({ params }: EventDetailPageProps) {
    const { id } = await params;
    const event = await getEventById(id);
    if (!event) return { title: "Event Not Found | Science Club" };
    return {
        title: `${event.title} | Science Club Events`,
        description: event.description,
    };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
    const { id } = await params;
    const event = await getEventById(id);

    if (!event) {
        notFound();
    }

    return (
        <div className="flex flex-col w-full">

            {/* Immersive hero image */}
            {event.imageUrl && (
                <div className="relative w-full h-64 md:h-96 overflow-hidden">
                    <Image
                        src={event.imageUrl}
                        alt={event.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
                </div>
            )}

            <article className={`container mx-auto px-4 md:px-8 max-w-4xl ${event.imageUrl ? '-mt-24 relative z-10' : 'pt-12'}`}>

                {/* Back navigation */}
                <Button variant="ghost" asChild className="mb-8 -ml-2 group text-muted-foreground hover:text-foreground glass rounded-full px-4">
                    <Link href="/events">
                        <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        Back to all events
                    </Link>
                </Button>

                {/* Header */}
                <header className="space-y-6 mb-10">
                    <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted-foreground">
                        <span className="flex items-center gap-1.5 bg-primary/15 text-primary px-3 py-1.5 rounded-full border border-primary/20">
                            <CalendarDays className="h-3.5 w-3.5" />
                            {event.date ? new Date(event.date).toLocaleDateString('en-GB', {
                                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
                            }) : 'TBD'}
                        </span>
                        {event.location && (
                            <span className="flex items-center gap-1.5">
                                <MapPin className="h-3.5 w-3.5 text-chart-2" />
                                {event.location}
                            </span>
                        )}
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
                        {event.title}
                    </h1>
                </header>

                <div className="gradient-divider mb-10" />

                {/* Content */}
                <div className="prose prose-lg prose-invert max-w-none [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-5">
                    {event.description.split('\n').map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>

                {/* Registration CTA */}
                {event.registrationUrl && (
                    <div className="mt-12 glass rounded-2xl p-8 gradient-border text-center space-y-4">
                        <h2 className="text-2xl font-bold gradient-text">Interested?</h2>
                        <p className="text-muted-foreground">Sign up now to reserve your spot.</p>
                        <Button asChild size="lg" className="rounded-full px-10 bg-gradient-to-r from-primary to-chart-2 hover:opacity-90 transition-opacity glow text-base font-semibold">
                            <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
                                Register Now <ExternalLink className="ml-2 h-4 w-4" />
                            </a>
                        </Button>
                    </div>
                )}

                {/* Bottom nav */}
                <div className="mt-16 pb-16 pt-8 border-t border-border/30">
                    <Button variant="outline" asChild className="rounded-full border-primary/20 hover:border-primary/40">
                        <Link href="/events">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to all events
                        </Link>
                    </Button>
                </div>
            </article>
        </div>
    );
}
