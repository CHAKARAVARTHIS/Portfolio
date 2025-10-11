
import './App.css';
import About from './Components/About/About';
import Contact from './Components/Contact/Contact';
import Footer from './Components/Footer/Footer';
import Header from './Components/Header/Header';
import Home from './Components/Home/Home';
import Myprojects from './Components/Myprojects/Myprojects';
import Notfound from './Components/PageNotFound/Notfound';
import Scroll from './Components/Scrollsection/Scroll';

import {Route,Routes} from "react-router-dom";


function App() {
  return (
    <>
    <Header/>

          <Routes>

            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/projects' element={<Myprojects/>}/>
            <Route path='/skills' element={<Scroll/>}/>
            <Route path='/contact' element={<Contact/>}/>
            <Route path='*' element={ <Notfound/>}/>

          </Routes>
         
    <Footer/>
    


    
    
    
    
    
    </>
  );
}

export default App;
