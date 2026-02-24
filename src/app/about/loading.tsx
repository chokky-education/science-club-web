import { Skeleton } from "@/components/ui/skeleton";

export default function AboutLoading() {
    return (
        <div className="flex flex-col w-full">
            <section className="relative hero-mesh py-20 px-4 md:px-8 overflow-hidden">
                <div className="relative z-10 container mx-auto text-center max-w-3xl space-y-6">
                    <Skeleton className="h-8 w-28 rounded-full mx-auto" />
                    <Skeleton className="h-14 w-96 max-w-full mx-auto" />
                    <Skeleton className="h-6 w-full max-w-lg mx-auto" />
                </div>
            </section>
            <div className="container mx-auto px-4 md:px-8 py-16 max-w-6xl space-y-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-8">
                        {[1, 2].map((i) => (
                            <div key={i} className="glass rounded-2xl p-8 space-y-4">
                                <Skeleton className="h-12 w-12 rounded-xl" />
                                <Skeleton className="h-7 w-40" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                            </div>
                        ))}
                    </div>
                    <Skeleton className="aspect-[4/5] rounded-3xl" />
                </div>
                <div className="space-y-10">
                    <div className="text-center space-y-4">
                        <Skeleton className="h-10 w-64 mx-auto" />
                        <Skeleton className="h-5 w-48 mx-auto" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="glass rounded-xl p-6 text-center space-y-4">
                                <Skeleton className="h-28 w-28 rounded-full mx-auto" />
                                <Skeleton className="h-5 w-32 mx-auto" />
                                <Skeleton className="h-4 w-24 rounded-full mx-auto" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
