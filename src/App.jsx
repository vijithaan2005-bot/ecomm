import React,{useState} from 'react'
import Cart from './components/Cart'
import ProductList from './components/ProductList'
import ProductView from './components/ProductView'
 import { Context } from './components/context'
 import { BrowserRouter as Router,Routes,Route,Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import bengalirasagulla from './assets/bengali rasagulla.jpg'
import GulabJamun from './assets/Gulab Jamun.jpg'
import besanChakki from './assets/besan-chakki.jpg'
import cheeseBread from './assets/cheese-bread.jpg'
import diwaliSweets from './assets/diwali-sweets.jpg'
import rasagulla from './assets/rasagulla.webp'
import kajuBarfi from './assets/kaju-barfi.jpg'
import indianSweets from './assets/indian-sweets.jpg'
import squareTreats from './assets/square-treats.jpg'
import southindiansweets from './assets/south-indian-sweets.jpg'
import mixed from './assets/mixed.jpg'
import rasmalai from './assets/rasmalai.jpg'

function App() {
  const [cart,setCart]=useState([])
  const [search,setSearch]=useState('')
  function handleSearch(e){
    setSearch(e.target.value)
  }
  const sweets = [
  { id: '1', name: 'Bengali Rasagulla', price: '$10', description: 'Soft and spongy cottage cheese balls soaked in sweet sugar syrup.', img:bengalirasagulla },
  { id: '2', name: 'Besan-Chakki', price: '$8', description: 'A rich and flavorful sweet made from roasted gram flour, ghee, and sugar.' , img:besanChakki },
  { id: '3', name: 'Gulab Jamun', price: '$9', description: 'Soft and delicious milk-solid dumplings soaked in fragrant sugar syrup, offering a rich and melt-in-the-mouth sweetness.', img:GulabJamun },
  { id: '4', name: 'Cheese-Bread ', price: '$5', description: 'Soft, freshly baked bread filled with delicious melted cheese.', img:cheeseBread},
  { id: '5', name: 'DiwaliSweets', price: '$5', description: 'A festive assortment of traditional sweets crafted to celebrate special occasions.', img:diwaliSweets },
  { id: '6', name: 'Rasagulla', price: '$8', description: 'A soft, juicy, and spongy Indian sweet made from fresh cottage cheese balls soaked in light sugar syrup.', img:rasagulla},
  { id: '7', name: 'Kaju-Barfi', price: '$5', description: 'A premium Indian sweet prepared from cashews and sugar with a smooth texture.', img:kajuBarfi },
  { id: '8', name: 'Indian-Sweets', price: '$7', description: 'A delightful collection of authentic traditional sweets loved across India.', img:indianSweets },
  { id: '9', name: 'SquareTreats', price: '$5', description: 'Delicious bite-sized square-shaped sweets with rich flavor and texture.', img:squareTreats},
  { id: '10', name: 'SouthIndianSweets', price: '$5', description: 'Traditional South Indian delicacies made with authentic ingredients and recipes.', img:southindiansweets},
  { id: '11', name: 'Mixed', price: '$5', description: 'An assorted box of popular sweets offering a variety of flavors in one pack.', img:mixed},
  { id: '12', name: 'Rasmalai', price: '$5', description: 'Soft cottage cheese patties soaked in creamy, flavored milk and garnished with nuts.', img:rasmalai},
  
]
const filterSweets=sweets.filter((element)=>element.name.toLowerCase().includes(search) || element.price.includes(search))
 
  
    
   
  
  const toggleCart=(product)=>{
    setCart ((prevCart)=>{
      const isInCart=prevCart.find((item)=>item.id===product.id)
      if(isInCart){
        return prevCart.filter((item)=>item.id!==product.id)
      }else{
        return[...prevCart,product]
      }
    })
  }
  return (
    <div>
      <Router>
      <Context.Provider value={{cart,toggleCart}}>
        <Navbar filterSweets={filterSweets} handleSearch={handleSearch} />
        <Routes>
          <Route path='/' element={<ProductList sweets={sweets} toggleCart={toggleCart} filterSweets={filterSweets}/>}></Route>
          <Route path='/product/:productId' element={<ProductView sweets={sweets}/>}></Route>
          <Route path='/cart' element={<Cart />}></Route>  
          
        </Routes>
      </Context.Provider>
      </Router>
    </div>
  )
}

export default App

