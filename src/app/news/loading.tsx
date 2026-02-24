import { Skeleton } from "@/components/ui/skeleton";

export default function NewsLoading() {
    return (
        <div className="flex flex-col w-full">
            <section className="relative hero-mesh py-20 px-4 md:px-8 overflow-hidden">
                <div className="relative z-10 container mx-auto max-w-6xl space-y-6">
                    <Skeleton className="h-8 w-32 rounded-full" />
                    <Skeleton className="h-14 w-96 max-w-full" />
                    <Skeleton className="h-6 w-80 max-w-full" />
                    <div className="flex gap-2 pt-2">
                        {[1, 2, 3].map((i) => (
                            <Skeleton key={i} className="h-8 w-20 rounded-full" />
                        ))}
                    </div>
                </div>
            </section>
            <div className="container mx-auto px-4 md:px-8 py-16 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="glass rounded-xl border-border/30 overflow-hidden">
                            <Skeleton className="aspect-video w-full" />
                            <div className="p-6 space-y-3">
                                <div className="flex justify-between">
                                    <Skeleton className="h-5 w-16 rounded-full" />
                                    <Skeleton className="h-4 w-20" />
                                </div>
                                <Skeleton className="h-6 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
