interface CategoryFiltersProps {
    activeCategory: string
    onCategoryChange: (category: string) => void
}

const FILTERS = [
    "All",
    "Men",
    "Women",
    "Sunglasses"
]
function CategoryFilters({ activeCategory, onCategoryChange }: CategoryFiltersProps) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-5 mb-10 w-full">
            {FILTERS.map((category) => (
                <button key={category}
                    onClick={() => onCategoryChange(category)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 
                        ${activeCategory === category ? "bg-[#865D36] text-white" : "bg-white text-[#14213D] border border-gray-300 hover:border-[#865D36]"}`}
                >
                    {category}
                </button>
            ))}
        </div>
    )
}
export default CategoryFilters