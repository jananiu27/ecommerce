import SearchFunctionality from "../../Component/Header/searchFunctionality/SearchFunctionality";
import SortFilter from "../../Component/Header/sortFilter/SortFilter";
import ListProducts from "./ListProducts";
import style from './Product.module.css'

function Product() {
  return (
    <div >
      <div className={style.displayP}>
      <SortFilter/>
      <SearchFunctionality/>
      </div>
      <ListProducts/>
    </div>
  )
}

export default Product
























































// import axios from "axios"
// import { useEffect, useState } from "react";
// import {CircularProgress, Container, Grid, Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";
// import prod from './Product.module.css'
// import { useNavigate } from "react-router-dom";

// interface Product {
//   id: number;
//   title: string;
//   price: number;
//   images: string[];
// }

// function Product() {
// const [products,setProducts ] = useState<Product[]>([]);
// const [loading,setLoading] = useState(true);
// const navigate = useNavigate();

// const fetch = async(url:string)=>{
//   try{
//     const response = await axios.get(url)
//     setProducts(response.data.products);
//   }
//   catch(error){
//     console.error("API error:",error);
//   }
//    finally{
//     setLoading(false);
//    } 
//   }

// useEffect(()=>{
//   const url = "https://dummyjson.com/products";
//   fetch(url);
// },[]);

// if(loading) return  <CircularProgress sx={{ display: "block", margin: "50px auto" }} />;

//   return (
//     <>
//     <Container sx={{minWidth:'100%', margin:'10px 0px'}}>
//       <Grid container spacing={{xs:2, md:3,lg:1}} columns={{xs:4,sm:8,md:12,lg:12}} columnGap={1}>
//         {products.map((items)=>(
//           <Grid key={items.id} size={{xs:6,sm:4,md:4,lg:2}} spacing={{lg:0}}>
//             <Card className={prod.product_card}  sx={{width:200,height:280,textAlign:'center'}}
//             onClick={() => navigate(`/product/${items.id}`)}>
//               <CardMedia component='img' image={items.images[0]} title={items.title} sx={{width:100, height:100}}/>
//               <CardContent>
//                 <Typography variant="body1" component='div' gutterBottom>
//                   {items.title}
//                 </Typography>

//                 <Typography variant="body2" color="text.secondary">
//                   ${items.price}
//                 </Typography>
//               </CardContent>
//               <CardActions>
//                 <Button size="small">
//                   Add to cart
//                 </Button>
//                 <Button>Buy Now</Button>
//               </CardActions>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Container>
//     </>
//   );

// }

// export default Product