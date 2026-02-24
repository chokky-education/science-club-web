import Image from "next/image";
import { getCommittee } from "@/lib/googleSheets";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Target, Heart } from "lucide-react";

export const metadata = {
    title: "About Us | Science Club",
    description: "Learn about the Faculty of Science Student Club — our vision, mission, and the dedicated committee behind it all.",
};

export default async function AboutPage() {
    const committee = await getCommittee();

    return (
        <div className="flex flex-col w-full">

            {/* Hero header */}
            <section className="relative hero-mesh py-20 px-4 md:px-8 overflow-hidden">
                <div className="orb orb-violet w-60 h-60 -top-10 -right-20 animate-float-slow" />
                <div className="orb orb-cyan w-40 h-40 bottom-0 left-10 animate-float delay-200" />

                <div className="relative z-10 container mx-auto text-center space-y-6 max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-slide-up">
                        <Sparkles className="h-4 w-4" />
                        Who We Are
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight animate-slide-up delay-100">
                        About the <span className="gradient-text">Science Club</span>
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed animate-slide-up delay-200">
                        We are the official student organization representing the Faculty of Science.
                        Our mission is to foster a vibrant community, provide academic support,
                        and organize engaging activities for all science students.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 md:px-8 py-16 max-w-6xl space-y-20">

                {/* Vision & Mission */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                    <div className="space-y-8">
                        <div className="glass rounded-2xl p-8 gradient-border space-y-4">
                            <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center">
                                <Target className="h-6 w-6 text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold gradient-text">Our Vision</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                To be the central pillar of student life in the Faculty of Science, ensuring
                                every student feels supported, engaged, and empowered throughout their university journey.
                            </p>
                        </div>
                        <div className="glass rounded-2xl p-8 gradient-border space-y-4">
                            <div className="w-12 h-12 rounded-xl bg-chart-2/15 flex items-center justify-center">
                                <Heart className="h-6 w-6 text-chart-2" />
                            </div>
                            <h2 className="text-2xl font-bold gradient-text">Our Mission</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Bridging the gap between rigorous academics and holistic personal development
                                through community building, events, and collaborative spirit.
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-[4/5] relative rounded-3xl overflow-hidden border border-border/30 glow">
                            <Image
                                src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop"
                                alt="Students collaborating"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                        </div>
                        {/* Decorative orb */}
                        <div className="absolute -z-10 w-48 h-48 rounded-full bg-primary/10 blur-[60px] -bottom-10 -right-10" />
                    </div>
                </section>

                {/* Committee Section */}
                <section className="space-y-10">
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                            Meet the <span className="gradient-text">Committee</span>
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            The dedicated team for the academic year {new Date().getFullYear()}.
                        </p>
                        <div className="gradient-divider max-w-xs mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {committee.length === 0 ? (
                            <p className="text-center col-span-full text-muted-foreground glass rounded-xl p-8">
                                Committee information is currently being updated.
                            </p>
                        ) : (
                            committee.map((member, i) => (
                                <Card
                                    key={member.id}
                                    className={`glass border-border/30 overflow-hidden text-center group hover:border-primary/30 hover:-translate-y-1 transition-all duration-500 animate-slide-up delay-${((i % 4) + 1) * 100}`}
                                >
                                    <div className="pt-8 pb-4 flex items-center justify-center">
                                        <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary/50 transition-all duration-500 group-hover:scale-105">
                                            {member.imageUrl ? (
                                                <Image
                                                    src={member.imageUrl}
                                                    alt={member.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                                                    {member.name.charAt(0)}
                                                </div>
                                            )}
                                            {/* Hover glow ring */}
                                            <div className="absolute inset-0 rounded-full border-2 border-primary/0 group-hover:border-primary/30 transition-all duration-500" />
                                        </div>
                                    </div>
                                    <CardContent className="pb-6 pt-2">
                                        <h3 className="font-bold text-lg leading-tight mb-1">{member.name}</h3>
                                        <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-primary/20 to-chart-2/20 text-primary">
                                            {member.role}
                                        </span>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
