import { Routes,Route, Navigate } from 'react-router-dom';
import './App.css';
import ProductList from './Components/ProductList';
import ProductDetails from './Components/ProductDetails';

import PortFolioHome from './Components/PortFolioHome';
import PortFolioAbout from './Components/PortFolioAbout';
import PortFolioNav from './Components/PortFolioNav';
import MovieNavbar from './Components/MovieNavbar';
// import Home from './Components/Home';
// import About from './Components/About';

// import Home2 from './Components/Home2';
// import About2 from './Components/About2';
// import Conatct2 from './Components/Conatct2';
// import NotFound from './Components/NotFound';
// import Navbar2 from './Components/Navbar2';
// import OredrSummary from './Components/OredrSummary';
// import NoMatch from './Components/NoMatch';


// import Users from './Components/Users';

// import Admin from './Components/Admin';
// import Product from './Components/Product';
// import FeaturedProduct from './Components/FeaturedProduct';
// import New from './Components/New';
// import UserDeatils from './Components/UserDeatils';


 
function App() { 
  return(
  <div> 
    {/* <Navbar/> */}
    {/* <Navbar2/> */}
 <MovieNavbar/>
    <Routes>
      {/* <Route path='/' element={<Home/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='order-summary' element={<OredrSummary/>}/>
      <Route path='*' element={<NoMatch/>}></Route>
      <Route path='product' element={<Product/>}>
      <Route index element={<FeaturedProduct></FeaturedProduct>}/>
      <Route path='featured' element={<FeaturedProduct/>}/>
      <Route path='new' element={<New/>}/>
      </Route> 
       <Route path='users' element={<Users/>}>
         <Route path=':userId' element={<UserDeatils/>}/>
         <Route path='admin' element={<Admin/>}></Route>
       </Route>  */}
       {/* <Route path='/' element={<Home2/>}></Route>
       <Route path='/about' element={<About2/>}></Route>
       <Route path='/contact' element={<Conatct2/>}></Route>
       <Route path="*" element={<NotFound/>}></Route>
       <Route path='navigate' element={<Navigate/>}></Route> */}
       {/* <Route path="/" element={<ProductList/>}></Route>
       <Route path="/product/:id" element={<ProductDetails/>}></Route> */}
     <Route path='about' element={<PortFolioAbout/>}/>
     <Route path='/' element={<PortFolioHome/>}/>
    </Routes> 
    </div>      
  
  )   
}   

export default App;
