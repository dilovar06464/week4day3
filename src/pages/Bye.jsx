import React from 'react'
import img1 from '../assets/Images/bye1.png'
import img2 from '../assets/Images/bye2.png'
import img3 from '../assets/Images/bye3.png'
import img4 from '../assets/Images/bye4.png'
import img5 from '../assets/Images/bye5.png'
import bimg1 from '../assets/Images/bye img1.png'
import bimg2 from  '../assets/Images/bye img2.png'
import Comps from '../components/Comps'

export default function Bye() {
  return (
   <div className="bg-[#252525] min-h-screen text-white font-sans overflow-x-hidden">
      {/* HEADER / HERO SECTION */}
      <div className="relative h-[600px] w-full">
        <img 
          src={img1} 
          alt="Interior" 
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
       

        {/* Заголовок на Hero */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-full max-w-5xl px-10">
          <p className="text-[#F4BB44] text-xs font-bold uppercase mb-2">Rent</p>
          <h1 className="text-5xl font-bold leading-tight">
            Furnished Apartments <br />
            <span className="text-[#F4BB44]">in Dubai</span>
          </h1>
        </div>
      </div>

      {/* BREADCRUMBS */}
      <div className="max-w-5xl mx-auto px-10 py-6 border-b border-gray-800 text-[10px] text-gray-500 uppercase tracking-widest">
        Main / Apartments / <span className="text-white">Furnished Apartments in Dubai</span>
      </div>

      {/* CONTENT AREA */}
      <div className="max-w-3xl mx-auto px-10 py-20">
        
        {/* Первый блок текста */}
        <div className="space-y-8 mb-20 text-[14px] text-gray-400 leading-relaxed">
          <p>
            The response is intrinsic to our ability to learn from mistakes, but it doesn't fail to add tension, 
            because it is part of the human experience system. In other words, what keeps us alert can also be flat 
            and keep us on edge. In fact, it can trigger and rewarding.
          </p>
          <p>
            One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. 
            The same is true as we experience the emotional sensation of stress from our first instances of 
            social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially 
            stressful situations of all kinds, including the most common of all.
          </p>
          <p>
            The response is intrinsic to our ability to learn from mistakes, but it doesn't fail to add tension, 
            because it is part of the human experience system. In other words, what keeps us alert can also be flat 
            and keep us on edge. In fact, it can trigger and rewarding.
          </p>
          <p>
            One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. 
            The same is true as we experience the emotional sensation of stress from our first instances of 
            social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially 
            stressful situations of all kinds, including the most common of all.
          </p>
        </div>

        {/* Центральное изображение */}
        <div className="w-full max-w-4xl mx-auto mb-20">
          <img 
            src={img2} 
            alt="Burj Al Arab" 
            className="w-full h-auto shadow-2xl rounded-lg hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Второй блок текста с заголовком */}
        <div className="space-y-8 text-[14px] text-gray-400 leading-relaxed">
          <h2 className="text-white text-xl font-bold mb-6">Methods for Everyone</h2>
          <p>
            Everything along the way, was born from the fact her: every pebble, ant, stick, leaf, blade of grass, 
            and crack in the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken. 
            Everything was interesting to her. She knew nothing, I knew everything... been there, done that. 
            She was in the moment, I was in the past. She was mindful, I was mindless.
          </p>
          <p>
            One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. 
            The same is true as we experience the emotional sensation of stress from our first instances of 
            social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially 
            stressful situations of all kinds, including the most common of all, making mistakes.
          </p>
        </div>

      </div>
       <div className="bg-[#252525] min-h-screen text-white font-sans py-20 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Блок с цитатой */}
        <div className="border border-[#F4BB44] p-12 mb-20 relative max-w-2xl mx-auto">
          <div className="text-[#F4BB44] text-4xl font-serif absolute top-8 left-8">“</div>
          <div className="pl-12">
            <p className="text-lg italic leading-relaxed mb-6">
              Our greatest weakness lies in giving up. The most certain way to succeed is always to try just one more time. emotional sensation of stress from our firs
            </p>
            <p className="font-bold text-sm">Paul</p>
            <p className="text-gray-500 text-xs">Owner in Paul</p>
          </div>
        </div>

        {/* Сетка изображений */}
        <div className="grid grid-cols-2 gap-4 mb-20">
          <div className="space-y-4">
            <img src={img3} alt="Dubai 1" className="w-full h-65 object-cover hover:grayscale hover:scale-105 transition-all duration-300 rounded-lg shadow-lg" />
            <img src={img4} alt="Dubai 2" className="w-full h-65 object-cover hover:grayscale hover:scale-105 transition-all duration-300 rounded-lg shadow-lg" />
          </div>
          <div>
            <img src={img5} alt="Dubai 3" className="w-full h-full object-cover hover:grayscale hover:scale-105 transition-all duration-300 rounded-lg shadow-lg" />
          </div>
        </div>

        {/* Статистика */}
        <div className="flex justify-around mb-24 border-b border-gray-800 pb-12">
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold text-[#F4BB44]">20</span>
            <span className="text-[10px] uppercase leading-tight text-gray-400">Years<br/>Working</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold text-[#F4BB44]">7</span>
            <span className="text-[10px] uppercase leading-tight text-gray-400">Talented<br/>Managers</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold text-[#F4BB44]">100<sup className="text-sm">+</sup></span>
            <span className="text-[10px] uppercase leading-tight text-gray-400">Completed<br/>Projects</span>
          </div>
        </div>

        {/* Текстовый контент */}
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold mb-6">Challenge</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-12">
            To and from, fascinated her: every pebble, ant, stick, leaf, blade of grass, and crack in the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken. Everything was interesting to her. She knew nothing, I knew everything... been there, done that. She was in the moment, I was in the past. She was mindful, I was mindless.
          </p>

          <h3 className="text-lg font-bold mb-6">Everything along the way</h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-12">
            One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all, making mistakes.
          </p>

          <div className="border-t border-gray-800 pt-12 space-y-6">
            <div className="flex gap-4 items-start">
              <span className="text-[#F4BB44]">•</span>
              <p className="text-gray-500 text-xs leading-relaxed">Everything along the way, to and from, fascinated her: every pebble, ant, stick, leaf, blade of grass, and crack in the sidewalk was something to be picked up, looked at, tasted, smelled, and shaken.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-[#F4BB44]">•</span>
              <p className="text-gray-500 text-xs leading-relaxed">Everything was interesting to her. She knew nothing, I knew everything... been there, done that. She was in the moment, I was in the past. She was mindful, I was mindless.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-[#F4BB44]">•</span>
              <p className="text-gray-500 text-xs leading-relaxed">One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-[#F4BB44]">•</span>
              <p className="text-gray-500 text-xs leading-relaxed">We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all, making mistakes.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
   

   <Comps/>

       <div className="bg-[#1a1a1a] min-h-screen text-white font-sans p-10 pt-[100px]">
      <div className="max-w-5xl mx-auto">
        
        {/* ТАБЛИЦА СРАВНЕНИЯ */}
        <div className="mb-32 overflow-hidden rounded-sm">
          {/* Шапка таблицы */}
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#F4BB44] text-black text-[10px] font-bold uppercase tracking-wider py-4 px-6">
            <div>Included in the package</div>
            <div className="text-center border-l border-black/10">Complete management</div>
            <div className="text-center border-l border-black/10">Rental control</div>
          </div>

          {/* Строки (прописаны вручную без циклов) */}
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#222222] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Real estate advertising</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#2a2a2a] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Search for tenants</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#222222] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Conclusion of a lease agreement</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#2a2a2a] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Getting paid</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#222222] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Key handover</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#2a2a2a] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Payment processing</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#222222] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Dealing with repair requests</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#2a2a2a] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">DEWA connection (electricity/water)</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#222222] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Registration of the rental agreement (Ejari)</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#2a2a2a] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Deposit administrator</div>
            <div className="text-center text-[#F4BB44]">✓</div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#222222] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Detailed inspection of the object</div>
            <div className="text-center"></div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#2a2a2a] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Property preparation before arrival</div>
            <div className="text-center"></div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#222222] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Reporting</div>
            <div className="text-center"></div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#2a2a2a] py-3 px-6 text-[12px] border-b border-[#1a1a1a]">
            <div className="text-gray-300">Repair Request Management</div>
            <div className="text-center"></div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
          <div className="grid grid-cols-[2fr_1fr_1fr] bg-[#222222] py-3 px-6 text-[12px]">
            <div className="text-gray-300">Repair management</div>
            <div className="text-center"></div>
            <div className="text-center text-[#F4BB44]">✓</div>
          </div>
        </div>

        {/* СЕКЦИЯ "WE WILL ALSO PROPOSE" */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-bold">We will also propose</h2>
          <a href="#" className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-2">
            View all services <span className="text-[#F4BB44]">→</span>
          </a>
        </div>

        {/* Сетка карточек */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Карточка 1 */}
          <div className="relative h-[300px] overflow-hidden group">
            <img 
              src={bimg2} 
              alt="Dubai" 
              className="w-full h-full object-cover brightness-50"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="text-xl font-bold leading-tight">Mortgage Registration</h3>
            </div>
          </div>

          {/* Карточка 2 (Желтая) */}
          <div className="bg-[#F4BB44] h-[300px] p-8 flex flex-col justify-between text-black">
            <div>
              <h3 className="text-xl font-bold mb-4">Mortgage Registration</h3>
              <p className="text-[12px] leading-relaxed font-medium">
                A person applying for a mortgage in the United Arab Emirates must meet the following requirements.
              </p>
            </div>
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
              Learn more <span className="text-lg">›</span>
            </a>
          </div>

          {/* Карточка 3 */}
          <div className="relative h-[300px] overflow-hidden group">
            <img 
              src={bimg1}
              alt="Dubai balcony" 
              className="w-full h-full object-cover brightness-50"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <h3 className="text-xl font-bold leading-tight">Mortgage Registration</h3>
            </div>
          </div>

        </div>

      </div>
    </div>
    </div>
  )
}
