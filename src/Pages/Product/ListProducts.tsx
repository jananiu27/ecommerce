import React, { useEffect } from 'react'
import { useProductStore } from '../../store/useProductStore'
import {CircularProgress, Container, Grid, Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";
import prod from './Product.module.css'
import { useNavigate } from "react-router-dom";
import RazorpayButton from '../../Component/Header/RazorPay/RazorpayButton';


function ListProducts() {
    const {filteredProducts,loading,error,fetchProducts} = useProductStore();
    const navigate = useNavigate();

    useEffect(()=>{
        fetchProducts();
    },[fetchProducts])

    if(loading) return <CircularProgress/>
    if(error) return <p>Error:{error}</p>

  //   const handleSuccess = (response: any) => {
  //   alert("Payment Successful! Payment ID: " + response.razorpay_payment_id);
  // };

  // const handleFailure = (_response: any) => {
  //   alert("Payment Failed / Cancelled");
  // };

  return (
    <div>
    <Container sx={{minWidth:'100%', margin:'10px 0px'}} >
      <Grid container spacing={{xs:2, md:3,lg:2}} columns={{xs:4,sm:8,md:12,lg:12}}>
        {filteredProducts.map((items)=>(
          <Grid key={items.id} size={{lg:2}} className={prod.container_grid}>
            <Card className={prod.product_card}  sx={{width:200,height:280,textAlign:'center'}}
             style={{boxShadow:'5px'}}>
              <CardMedia component='img' image={items.images[0]} title={items.title} sx={{width:100, height:100}}
              onClick={() => navigate(`/product/${items.id}`)}/>
              <CardContent onClick={() => navigate(`/product/${items.id}`)}>
                <Typography variant="body1" component='div' gutterBottom>
                  {items.title}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  Price: {items.price}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={()=> navigate('/cart')}>
                  Add to cart
                </Button>
                <RazorpayButton 
                 amount={items.price} // Amount in paise
                  currency="INR"
                  // onPaymentSuccess={handleSuccess}
                  // onPaymentFailure={handleFailure}
                  />
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
    </div>
  )
}

export default ListProducts