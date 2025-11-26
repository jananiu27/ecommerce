import { Style } from "@mui/icons-material";
import { useProductStore } from "../../../store/useProductStore";
import style from './sortFilter.module.css'
export default function SortFilter() {
  const { sortOption, filterCategory, setSortOption, setFilterCategory } = useProductStore();

  return (
    <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
      {/* Category Filter */}
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
      className={style.selectCategory}>
        <option value="All">All Categories</option>
        <option value="furniture">Furniture</option>
        <option value="groceries">Groceries</option>
        <option value="fragrances">Fragrances</option>
        <option value="beauty">Beauty</option>
      </select>

      {/* Sort Dropdown */}
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      className={style.selectOption}>
        <option value="">Sort By</option>
        <option value="lowToHigh">Price: Low to High</option>
        <option value="highToLow">Price: High to Low</option>
        <option value="aToZ">Name: A → Z</option>
        <option value="zToA">Name: Z → A</option>
      </select>
    </div>
  );
}
