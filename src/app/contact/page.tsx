import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Mail, MessageCircle, FileText, Clock, Sparkles } from "lucide-react";

export const metadata = {
    title: "Contact & Support | Science Club",
    description: "Get in touch with the Faculty of Science Student Club — office location, social media, and feedback form.",
};

export default function ContactPage() {
    return (
        <div className="flex flex-col w-full">

            {/* Hero header */}
            <section className="relative hero-mesh py-20 px-4 md:px-8 overflow-hidden">
                <div className="orb orb-pink w-56 h-56 -top-10 right-0 animate-float-slow" />
                <div className="orb orb-violet w-40 h-40 bottom-0 -left-10 animate-float delay-200" />

                <div className="relative z-10 container mx-auto max-w-4xl space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-slide-up">
                        <Sparkles className="h-4 w-4" />
                        Get In Touch
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight animate-slide-up delay-100">
                        Contact & <span className="gradient-text">Support</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl animate-slide-up delay-200">
                        Have a question, suggestion, or need help? Find all the ways to reach the Science Student Club here.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 md:px-8 py-16 max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

                    {/* General Information & Location */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold gradient-text">Our Office</h2>
                        <div className="gradient-divider" />

                        <div className="space-y-5">
                            <div className="flex gap-4 glass rounded-2xl p-5 border-border/30 group hover:border-primary/20 transition-all duration-300">
                                <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                                    <MapPin className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-base mb-1">Location</h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Science Club Room, 1st Floor<br />
                                        Science Building 1 (SC-1)<br />
                                        Faculty of Science
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-4 glass rounded-2xl p-5 border-border/30 group hover:border-primary/20 transition-all duration-300">
                                <div className="w-12 h-12 rounded-xl bg-chart-2/15 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                                    <Mail className="h-5 w-5 text-chart-2" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-base mb-1">Email</h3>
                                    <p className="text-sm text-muted-foreground">contact@scienceclub.edu</p>
                                </div>
                            </div>
                        </div>

                        {/* Office Hours */}
                        <div className="glass rounded-2xl p-6 gradient-border">
                            <div className="flex items-center gap-2 mb-4">
                                <Clock className="h-5 w-5 text-chart-5" />
                                <h3 className="font-bold text-base">Office Hours</h3>
                            </div>
                            <ul className="space-y-2 text-sm">
                                <li className="flex justify-between text-muted-foreground">
                                    <span>Monday – Friday</span>
                                    <span className="text-foreground font-medium">10:00 AM – 4:00 PM</span>
                                </li>
                                <li className="flex justify-between text-muted-foreground/50">
                                    <span>Saturday – Sunday</span>
                                    <span>Closed</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Interactive Contact Methods */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold gradient-text">Reach Us</h2>
                        <div className="gradient-divider" />

                        <Card className="glass border-border/30 overflow-hidden group hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-1">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2.5">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center">
                                        <MessageCircle className="h-5 w-5 text-blue-400" />
                                    </div>
                                    Direct Q&A
                                </CardTitle>
                                <CardDescription className="text-muted-foreground">
                                    For personal inquiries, specific event questions, or immediate assistance, message our Facebook Page.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button size="lg" className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:opacity-90 text-white transition-opacity" asChild>
                                    <a href="https://m.me/YourFacebookPage" target="_blank" rel="noopener noreferrer">
                                        <MessageCircle className="mr-2 h-4 w-4" />
                                        Message us on Messenger
                                    </a>
                                </Button>
                            </CardContent>
                        </Card>

                        <Card className="glass border-border/30 overflow-hidden group hover:border-emerald-500/30 transition-all duration-500 hover:-translate-y-1">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2.5">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                                        <FileText className="h-5 w-5 text-emerald-400" />
                                    </div>
                                    Suggestion & Feedback Box
                                </CardTitle>
                                <CardDescription className="text-muted-foreground">
                                    Have an idea for a new event? Want to report an issue? Submit your feedback (can be anonymous).
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button size="lg" variant="outline" className="w-full rounded-xl border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/50 transition-all" asChild>
                                    <a href="https://forms.gle/your-form-link" target="_blank" rel="noopener noreferrer">
                                        <FileText className="mr-2 h-4 w-4" />
                                        Open Feedback Form
                                    </a>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </div>
        </div>
    );
}
