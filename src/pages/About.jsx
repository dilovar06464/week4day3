import React from 'react'
import image1 from '../assets/Images/About1.png'
import image2 from '../assets/Images/Group 155.png'
import image3 from '../assets/Images/Group 155 (1).png'
import image4 from '../assets/Images/Group 155 (2).png'
import img401 from '../assets/Images/426x386.png'
import img402 from '../assets/Images/426x581.png'
import img403 from '../assets/Images/426x581 (1).png'
import img404 from '../assets/Images/426x581 (2).png'
import img405 from '../assets/Images/426x581 (3).png'
import img406 from '../assets/Images/426x581 (4).png'
import img407 from '../assets/Images/426x581 (5).png'
import img408 from '../assets/Images/426x581 (6).png'
import Comps from '../components/Comps'

export default function About() {
  return (
 <div className="bg-[#252525] min-h-screen text-white font-sans">
      
      {/* Секция Hero с фоновым изображением */}
      <div className="relative h-[600px] w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Фоновое изображение города */}
        <img 
          src={image1} 
          alt="Dubai Skyline" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[40%]"
        />
        {/* Затемняющий градиент */}
        <div className="absolute inset-0"></div>
        
        {/* Текст в центре Hero */}
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold tracking-wide">
            Apartments <br />
            <span className="text-[#F4BB44]">in Dubai</span>
          </h1>
        </div>
      </div>

      {/* Заголовок категории */}
      <div className="py-20 text-center">
        <h2 className="text-3xl font-bold">
          All Apartments <br />
          Category
        </h2>
      </div>

      {/* Сетка категорий */}
      <div className="max-w-6xl mx-auto px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Карта 1: Townhous (с желтой рамкой) */}
          <div className="relative group cursor-pointer border-2 border-[#F4BB44] h-[350px]">
            <img 
              src={image2} 
              alt="Townhous" 
              className="w-full h-full object-cover group-hover:grayscale transition-all"
            />
            <div className="absolute inset-0"></div>
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <h3 className="text-xl font-bold">Townhous</h3>
              <span className="text-[#F4BB44] text-xs font-bold border-b border-[#F4BB44] pb-1 cursor-pointer">LEARN MORE</span>
            </div>
          </div>

          {/* Карта 2: Villa */}
          <div className="relative group cursor-pointer h-[350px]">
            <img 
              src={image3} 
              alt="Villa" 
              className="w-full h-full object-cover group-hover:grayscale transition-all"
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <h3 className="text-xl font-bold">Villa</h3>
              <span className="text-white text-[10px] font-bold border-b border-white/50 pb-1">LEARN MORE</span>
            </div>
          </div>

          {/* Карта 3: Commercial */}
          <div className="relative group cursor-pointer h-[350px]">
            <img 
              src={image4} 
              alt="Commercial" 
              className="w-full h-full object-cover group-hover:grayscale transition-all"
            />
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
              <h3 className="text-xl font-bold">Commercial</h3>
              <span className="text-white text-[10px] font-bold border-b border-white/50 pb-1">LEARN MORE</span>
            </div>
          </div>

          {/* Карта 4: Текстовый блок Apartments */}
          <div className="bg-[#F4BB44] h-[350px] p-8 flex flex-col justify-between text-black">
            <div>
              <h3 className="text-2xl font-bold mb-6">Apartments</h3>
              <p className="text-[11px] leading-relaxed font-medium">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                Consequat molestie integer aliquam consecteteur. 
                Faucibus vitae dui massa tellus magna m.
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold border-b border-black pb-1 cursor-pointer flex items-center justify-end gap-2">
                LEARN MORE <span className="text-lg">›</span>
              </span>
            </div>
          </div>

        </div>

        {/* Пагинация (точки) */}
        <div className="flex justify-center gap-2 mt-12">
          <div className="w-2 h-2 rounded-full bg-gray-600"></div>
          <div className="w-2 h-2 rounded-full bg-[#F4BB44]"></div>
          <div className="w-2 h-2 rounded-full bg-gray-600"></div>
        </div>
      </div>
      <div className="bg-[#252525] min-h-screen text-white font-sans p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Заголовок секции */}
        <h2 className="text-3xl font-bold text-center mb-12">Best Offers</h2>

        {/* Сетка карточек (4 колонки) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          
          {/* КАРТОЧКА 1 */}
          <div className="flex flex-col h-full group cursor-pointer">
            <div className="h-64 overflow-hidden">
              <img src={img401} alt="Offer" className="w-full h-full object-cover group-hover:grayscale transition-all duration-500" />
            </div>
            <div className="bg-[#2d2d2d] p-6 flex-grow border-t border-transparent group-hover:border-[#F4BB44] transition-colors">
              <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Apartments</p>
              <h3 className="text-lg font-bold mb-3">Arabian Ranches</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6">In Dubai, the first statistics on transactions related to real estate for the first quarter has been published.</p>
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest border-b border-white pb-1">Learn More</a>
            </div>
          </div>

          {/* КАРТОЧКА 2 (Акцентная - Желтая) */}
          <div className="flex flex-col h-full group cursor-pointer">
            <div className="h-64 overflow-hidden">
              <img src={img402} alt="Offer" className="w-full h-full object-cover group-hover:grayscale transition-all duration-500" />
            </div>
            <div className="bg-[#F4BB44] p-6 flex-grow text-black">
              <p className="text-[10px] font-bold uppercase mb-2">Villa</p>
              <h3 className="text-lg font-bold mb-3">Desert Villa Special</h3>
              <p className="text-sm leading-relaxed mb-6 font-medium">In Dubai, the first statistics on transactions related to real estate for the first quarter has been published.</p>
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1">Learn More</a>
            </div>
          </div>

          {/* КАРТОЧКА 3 */}
          <div className="flex flex-col h-full group cursor-pointer">
            <div className="h-64 overflow-hidden">
              <img src={img403} alt="Offer" className="w-full h-full object-cover group-hover:grayscale transition-all duration-500" />
            </div>
            <div className="bg-[#2d2d2d] p-6 flex-grow border-t border-transparent group-hover:border-[#F4BB44] transition-colors">
              <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Apartments</p>
              <h3 className="text-lg font-bold mb-3">Arabian Ranches</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6">In Dubai, the first statistics on transactions related to real estate for the first quarter has been published.</p>
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest border-b border-white pb-1">Learn More</a>
            </div>
          </div>

          {/* КАРТОЧКА 4 */}
          <div className="flex flex-col h-full group cursor-pointer">
            <div className="h-64 overflow-hidden">
              <img src={img404} alt="Offer" className="w-full h-full object-cover group-hover:grayscale transition-all duration-500" />
            </div>
            <div className="bg-[#2d2d2d] p-6 flex-grow border-t border-transparent group-hover:border-[#F4BB44] transition-colors">
              <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Apartments</p>
              <h3 className="text-lg font-bold mb-3">Arabian Ranches</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6">In Dubai, the first statistics on transactions related to real estate for the first quarter has been published.</p>
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest border-b border-white pb-1">Learn More</a>
            </div>
          </div>

          {/* КАРТОЧКА 5 */}
          <div className="flex flex-col h-full group cursor-pointer">
            <div className="h-64 overflow-hidden">
              <img src={img405} alt="Offer" className="w-full h-full object-cover group-hover:grayscale transition-all duration-500" />
            </div>
            <div className="bg-[#2d2d2d] p-6 flex-grow border-t border-transparent group-hover:border-[#F4BB44] transition-colors">
              <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Apartments</p>
              <h3 className="text-lg font-bold mb-3">Arabian Ranches</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6">In Dubai, the first statistics on transactions related to real estate for the first quarter has been published.</p>
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest border-b border-white pb-1">Learn More</a>
            </div>
          </div>

          {/* КАРТОЧКА 6 */}
          <div className="flex flex-col h-full group cursor-pointer">
            <div className="h-64 overflow-hidden">
              <img src={img406} alt="Offer" className="w-full h-full object-cover group-hover:grayscale transition-all duration-500" />
            </div>
            <div className="bg-[#2d2d2d] p-6 flex-grow border-t border-transparent group-hover:border-[#F4BB44] transition-colors">
              <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Apartments</p>
              <h3 className="text-lg font-bold mb-3">Arabian Ranches</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6">In Dubai, the first statistics on transactions related to real estate for the first quarter has been published.</p>
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest border-b border-white pb-1">Learn More</a>
            </div>
          </div>

          {/* КАРТОЧКА 7 */}
          <div className="flex flex-col h-full group cursor-pointer">
            <div className="h-64 overflow-hidden">
              <img src={img407} alt="Offer" className="w-full h-full object-cover group-hover:grayscale transition-all duration-500" />
            </div>
            <div className="bg-[#2d2d2d] p-6 flex-grow border-t border-transparent group-hover:border-[#F4BB44] transition-colors">
              <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Apartments</p>
              <h3 className="text-lg font-bold mb-3">Arabian Ranches</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6">In Dubai, the first statistics on transactions related to real estate for the first quarter has been published.</p>
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest border-b border-white pb-1">Learn More</a>
            </div>
          </div>

          {/* КАРТОЧКА 8 */}
          <div className="flex flex-col h-full group cursor-pointer">
            <div className="h-64 overflow-hidden">
              <img src={img408} alt="Offer" className="w-full h-full object-cover group-hover:grayscale transition-all duration-500" />
            </div>
            <div className="bg-[#2d2d2d] p-6 flex-grow border-t border-transparent group-hover:border-[#F4BB44] transition-colors">
              <p className="text-[10px] text-gray-500 uppercase font-bold mb-2">Apartments</p>
              <h3 className="text-lg font-bold mb-3">Arabian Ranches</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-6">In Dubai, the first statistics on transactions related to real estate for the first quarter has been published.</p>
              <a href="#" className="text-[10px] font-bold uppercase tracking-widest border-b border-white pb-1">Learn More</a>
            </div>
          </div>

        </div>

        {/* Пагинация внизу */}
        <div className="flex justify-center items-center gap-4">
          <div className="w-2 h-2 bg-[#F4BB44]"></div>
          <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-gray-600 rounded-full"></div>
        </div>

      </div>
    </div>
     <div className="bg-zinc-800 w-full" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
 
      {/* ── Text Section ── */}
      <div className="max-w-3xl mx-auto px-8 py-14">
 
        <h1 className="text-white font-bold mb-6" style={{ fontSize: "36px", letterSpacing: "-0.5px" }}>
          Apartments
        </h1>
 
        <p className="text-gray-400 mb-10" style={{ fontSize: "13px", lineHeight: "1.75", maxWidth: "500px" }}>
          To and from, fascinated her: every pebble, ant, stick, leaf, blade of grass, and crack in the sidewalk was
          something to be picked up, looked at, tasted, smelled, and shaken. Everything was interesting to her. She knew
          nothing. I knew everything...been there, done that. She was in the moment, I was in the past. She was mindful.
          I was mindless.
        </p>
 
        <h2 className="text-white font-semibold mb-5" style={{ fontSize: "18px" }}>
          Everything along the way
        </h2>
 
        <p className="text-gray-400" style={{ fontSize: "13px", lineHeight: "1.75", maxWidth: "500px" }}>
          One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is
          true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule.
          We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the
          most common of all: making mistakes.
        </p>
 
      </div>
 
      {/* ── Contact Section ── */}
      <Comps/>
 
    </div>
    </div>
  )
}
