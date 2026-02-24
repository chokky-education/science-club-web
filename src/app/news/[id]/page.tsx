import { getNewsById, getNews } from "@/lib/googleSheets";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NewsDetailPageProps {
    params: Promise<{
        id: string;
    }>;
}

export async function generateStaticParams() {
    const news = await getNews();
    return news.map((item) => ({
        id: item.id.toString(),
    }));
}

export async function generateMetadata({ params }: NewsDetailPageProps) {
    const { id } = await params;
    const article = await getNewsById(id);
    if (!article) return { title: "Article Not Found | Science Club" };
    return {
        title: `${article.title} | Science Club News`,
        description: article.excerpt,
    };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
    const { id } = await params;
    const article = await getNewsById(id);

    if (!article) {
        notFound();
    }

    return (
        <div className="flex flex-col w-full">

            {/* Immersive hero image */}
            {article.imageUrl && (
                <div className="relative w-full h-64 md:h-96 overflow-hidden">
                    <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
                </div>
            )}

            <article className={`container mx-auto px-4 md:px-8 max-w-4xl ${article.imageUrl ? '-mt-24 relative z-10' : 'pt-12'}`}>

                {/* Back navigation */}
                <Button variant="ghost" asChild className="mb-8 -ml-2 group text-muted-foreground hover:text-foreground glass rounded-full px-4">
                    <Link href="/news">
                        <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        Back to all news
                    </Link>
                </Button>

                {/* Header */}
                <header className="space-y-6 mb-10">
                    <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
                        <span className="flex items-center gap-1.5 bg-primary/15 text-primary px-3 py-1.5 rounded-full border border-primary/20">
                            <Tag className="h-3.5 w-3.5" />
                            {article.category || 'Announcement'}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" />
                            {article.date ? new Date(article.date).toLocaleDateString('en-GB', {
                                year: 'numeric', month: 'long', day: 'numeric'
                            }) : 'Recent'}
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
                        {article.title}
                    </h1>

                    {article.excerpt && (
                        <p className="text-xl text-muted-foreground leading-relaxed border-l-2 border-primary/40 pl-4">
                            {article.excerpt}
                        </p>
                    )}
                </header>

                <div className="gradient-divider mb-10" />

                {/* Content */}
                <div className="prose prose-lg prose-invert max-w-none [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-5">
                    {article.content.split('\n').map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>

                {/* Bottom nav */}
                <div className="mt-16 pt-8 border-t border-border/30">
                    <Button variant="outline" asChild className="rounded-full border-primary/20 hover:border-primary/40">
                        <Link href="/news">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to all news
                        </Link>
                    </Button>
                </div>
            </article>
        </div>
    );
}
