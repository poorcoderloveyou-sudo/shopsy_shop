import React from 'react'
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";
import Bannerimg from '../assets/images/women/women2.jpg'

const Banner = () => {
  return (
    <div className='min-h-[550px] flex justify-center items-center py-12 sm:py-0'>
        <div className='container'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 items-center'>
                <div>
                    <img 
                        data-aos="fade-up" 
                        src={Bannerimg} 
                        alt="banner" 
                        className='max-w-[400px] h-[300px] sm:h-[350px] w-full mx-auto drop-shadow-[-3px_3px_3px_rgba(0,0,0,0.4)] object-cover rounded-md'
                    />
                </div>
                <div className='flex flex-col justify-center px-12 sm:px-0 gap-6 text-center sm:text-left'>
                    <h1 data-aos="fade-up" className='text-3xl sm:text-4xl font-bold'>
                        Winter sales upto 50% off
                    </h1>
                    <p data-aos="fade-up" className='text-sm text-gray-500 tracking-wide leading-5'>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iste natus voluptate quae voluptates inventore laboriosam, reiciendis exercitationem saepe dolores error corporis dignissimos. Nesciunt fuga laboriosam.
                    </p>
                    <div>
                        <div data-aos="fade-up" data-aos-delay="0" className='flex items-center justify-center sm:justify-start gap-4'>
                            <GrSecure className='text-4xl h-12 w-12 bg-violet-100 shadow-sm p-4 rounded-full dark:bg-violet-400'/>
                            <p>Quality Products</p>
                        </div>
                        <div data-aos="fade-up" data-aos-delay="200" className='flex items-center justify-center sm:justify-start gap-4 mt-2'>
                            <IoFastFood className='text-4xl h-12 w-12 bg-orange-100 shadow-sm p-4 rounded-full dark:bg-orange-400'/>
                            <p>Fast Delivery</p>
                        </div>
                        <div data-aos="fade-up" data-aos-delay="400" className='flex items-center justify-center sm:justify-start gap-4 mt-2'>
                            <GiFoodTruck className='text-4xl h-12 w-12 bg-violet-100 shadow-sm p-4 rounded-full dark:bg-violet-400'/>
                            <p>Easy Payment method</p>
                        </div>
                        <div data-aos="fade-up" data-aos-delay="500" className='flex items-center justify-center sm:justify-start gap-4 mt-2'>  
                            <GrSecure className='text-4xl h-12 w-12 bg-orange-100 shadow-sm p-4 rounded-full dark:bg-orange-400'/>
                            <p>Get offers</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Banner