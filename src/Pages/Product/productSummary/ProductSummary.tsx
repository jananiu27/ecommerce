import { Container, Typography, Grid, Card,CardMedia,CardContent } from '@mui/material';
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';

interface Product_Desc {
  id: number,
  images: string,
  title: string;
  price: number;
}

function ProductSummary() {
  const { id } = useParams<{ id: string }>();
  const [product, setProducts] = useState<Product_Desc | null>(null);

  const fetch = async (url: string) => {
    try {
      const response = await axios.get(url)
      setProducts(response.data);
    }
    catch (error) {
      console.error("API error:", error);
    }
  }

  useEffect(() => {
    if (id) {
      const url = `https://dummyjson.com/products/${id}`;
      fetch(url);
    }
  }, [id]);

  return (

    <Container>
      {product ? (
        <div key={id}>
          <Card sx={{display:'flex'}}>
            <Grid container spacing={3}>
            <Grid item md={5}>
              <CardMedia 
              component='img'
              image={product.images[0]}
              alt="Product"
            sx={{ width: "50%", height: "auto", borderRadius: 2 }}/>
            </Grid>
            <Grid item md={7}>
              <CardContent>
                <Typography variant='h2'>
                    {product.title}
                </Typography>
              </CardContent>
            </Grid>
            </Grid>
          </Card>
        </div>) :
        <p>Loading ....</p>}
    </Container>

  )
}

export default ProductSummary