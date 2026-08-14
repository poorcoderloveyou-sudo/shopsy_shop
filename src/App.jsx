import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Topproducts from './components/Topproducts';
import Banner from './components/Banner';
import Subscribe from './components/Subscribe';
import Testimal from './components/Testimal';
import Footer from './components/Footer';
import Popup from './components/Popup';
const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);
  const handleOrderPopup = () => { setOrderPopup(!orderPopup)};
   React.useEffect(() => {
    AOS.init({
      offset: 0,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    });
    AOS.refresh();
  }, []);
  return (
    <>
    <div className='dark:text-white dark:bg-gray-950'>
      <Navbar handleOrderPopup={handleOrderPopup}/>
      <Hero />
      <Products />
      <Topproducts />
      <Banner />
      <Subscribe />
      <Testimal />
      <Footer />
      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    </div>
    </>
  )
}

export default App
