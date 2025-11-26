import { createBrowserRouter} from "react-router-dom"
import App from '../App'
import Home from '../Pages/Home/Home';
import Product from "../Pages/Product/Product";
import Cart from '../Pages/Cart/Cart';
import Account from "../Pages/Account/Account";
import ProductSummary from "../Pages/Product/productSummary/ProductSummary";


const Router = createBrowserRouter([
  {
    path:'/',
    element: <App />,
    children:[
      {
        path:'/', element: <Home />
      },
      {
        path:'/product', element:<Product />
      },
      {
        path:'/cart' , element:<Cart />
      },
      {
        path:'/account', element:<Account />
      },
      {
        path:'/product/:id', element:<ProductSummary/>
      }
    ]
  }
]);
export default Router;