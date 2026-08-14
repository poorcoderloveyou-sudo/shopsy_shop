import React from 'react';
import image1 from '../assets/images/women/women.png';
import image2 from '../assets/images/hero/sale.png';
import image3 from '../assets/images/hero/shopping.png';
import image4 from '../assets/images/women/women4.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
const ImageList = [
  {
    id: 1,
    img: image1,
    title: "Up to 50% off on all Men's Wear",
    description:
      'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: 2,
    img: image2,
    title: "30% off on all women's wear",
    description:
      'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: 3,
    img: image3,
    title: '70% off on all Products sales',
    description:
      'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: 4,
    img: image4,
    title: "Up to 50% off on all women's Wear",
    description:
      'lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
];
const Hero = () => {
  return (
    <div className='relative min-h-[550px] sm:min-h-[650px] px-12 sm:px-0 overflow-hidden bg-gray-100 flex items-center justify-center dark:bg-gray-950 dark:text-white duration-200'>
      <div className='h-[700px] w-[700px] bg-primary/40 absolute -top-1/2 right-[50px] rounded-3xl rotate-45'></div>
      <div className='container pb-8 sm:pb-0'>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          loop
        >
          {ImageList.map((item) => (
            <SwiperSlide key={item.id}>
              <div className='grid grid-cols-1 sm:grid-cols-2'>
                <div className='flex flex-col gap-4 justify-center pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 z-10'>
                  <h1 className='fade-up fade-up-delay-1 text-4xl sm:text-6xl lg:text-7xl font-bold'>
                    {item.title}
                  </h1>
                  <p className='fade-up fade-up-delay-2 text-sm mb-4 sm:mb-0'>{item.description}</p>
                  <div className='fade-up fade-up-delay-3'>
                    <button onClick={()=> alert("Order are not available yet!")} className='bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-4 rounded-full hidden sm:block'>
                      Order Now
                    </button>
                  </div>
                </div>
                <div className='order-1 sm:order-2'>
                  <div className='fade-up fade-up-delay-1 relative z-10'>
                    <img
                      src={item.img}
                      alt={item.title}
                      className='w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] sm:scale-125 object-contain mx-auto'
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Hero;
