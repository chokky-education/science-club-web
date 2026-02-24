"use client";

interface Props {
    categories: string[];
    selected: string;
    onSelect: (cat: string) => void;
}

export default function NewsCategoryFilter({ categories, selected, onSelect }: Props) {
    return (
        <div className="flex flex-wrap gap-2">
            <button
                onClick={() => onSelect("All")}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all duration-300 cursor-pointer ${selected === "All"
                        ? "bg-primary/15 text-primary border-primary/20 glow-sm"
                        : "glass text-muted-foreground border-border/30 hover:text-primary hover:border-primary/30"
                    }`}
            >
                All
            </button>
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => onSelect(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-300 cursor-pointer ${selected === cat
                            ? "bg-primary/15 text-primary border-primary/20 glow-sm"
                            : "glass text-muted-foreground border-border/30 hover:text-primary hover:border-primary/30"
                        }`}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}
