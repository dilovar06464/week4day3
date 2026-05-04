import React from 'react'
import map from '../assets/Images/1920x768.png'

export default function Contact() {
  return (
     <div className="bg-[#252525] min-h-screen text-white font-sans overflow-x-hidden">
      
      {/* Заголовок секции */}
      <div className="max-w-6xl mx-auto px-4 pt-16 pb-12">
        <h1 className="text-4xl font-bold tracking-tight">Contact</h1>
      </div>

      {/* Секция с картой */}
      <div className="relative w-[1430px] h-[500px] bg-gray-300  ml-[50px] ">
        {/* Фоновое изображение карты */}
        <img 
          src={map} 
          alt="Map of Dubai" 
          className="w-full h-full object-cover"
        />
        
        {/* Информационная карточка поверх карты */}
        <div className="absolute top-1/2 left-20 -translate-y-1/2 bg-[#2d2d2d] p-12 w-[450px] shadow-2xl border border-gray-700/50">
          <h2 className="text-[#F4BB44] text-xl font-bold mb-6">Dubai, <span className="text-white">UAE</span></h2>
          
          <div className="space-y-6 text-sm text-gray-300">
            <p className="leading-relaxed">
              269 Seventh Ave, 20th Floor, New House Building,<br /> 
              Dubai, VIC 10001, UAE.
            </p>
            
            <p className="text-2xl font-bold text-white mt-8 mb-8">
              +99 (0) 344 956 4050
            </p>

            <div className="space-y-2">
              <p><span className="text-gray-500 mr-2 uppercase text-[10px] font-bold">Email:</span> info@realty.ae</p>
              <p><span className="text-gray-500 mr-2 uppercase text-[10px] font-bold">Follow us:</span> Facebook / Instagram / LinkedIn</p>
              <p><span className="text-gray-500 mr-2 uppercase text-[10px] font-bold">Work Hours:</span> Monday - Friday / 09:00 - 18:00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Секция формы обратной связи */}
      <div className="max-w-6xl mx-auto px-4 py-24">
        <div className="max-w-3xl">
          <h3 className="text-[#F4BB44] text-xl font-bold mb-8 leading-tight">
            Be in touch<br />with us
          </h3>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input 
                type="text" 
                placeholder="Name" 
                className="bg-transparent border border-gray-700 p-3 text-sm focus:outline-none focus:border-[#F4BB44] transition-colors"
              />
              <input 
                type="email" 
                placeholder="Email *" 
                className="bg-transparent border border-gray-700 p-3 text-sm focus:outline-none focus:border-[#F4BB44] transition-colors"
              />
              <input 
                type="text" 
                placeholder="Subject" 
                className="bg-transparent border border-gray-700 p-3 text-sm focus:outline-none focus:border-[#F4BB44] transition-colors"
              />
            </div>
            
            <textarea 
              placeholder="Message *" 
              rows="6"
              className="w-full bg-transparent border border-gray-700 p-4 text-sm focus:outline-none focus:border-[#F4BB44] transition-colors"
            ></textarea>

            <div className="pt-4">
              <button 
                type="button" 
                className="bg-[#F4BB44] text-black font-bold text-xs uppercase px-12 py-4 hover:bg-yellow-500 transition-all tracking-widest"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  )
}
