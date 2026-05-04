import React from 'react'
import About from './pages/About'
import Blog from './pages/Blog'
import Bye from './pages/Bye'
import Home from './pages/Home'
import Contact from './pages/Contact'
import { NavLink } from 'react-router-dom';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';


export default function Header() {
     const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };
   
  return (
   <nav className="sticky top-0 z-50 bg-[#111111]/95 backdrop-blur-md border-b border-white/10 px-6 md:px-10 h-20 flex items-center justify-between">
      
      {/* Логотип */}
      <div className="flex items-center gap-2 group">
        <div className="w-1.5 h-7 bg-[#f5c518]"></div>
        <span className="text-[#f5c518] font-black text-xl md:text-2xl tracking-[2px]">LUXPROP</span>
      </div>

      {/* --- ДЕСКТОПНАЯ НАВИГАЦИЯ (Белый текст) --- */}
      <div className="hidden md:flex gap-10 items-center">
        <NavLink to="/home" className={({ isActive }) => `text-[13px] uppercase tracking-widest font-bold transition-all border-b-2 pb-1 ${isActive ? 'text-[#f5c518] border-[#f5c518]' : 'text-gray-400 border-transparent hover:text-white'}`}>Home</NavLink>
        <NavLink to="/about" className={({ isActive }) => `text-[13px] uppercase tracking-widest font-bold transition-all border-b-2 pb-1 ${isActive ? 'text-[#f5c518] border-[#f5c518]' : 'text-gray-400 border-transparent hover:text-white'}`}>About</NavLink>
        <NavLink to="/blog" className={({ isActive }) => `text-[13px] uppercase tracking-widest font-bold transition-all border-b-2 pb-1 ${isActive ? 'text-[#f5c518] border-[#f5c518]' : 'text-gray-400 border-transparent hover:text-white'}`}>Blog</NavLink>
        <NavLink to="/contact" className={({ isActive }) => `text-[13px] uppercase tracking-widest font-bold transition-all border-b-2 pb-1 ${isActive ? 'text-[#f5c518] border-[#f5c518]' : 'text-gray-400 border-transparent hover:text-white'}`}>Contact</NavLink>
      </div>

      {/* ПРАВАЯ ЧАСТЬ (Desktop) */}
      <div className="hidden md:flex items-center gap-8">
        <div className="flex items-center bg-white/5 p-1 rounded-md border border-white/5">
          <button className="px-3 py-1 text-[10px] font-black bg-[#f5c518] text-black rounded-sm">EN</button>
          <button className="px-3 py-1 text-[10px] font-black text-gray-500">RU</button>
        </div>
        <button className="bg-[#f5c518] hover:bg-white text-black px-7 py-2.5 text-[11px] font-black uppercase tracking-widest transition-all">
          Get Started
        </button>
      </div>

      {/* КНОПКА БУРГЕРА */}
      <div className="md:hidden">
        <IconButton onClick={toggleDrawer(true)} sx={{ color: '#f5c518' }}>
          <MenuIcon fontSize="large" />
        </IconButton>
      </div>

      {/* --- МОБИЛЬНЫЙ DROPDOWN (MUI Drawer) --- */}
      <Drawer
        anchor="top" // Теперь выезжает сверху как Dropdown
        open={open}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            backgroundColor: '#f5c518', // Желтый фон, чтобы черный текст выделялся
            width: '100%',
            padding: '20px 40px 60px 40px',
            color: 'black',
          },
        }}
      >
        <div className="flex justify-between items-center mb-12">
          {/* Мини-логотип в меню */}
          <span className="text-black font-black text-xl tracking-widest">LUXPROP</span>
          <IconButton onClick={toggleDrawer(false)} sx={{ color: 'black' }}>
            <CloseIcon fontSize="large" />
          </IconButton>
        </div>

        {/* ССЫЛКИ: Сделаны черными для видимости */}
        <div className="flex flex-col items-start gap-8">
          <NavLink 
            onClick={toggleDrawer(false)} 
            to="/home" 
            className="text-3xl uppercase tracking-tighter font-black text-black hover:opacity-60 transition-opacity"
          >
            Home
          </NavLink>
          <NavLink 
            onClick={toggleDrawer(false)} 
            to="/about" 
            className="text-3xl uppercase tracking-tighter font-black text-black hover:opacity-60 transition-opacity"
          >
            About
          </NavLink>
          <NavLink 
            onClick={toggleDrawer(false)} 
            to="/blog" 
            className="text-3xl uppercase tracking-tighter font-black text-black hover:opacity-60 transition-opacity"
          >
            Blog
          </NavLink>
          <NavLink 
            onClick={toggleDrawer(false)} 
            to="/contact" 
            className="text-3xl uppercase tracking-tighter font-black text-black hover:opacity-60 transition-opacity"
          >
            Contact
          </NavLink>
          
          <button className="mt-6 bg-black text-white w-full py-5 font-black uppercase tracking-[3px] shadow-2xl active:scale-95 transition-transform">
            Get Started
          </button>
        </div>
      </Drawer>

    </nav>
  )
}
