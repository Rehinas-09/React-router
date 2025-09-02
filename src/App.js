import {Routes,Route, Router} from 'react-router-dom'
import './App.css';
import Home from './Components/Home';
import About from './Components/About';
import Navbar from './Components/Navbar';
import OrderSummery from './Components/OrderSummery';


function App() {
  function Home(){
    return <h1>Welcome to Home page</h1>
  }
  function About(){
    return <h1>About Us</h1>
  }
  function Contact(){
    return <h1>Contact Us</h1>
  }
  return ( 
    <>
     {/* <Navbar/> 
    <div className="App">
      <Routes> 
    <Route path='/' element={<Home/>}></Route>
    <Route path='/about' element={<About/>}></Route>
    <Route path='order-summary' element={<OrderSummery/>}></Route>
    </Routes> */}
    {/* </div>   */}
     <Router>
      <div>
        <nav>
          <link to="/">Home</link>|{""}
          <link to="/avout">About</link>|{""}
          <link to="/contact"></link>
        </nav>
      </div>
     </Router>
     

    </>   
  );  
}

export default App;
