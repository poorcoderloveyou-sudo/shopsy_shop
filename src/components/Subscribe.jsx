import React from 'react'
import Banner from "../assets/images/website/orange-pattern.jpg"
const BannerImg = {
    backgroundImage: `url(${Banner})`,
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    height: "100%",
    width: "100%",
};
const Subscribe = () => {
  return (
    <div data-aos="zoom-in" style={BannerImg} className='bg-gray-100 dark:bg-gray-800 text-white'>
       <div className='container backdrop-blur-sm py-20 mx-auto'>
        <div className='text-2xl text-center sm:text-left sm:text-4xl font-semibold'>
            <h1>Get Notified About New Products</h1>
            <input data-aos="fade-up" type="text" placeholder='Enter your email' className='w-full p-3 bg-white text-gray-800 outline-0 rounded-sm' />
        </div>
       </div>
    </div>
  )
}

export default Subscribe
