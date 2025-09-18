import { Routes,Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Landing from './pages/Landing' 
import Products from './pages/Products'
import Viewproducts from './pages/Viewproducts'

function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='*' element={<div>404 - Page Not Found</div>} />
        <Route path='/products' element={<Products />} />
        <Route path='/Viewproducts/:id' element={<Viewproducts />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
