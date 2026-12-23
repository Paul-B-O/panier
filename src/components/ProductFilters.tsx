import type { Category, SortOrder } from "../api/types";

interface ProductFilterProps {
    categories: Category[];
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
    sortOrder: SortOrder;
    onSortChange: (sortOrder: SortOrder) => void;
    count: number;
}

export default function ProductFilters({selectedCategory, onCategoryChange, categories, sortOrder, onSortChange, count}: ProductFilterProps) {
    return (
        <>
        <select value={selectedCategory} onChange={e => onCategoryChange(e.target.value)}>
            <option value="">All categories</option>
            {categories.map(c => <option key={c["@id"]} value={c["@id"]}>{c.name}</option>)}
        </select>
        <select value={sortOrder} onChange={e => onSortChange(e.target.value as SortOrder)}>
            <option value="default">Default</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
        </select>
        <p>{count} products</p>
        </>
    )
}