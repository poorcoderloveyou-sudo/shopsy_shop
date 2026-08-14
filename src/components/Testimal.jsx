import React from 'react';
import image1 from '../assets/images/women/cat.jpg';
import image2 from '../assets/images/women/cat2.jpg';
import image3 from '../assets/images/women/cat3.jpg';
import image4 from '../assets/images/women/cat4.jpg';
import image5 from '../assets/images/women/cat5.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { FaQuoteRight } from 'react-icons/fa';

const Testmimonals = [
  {
    id: 1,
    name: 'Victor',
    text: 'lorem Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium eaque veritatis quam aliquid evenie.',
    img: image1,
  },
  {
    id: 2,
    name: 'Satya Nadella',
    text: 'lorem Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium eaque veritatis quam aliquid evenie.',
    img: image2,
  },
  {
    id: 3,
    name: 'Virat Kohli',
    text: 'lorem Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium eaque veritatis quam aliquid evenie.',
    img: image3,
  },
  {
    id: 4,
    name: 'Victor',
    text: 'lorem Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium eaque veritatis quam aliquid evenie.',
    img: image4,
  },
  {
    id: 5,
    name: 'Sachin Tendulkar',
    text: 'lorem Lorem ipsum dolor sit amet consectetur, adipisicing elit. Praesentium eaque veritatis quam aliquid evenie.',
    img: image5,
  },
];

const Testimal = () => {
  return (
    <div className='py-10'>
      <div className='container mx-auto'>
        <div className='text-center mb-10 max-w-[600px] mx-auto'>
          <p
            data-aos='fade-up'
            data-aos-delay='200'
            className='text-primary text-sm'
          >
            What our customers are saying
          </p>
          <h1
            data-aos='fade-up'
            data-aos-delay='300'
            className='text-3xl font-bold'
          >
            Testimonals
          </h1>
          <p
            data-aos='fade-up'
            data-aos-delay='400'
            className='text-xs text-gray-400'
          >
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Autem,
            velit. Nihil asperiores illum ad sequi.
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 1000 }}
          pagination={{ clickable: true }}
          spaceBetween={30}
          loop
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className='pb-12'
        >
          {Testmimonals.map((item) => (
            <SwiperSlide key={item.id} className='shadow-md bg-primary/40 text-black rounded-md'>
              <div className='relative flex flex-col gap-4 bg-white/5 py-8 px-6 rounded-xl h-full'>
                <FaQuoteRight className='absolute top-6 right-6 text-4xl text-white/10' />
                <img
                  src={item.img}
                  alt={item.name}
                  className='w-16 h-16 rounded-full object-cover'
                />
                <p className='text-gray-400 text-sm'>{item.text}</p>
                <h3 className='font-bold text-black'>{item.name}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimal;