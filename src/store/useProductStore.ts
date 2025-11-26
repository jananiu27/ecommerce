import { create } from "zustand";
import api from "../api/apiInstance";


interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  images: string[];
}

interface ProductStore {
  products: Product[];
  filteredProducts: Product[];
  searchQuery: string;
  sortOption: string;
  filterCategory: string;
  loading: boolean;
  error: string | null;

  fetchProducts: () => Promise<void>;
  setSearchQuery: (query: string) => void;
  setSortOption: (option: string) => void;
  setFilterCategory: (category: string) => void;
  applyFilters: () => void;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  filteredProducts: [],
  searchQuery: "",
  sortOption: "",
  filterCategory: "",
  loading: false,
  error: null,

  // Fetch products from API
  fetchProducts: async () => {
    try {
      set({ loading: true, error: null });
      const res = await api.get("/products");
      set({
        products: res.data.products,
        filteredProducts: res.data.products,
        loading: false,
      });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  // Search
  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
    get().applyFilters();
  },

  // Sort
  setSortOption: (option: string) => {
    set({ sortOption: option });
    get().applyFilters();
  },

  // Filter by category
  setFilterCategory: (category: string) => {
    set({ filterCategory: category });
    get().applyFilters();
  },

  // Centralized filtering logic
  applyFilters: () => {
    const { products, searchQuery, sortOption, filterCategory } = get();

    let result = [...products];

    //  Search filter
    if (searchQuery) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    //  Category filter
    if (filterCategory && filterCategory !== "All") {
      result = result.filter((p) => p.category === filterCategory);
    }

    // Sorting
    if (sortOption === "lowToHigh") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "highToLow") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "aToZ") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOption === "zToA") {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }

    set({ filteredProducts: result });
  },
}));




































// import {create} from 'zustand'
// import api from '../api/apiInstance'

// interface Product{
//   id: number;
//   title: string;
//   price: number;
//   images: string[];
// }

// interface ProductStore{
//     products:Product[],
//     filteredProducts:Product[],
//     loading:boolean,
//     error:string|null,
//     searchQuery:string,
//     sortOption:string,
//     filterCategory:string,

//     fetchProducts:()=>Promise<void>
//     setSearchQuery:(query:string)=> void
//     setSortOption:(option:string)=>void
//     setFilterCategory:(category:string)=>void
//     applyFilter:()=>void
// }

// export const useProductStore = create<ProductStore>((set,get)=>(
//     {
//         products:[],
//         filteredProducts:[],
//         searchQuery:'',
//         loading:false,
//         error:null,
//         fetchProducts:async () => {
//             try{
//                 set({loading:false,error:null})
//                 const res = await api.get('/products')
//                 set({products:res.data.products,filteredProducts:res.data.products,loading:false})
//             }catch(err:any){
//                 set({error:err.message,loading:false})
//             }
//         },
//         setSearchQuery:(query:string)=>{              //For Search
//             set({searchQuery:query})
//             const{products}= get();
//             const filtered = products.filter((p)=>p.title.toLowerCase().includes(query.toLowerCase()));
//             set({filteredProducts:filtered});
//         },
//         setSortOption:(option:string)=>{
//             set({sortOption:option})
//             get().applyFilter();
//         },
//         setFilterCategory:(category:Void)=>{
//             set({filterCategory:category})
//         },
//     }
// ));
