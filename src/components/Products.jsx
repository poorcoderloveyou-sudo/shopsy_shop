import React from 'react';
import image1 from '../assets/images/women/women.png';
import image2 from '../assets/images/women/women2.jpg';
import image3 from '../assets/images/women/women3.jpg';
import image4 from '../assets/images/women/women4.jpg';
import image5 from '../assets/images/women/women2.jpg';
import { FaStar } from 'react-icons/fa';
const ProductsList = [
  {
    id: 1,
    img: image1,
    title: 'Women Ethnic Wear',
    rating: 4.9,
    color: 'white',
    aosDelay: '0',
  },
  {
    id: 2,
    img: image2,
    title: 'Women Western Wear',
    rating: 4.5,
    color: 'Red',
    aosDelay: '200',
  },
  {
    id: 3,
    img: image3,
    title: 'Goggles',
    rating: 4.7,
    color: 'brown',
    aosDelay: '400',
  },
  {
    id: 4,
    img: image4,
    title: 'printed T-shirt',
    rating: 4.4,
    color: 'Yellow',
    aosDelay: '600',
  },
  {
    id: 5,
    img: image5,
    title: 'Fashionable T-shirt',
    rating: 4.5,
    color: 'Pink',
    aosDelay: '800',
  },
];
const Products = () => {
  return (
    <div className='pt-14 mb-12 dark:bg-gray-950 dark:text-white border-t-4 border-primary'>
      <div className='container mx-auto'>
        <div className='text-center mb-10 max-w-[600px] mx-auto'>
          <p data-aos='fade-up' data-aos-delay='200' className='text-primary text-sm'>Top selling products for you</p>
          <h1 data-aos='fade-up' data-aos-delay='300' className='text-3xl font-bold'>Products</h1>
          <p data-aos='fade-up' data-aos-delay='400' className='text-xs text-gray-400'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Autem,
            velit. Nihil asperiores illum ad sequi.
          </p>
        </div>
        <div>
          <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5'>
            {ProductsList.map((item) => (
              <div
                data-aos='fade-up'
                data-aos-delay={item.aosDelay}
                className='space-y-3'
                key={item.id}
              >
                <img
                  src={item.img}    
                  alt={item.title}
                  className='h-[220px] w-[280px] object-cover rounded-md'
                />
                <div>
                  <h3 className='font-semibold'>{item.title}</h3>
                  <p className='text-sm text-gray-600'>{item.color}</p>
                  <div className='flex items-center gap-2'>
                    <FaStar className='text-yellow-400' />
                    <span>{item.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div data-aos="fade-up" className='text-center mt-6'>
            <button className='bg-primary p-2 rounded-sm text-2xl font-bold text-white'>View All Button</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
