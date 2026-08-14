import React from 'react'
import light from '../assets/images/website/light-mode-button.png'
import dark from '../assets/images/website/dark-mode-button.png'
const Darkmode = () => {
    const [theme, settheme] = React.useState(localStorage.getItem("theme") ? localStorage.getItem("theme") : "light");
        const element = document.documentElement;
    React.useEffect(() => {
        if (theme === "dark") {
            element.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            element.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [theme]);
  return (
    <div className='relative flex justify-center items-center w-14'>
        <img src={light} alt="Light Mode" onClick={() => settheme(theme === 'light' ? 'dark' : 'light')} className={`w-14 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 absolute right-0 z-10 ${theme === 'dark' ? 'opacity-0' : 'opacity-100'}`} />
         <img src={dark} alt="dark Mode" onClick={() => settheme(theme === 'light' ? 'dark' : 'light')} className={`w-14 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 absolute right-0 z-10 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`} />
    </div>
  )
}

export default Darkmode
