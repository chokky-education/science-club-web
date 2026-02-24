import { Skeleton } from "@/components/ui/skeleton";

export default function EventsLoading() {
    return (
        <div className="flex flex-col w-full">
            <section className="relative hero-mesh py-20 px-4 md:px-8 overflow-hidden">
                <div className="relative z-10 container mx-auto max-w-4xl space-y-6">
                    <Skeleton className="h-8 w-36 rounded-full" />
                    <Skeleton className="h-14 w-80 max-w-full" />
                    <Skeleton className="h-6 w-96 max-w-full" />
                </div>
            </section>
            <div className="container mx-auto px-4 md:px-8 py-16 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="glass rounded-xl border-border/30 overflow-hidden">
                            <Skeleton className="h-52 w-full" />
                            <div className="p-6 space-y-3">
                                <Skeleton className="h-6 w-40 rounded-full" />
                                <Skeleton className="h-7 w-full" />
                                <Skeleton className="h-4 w-32" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-10 w-36 rounded-xl mt-4" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
