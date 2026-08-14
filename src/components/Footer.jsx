import React from 'react'
import logo from '../assets/images/logo.png'
import Banner from '../assets/images/website/footer-pattern.jpg'
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

const BannerImg = {
  backgroundImage: `url(${Banner})`,
  backgroundPosition: "bottom",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  height: "100%",
  width: "100%",
};

const Footerlink = [
  { title: "Home", link: "/#" },
  { title: "About", link: "/#" },
  { title: "Contact", link: "/#" },
  { title: "Blog", link: "/#" },
];

const Footer = () => {
  return (
    <div style={BannerImg} className='text-white'>
      <div className='container mx-auto px-4'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 pb-10 md:pb-20'>

          {/* Brand / About */}
          <div className='py-6 md:py-14'>
            <h1 className='text-2xl sm:text-3xl font-bold text-center sm:text-left mb-3 flex items-center justify-center sm:justify-start gap-3'>
              <img src={logo} alt="logo" className='max-w-[50px]' />
              Shopsy
            </h1>
            <p className='text-center sm:text-left text-sm sm:text-base'>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deleniti, neque error. Expedita ipsa velit nisi quam natus, tempore tenetur eius voluptatem.
            </p>
          </div>

          {/* Links + Contact */}
          <div className='grid grid-cols-2 sm:grid-cols-3 col-span-1 md:col-span-2 gap-6 md:pl-10'>

            <div>
              <div className='py-4 md:py-8'>
                <h1 className='text-lg sm:text-xl font-bold mb-3 text-center sm:text-left'>
                  Important Links
                </h1>
                <ul className='flex flex-col gap-3 items-center sm:items-start'>
                  {Footerlink.map((data) => (
                    <li
                      className='cursor-pointer hover:text-primary hover:translate-x-1 duration-300 text-gray-200 text-sm sm:text-base'
                      key={data.title}
                    >
                      <span>{data.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <div className='py-4 md:py-8'>
                <h1 className='text-lg sm:text-xl font-bold mb-3 text-center sm:text-left'>
                  Links
                </h1>
                <ul className='flex flex-col gap-3 items-center sm:items-start'>
                  {Footerlink.map((data) => (
                    <li
                      className='cursor-pointer hover:text-primary hover:translate-x-1 duration-300 text-gray-200 text-sm sm:text-base'
                      key={data.title}
                    >
                      <span>{data.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className='col-span-2 sm:col-span-1 flex flex-col items-center sm:items-start mt-4 sm:mt-0'>
              <div className='flex items-center gap-4'>
                <a href="#"><FaInstagram className='text-2xl sm:text-3xl' /></a>
                <a href="#"><FaFacebook className='text-2xl sm:text-3xl' /></a>
                <a href="#"><FaLinkedin className='text-2xl sm:text-3xl' /></a>
              </div>

              <div className='mt-6 flex flex-col gap-3'>
                <div className='flex items-center gap-3'>
                  <FaLocationArrow />
                  <p className='text-sm sm:text-base'>Noida, Uttar Pradesh</p>
                </div>
                <div className='flex items-center gap-3'>
                  <FaMobileAlt />
                  <p className='text-sm sm:text-base'>+91 083 937 492</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer