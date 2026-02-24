"use client";

import { useState } from "react";
import type { NewsItem } from "@/lib/googleSheets";
import NewsCategoryFilter from "./NewsCategoryFilter";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Props {
    news: NewsItem[];
    categories: string[];
}

export default function NewsGrid({ news, categories }: Props) {
    const [selected, setSelected] = useState("All");

    const filtered = selected === "All" ? news : news.filter((n) => n.category === selected);

    return (
        <>
            {categories.length > 0 && (
                <div className="animate-slide-up delay-300 mb-8">
                    <NewsCategoryFilter categories={categories} selected={selected} onSelect={setSelected} />
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.length === 0 ? (
                    <div className="col-span-full glass rounded-2xl p-16 text-center">
                        <p className="text-muted-foreground text-lg">No news found for this category.</p>
                    </div>
                ) : (
                    filtered.map((item, i) => (
                        <Card
                            key={item.id}
                            className={`glass border-border/30 overflow-hidden flex flex-col group hover:border-primary/30 hover:-translate-y-1 transition-all duration-500 animate-slide-up`}
                        >
                            <div className="aspect-video relative overflow-hidden bg-muted/20">
                                {item.imageUrl ? (
                                    <Image
                                        src={item.imageUrl}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-chart-2/10">
                                        <span className="text-primary/40 font-semibold text-lg">{item.category || "News"}</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-card/70 via-transparent to-transparent" />
                            </div>
                            <CardHeader className="flex-1 space-y-3 relative">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/15 text-primary border border-primary/20">
                                        {item.category || "General"}
                                    </span>
                                    <span className="text-xs text-muted-foreground font-medium">
                                        {item.date ? new Date(item.date).toLocaleDateString("en-GB") : "Recent"}
                                    </span>
                                </div>
                                <CardTitle className="line-clamp-2 text-xl group-hover:text-primary transition-colors duration-300">
                                    <Link href={`/news/${item.id}`} className="after:absolute after:inset-0">
                                        {item.title}
                                    </Link>
                                </CardTitle>
                                <CardDescription className="line-clamp-3 text-base">{item.excerpt}</CardDescription>
                            </CardHeader>
                            <CardFooter className="pt-0">
                                <Button variant="ghost" className="p-0 h-auto font-semibold text-primary/80 group-hover:text-primary" asChild>
                                    <span>
                                        Read full story <ArrowRight className="ml-1 h-3 w-3 inline" />
                                    </span>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                )}
            </div>
        </>
    );
}
