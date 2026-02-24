import { getNews } from "@/lib/googleSheets";
import { Sparkles } from "lucide-react";
import NewsGrid from "@/components/news/NewsGrid";

export const metadata = {
    title: "News & Announcements | Science Club",
    description: "Stay informed with the latest news and announcements from the Faculty of Science Student Club.",
};

export default async function NewsPage() {
    const allNews = await getNews();

    if (!allNews || allNews.length === 0) {
        return (
            <div className="flex flex-col w-full">
                <section className="relative hero-mesh py-20 px-4 md:px-8 overflow-hidden">
                    <div className="relative z-10 container mx-auto text-center max-w-3xl">
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                            News & <span className="gradient-text">Announcements</span>
                        </h1>
                    </div>
                </section>
                <div className="container mx-auto px-4 md:px-8 py-20 text-center">
                    <div className="glass rounded-2xl p-16 border-border/30">
                        <p className="text-muted-foreground text-lg">No news articles found. Please check back later.</p>
                    </div>
                </div>
            </div>
        );
    }

    const categories = Array.from(new Set(allNews.map(n => n.category).filter(Boolean)));

    return (
        <div className="flex flex-col w-full">

            {/* Hero header */}
            <section className="relative hero-mesh py-20 px-4 md:px-8 overflow-hidden">
                <div className="orb orb-violet w-56 h-56 -top-10 -left-10 animate-float-slow" />
                <div className="orb orb-pink w-40 h-40 bottom-0 right-20 animate-float delay-200" />

                <div className="relative z-10 container mx-auto max-w-6xl space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-slide-up">
                        <Sparkles className="h-4 w-4" />
                        Stay Informed
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight animate-slide-up delay-100">
                        News & <span className="gradient-text">Announcements</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl animate-slide-up delay-200">
                        Stay informed with everything happening around the Faculty of Science.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 md:px-8 py-16 max-w-6xl">
                <NewsGrid news={allNews} categories={categories} />
            </div>
        </div>
    );
}
