// import Home from './Pages/Home/Home'
import './App.css'
import Header from './Component/Header/Header'
import { Outlet } from 'react-router-dom'

function App() {

  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}

export default App
