import React from 'react'

export default function Footer() {
  return (
   <footer className="bg-[#252525] text-white font-sans text-[12px]">
  <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
    
    {/* Логотип */}
    <div className="mb-10 md:mb-12 flex justify-center md:justify-start">
      <div className="flex items-center gap-1">
        <div className="border-l-2 border-[#F4BB44] h-6 pl-2">
          <span className="text-xl font-bold tracking-tight uppercase">DubaiRealty</span>
          <p className="text-[8px] text-gray-400 leading-none tracking-[0.2em] uppercase">Real Estate</p>
        </div>
      </div>
    </div>

    {/* Сетка ссылок: 1 колонка на мобилках, 3 на планшетах, 5 на десктопе */}
    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-8 mb-16 md:mb-20 text-center md:text-left">
      
      {/* Buy */}
      <div className="flex flex-col gap-4">
        <h4 className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Buy</h4>
        <div className="flex flex-col gap-2">
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Apartment in Dubai</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">House in Dubai</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Apartments in Dubai</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Loft in Dubai</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Penthouse in Dubai</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Villa in Dubai</a>
        </div>
      </div>

      {/* Services */}
      <div className="flex flex-col gap-4">
        <h4 className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Services</h4>
        <div className="flex flex-col gap-2">
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Property management</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Sell property in Dubai</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Rent property in Dubai</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Investment in Dubai</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Real estate for crypto</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Moving to Dubai, UAE</a>
        </div>
      </div>

      {/* Information */}
      <div className="flex flex-col gap-4">
        <h4 className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Information</h4>
        <div className="flex flex-col gap-2">
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Video</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Podcasts</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Laws</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Questions and answers</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Books</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Articles</a>
        </div>
      </div>

      {/* About company */}
      <div className="flex flex-col gap-4">
        <h4 className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">About company</h4>
        <div className="flex flex-col gap-2">
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Jobs</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Story</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Licenses</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Why are we</a>
          <a href="#" className="hover:text-[#F4BB44] transition-colors">Real estate agency</a>
        </div>
      </div>

      {/* Contact */}
      <div className="flex flex-col gap-6 sm:col-span-3 lg:col-span-1 items-center lg:items-start mt-4 lg:mt-0">
        <div className="flex flex-col gap-2">
          <h4 className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Contact</h4>
          <p className="leading-tight">964 Worthington Drive<br/>Dubai, UAE</p>
          <a href="mailto:dubairealty@mail.com" className="hover:text-[#F4BB44] font-medium transition-colors">dubairealty@mail.com</a>
        </div>
        <button className="w-full max-w-[240px] bg-[#F4BB44] text-black font-black uppercase text-[10px] tracking-widest py-4 px-6 hover:bg-white transition-all active:scale-95">
          Book a consultation
        </button>
      </div>

    </div>

    {/* Нижняя полоса */}
    <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-[10px] tracking-wider">
      <p className="order-2 md:order-1">COPYRIGHT © 2022 DUBAI REALTY</p>
      <div className="flex flex-wrap justify-center gap-6 md:gap-8 order-1 md:order-2">
        <a href="#" className="hover:text-white uppercase transition-colors">Facebook</a>
        <a href="#" className="hover:text-white uppercase transition-colors">Twitter</a>
        <a href="#" className="hover:text-white uppercase transition-colors">Youtube</a>
        <a href="#" className="hover:text-white uppercase transition-colors">Instagram</a>
        <a href="#" className="hover:text-white uppercase transition-colors">LinkedIn</a>
      </div>
    </div>

  </div>
</footer>
  )
}
