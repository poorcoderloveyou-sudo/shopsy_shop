import React from 'react';
import Img1 from '../assets/images/shirt/shirt.png';
import Img2 from '../assets/images/shirt/shirt2.png';
import Img3 from '../assets/images/shirt/shirt3.png';
import { FaStar } from 'react-icons/fa';
const Productdata = [
  {
    id: 1,
    img: Img1,
    title: 'Casual wear',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis aspernatur soluta iusto perspiciatis amet nihil sint, fugiat labore laboriosam.',
    aosDelay: '0',
  },
  {
    id: 2,
    img: Img2,
    title: 'Printed shirt',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis aspernatur soluta iusto perspiciatis amet nihil sint, fugiat labore laboriosam.',
    aosDelay: '200',
  },
  {
    id: 3,
    img: Img3,
    title: 'women shirt',
    description:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis aspernatur soluta iusto perspiciatis amet nihil sint, fugiat labore laboriosam.',
    aosDelay: '400',
  },
];
const Topproducts = () => {
  return (
    <div>
      <div className='container mx-auto px-12 sm:px-0'>
        <div className='text-center mb-24 max-w-[600px] mx-auto'>
          <p className='text-primary text-sm'>Top selling products for you</p>
          <h1 className='text-3xl font-bold'>Best Products</h1>
          <p className='text-xs text-gray-400'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Autem,
            velit. Nihil asperiores illum ad sequi.
          </p>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center '>
          {Productdata.map((item) => (
            <div
            data-aos='fade-up'
            data-aos-delay={item.aosDelay}
            className='space-y-3'
            key={item.id} className='rounded-2xl bg-white dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group 
            max-w-[600px] '>
              <div className='sm:h-[400px] h-[100px] sm:mt-0 mt-8'>
                <img
                  src={item.img}
                  alt='shirt' className='sm:max-w-[340px] max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md'
                />
              </div>
              <div className='p-4 text-center'>
                <div className='w-full flex items-center justify-center gap-1'>
                    <FaStar className='text-yellow-400' />
                    <FaStar className='text-yellow-400' />
                    <FaStar className='text-yellow-400' />
                    <FaStar className='text-yellow-400' />
                </div>
                <h1 className='text-xl font-bold'>{item.title}</h1>
                <p className='text-gray-500 hover:text-white text-sm duration-300 line-clamp-2'>{item.description}</p>
                  <button onClick={()=> alert("Order are not available yet!")} className='bg-gradient-to-r from-primary to-secondary hover:scale-105 mt-8 cursor-pointer duration-200 text-white py-2 px-4 rounded-full'>
                      Order Now
                  </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Topproducts;
