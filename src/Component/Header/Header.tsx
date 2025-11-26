import React from 'react'
import logo from '../../assets/img/download.png'
import styles from './Header.module.css'
import { Link } from 'react-router-dom';

import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import { Button } from '@mui/material';


function Header() {
  return (
    <div className={styles.header}>
      <div id={styles.logo}><img src={logo} width={100} height={100} alt='Logo' /></div>
      <div className={styles.menu}>
        <Link to='/product' id='product'>
          <Button startIcon={<ShoppingBagOutlinedIcon />} className={styles.btn}>Products</Button>
        </Link>
        <Link to='/cart' id='cart'>
          <Button startIcon={<ShoppingCartCheckoutIcon />} className={styles.btn}>Cart</Button>
        </Link>
        <Link to='/account' id='account'>
          <Button startIcon={<AccountCircleOutlinedIcon />} className={styles.btn}>Login</Button>
        </Link>
      </div>
    </div>
  )
}

export default Header