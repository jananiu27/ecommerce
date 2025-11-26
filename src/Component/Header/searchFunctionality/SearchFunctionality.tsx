import { GoSearch } from "react-icons/go";
import style from './SearchFunctionality.module.css'
import { useProductStore } from "../../../store/useProductStore";

function SearchFunctionality() {
const {searchQuery,setSearchQuery} = useProductStore();

  return (
    <div className={style.search}>
        <GoSearch className={style.searchIcon} size={24}/>
        <input type="search" id={style.search} placeholder="Search Products here" 
            value={searchQuery} onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setSearchQuery(e.target.value)}/>
    </div>
  )
}

export default SearchFunctionality