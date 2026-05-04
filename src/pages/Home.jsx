import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import 'swiper/css'
import 'swiper/css/autoplay'
import himg1 from '../assets/Images/Home img1.png'
import himg2 from '../assets/Images/Home img2.png'
import himg3 from '../assets/Images/Home img3.png'
import pl from '../assets/Images/placeholder.png'
import pl1 from '../assets/Images/placeholder (1).png'
import pl2 from '../assets/Images/placeholder (2).png'
import Comps from '../components/Comps'
import aimg1 from '../assets/Images/aimg1.png'
import aimg2 from '../assets/Images/amg2.png'
import mg1 from '../assets/Images/Mask Group.png'
import mg2 from '../assets/Images/Mask Group (1).png'

export default function Home() {
  return (
 <div style={{ fontFamily: "'Georgia', serif", background: "#1a1a1a", color: "#e5e5e5", minHeight: "100vh" }}>
 
   
    
 
      {/* ── HERO ── */}
      <section style={{ position: "relative", height: "650px", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1400&q=80"
          alt="Dubai skyline"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.75) 40%, rgba(0,0,0,0.2))" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 60px" }}>
          <p style={{ color: "#f5c518", fontSize: "11px", letterSpacing: "4px", fontFamily: "sans-serif", marginBottom: "12px", textTransform: "uppercase" }}>Dubai's #1 Real Estate</p>
          <h1 style={{ fontSize: "52px", fontWeight: "bold", color: "#fff", lineHeight: 1.1, margin: "0 0 20px" }}>
            Welcome Home<br />
            <span style={{ color: "#f5c518" }}>To Luxury</span>
          </h1>
          <p style={{ color: "#ccc", fontSize: "14px", maxWidth: "380px", lineHeight: 1.7, marginBottom: "28px", fontFamily: "sans-serif" }}>
            Discover the finest properties in Dubai. Exclusive residences crafted for those who expect nothing but the best.
          </p>
          <div style={{ display: "flex", gap: "12px" }}>
            <button style={{ background: "#f5c518", color: "#111", border: "none", padding: "12px 28px", fontWeight: "bold", fontSize: "12px", fontFamily: "sans-serif", letterSpacing: "1px", cursor: "pointer" }}>
              EXPLORE PROPERTIES
            </button>
            <button style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.4)", padding: "12px 28px", fontSize: "12px", fontFamily: "sans-serif", letterSpacing: "1px", cursor: "pointer" }}>
              LEARN MORE
            </button>
          </div>
        </div>
 
        {/* Stats bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)", display: "flex", justifyContent: "center", gap: "60px", padding: "16px" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#f5c518", fontSize: "22px", fontWeight: "bold" }}>12+</div>
            <div style={{ color: "#aaa", fontSize: "10px", letterSpacing: "1px", fontFamily: "sans-serif" }}>YEARS EXP.</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#f5c518", fontSize: "22px", fontWeight: "bold" }}>850+</div>
            <div style={{ color: "#aaa", fontSize: "10px", letterSpacing: "1px", fontFamily: "sans-serif" }}>PROPERTIES</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#f5c518", fontSize: "22px", fontWeight: "bold" }}>95%</div>
            <div style={{ color: "#aaa", fontSize: "10px", letterSpacing: "1px", fontFamily: "sans-serif" }}>HAPPY CLIENTS</div>
          </div>
        </div>
      </section>
 
      {/* ── LATEST PROJECTS ── */}
    <div className="bg-[#252525] min-h-screen text-white font-sans py-20 px-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Верхняя навигация и заголовок */}
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-bold tracking-tight">Latest projects</h2>
          <nav className="flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-bold">
            <button className="text-[#F4BB44] transition-colors">All</button>
            <button className="text-gray-500 hover:text-white transition-colors">Building</button>
            <button className="text-gray-500 hover:text-white transition-colors">Interior</button>
            <button className="text-gray-400 border-b border-gray-600 pb-1 ml-4 hover:text-white transition-all">
              View all projects
            </button>
          </nav>
        </div>

        {/* Контейнер слайдов */}
        <div className="relative mb-16">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
          >
            <SwiperSlide>
              <div className="h-[450px] relative group cursor-pointer overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={himg1} 
                  alt="Villas" 
                  className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-10 left-8">
                  <h3 className="text-2xl font-bold">Villas</h3>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="h-[450px] bg-[#F4BB44] p-10 flex flex-col justify-between text-black rounded-3xl shadow-2xl transition-transform hover:-translate-y-1 duration-300">
                <div>
                  <h3 className="text-2xl font-bold mb-8">Dubai</h3>
                  <p className="text-[13px] leading-relaxed font-medium">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Consequat molestie integer aliquam consecteteur.
                    Faucibus vitae dui massa tellus magna m.
                  </p>
                </div>
                <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest border-b border-black w-fit pb-1 hover:gap-4 transition-all">
                  See project <span className="text-lg">→</span>
                </button>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="h-[450px] relative group cursor-pointer overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={himg2} 
                  alt="Houses" 
                  className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-10 left-8">
                  <h3 className="text-2xl font-bold">Houses</h3>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="h-[450px] relative group cursor-pointer overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src={himg3}
                  alt="Villas Interior" 
                  className="w-full h-full object-cover brightness-75 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-10 left-8">
                  <h3 className="text-2xl font-bold">Villas</h3>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

      </div>

    </div>
 
      {/* ── QUOTE SECTION ── */}
    <div className="bg-[#252525] min-h-screen text-white font-sans flex flex-col items-center pb-20 px-6">
      
      {/* Контейнер текстового контента */}
      <div className="max-w-3xl w-full mb-20">
        {/* Маленький желтый заголовок */}
        <p className="text-[#F4BB44] text-[10px] uppercase tracking-[0.3em] font-bold mb-10">
          Our expertise
        </p>

        {/* Основной заголовок в кавычках */}
        <h2 className="text-4xl font-bold leading-tight mb-12 max-w-lg">
          "The best apartment in Dubai" we will find your dream
        </h2>

        {/* Текстовые абзацы */}
        <div className="space-y-6 text-gray-400 text-[13px] leading-relaxed">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros 
            elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, 
            ut commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. 
            Nunc ut sem vitae risus tristique posuere.
          </p>
          <p>
            Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique posuere. 
            Donec dignissim sem et arcu cursus. Vivamus fermentum semper porta. Nunc diam velit, 
            adipiscing ut tristique vitae, sagittis vel odio. 
          </p>
        </div>
      </div>

      {/* Контейнер видео/изображения */}
      <div className="relative w-full max-w-6xl aspect-video group cursor-pointer overflow-hidden shadow-2xl">
        {/* Основное изображение (вид с балкона) */}
        <img 
          src={pl}
          alt="Dubai View" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Темный оверлей */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>

        {/* Кнопка Play по центру */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-[#F4BB44] rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
            {/* Иконка треугольника (Play) */}
            <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-black border-b-[8px] border-b-transparent ml-1"></div>
          </div>
        </div>
      </div>

    </div>
 
      {/* ── FEATURES ── */}
      <div className="bg-[#0f0f0f] min-h-screen text-white font-sans py-24 px-4 selection:bg-[#F4BB44] selection:text-black">
      <div className="max-w-5xl mx-auto">
        
        {/* Блок с цитатой: добавлен градиентный фон и мягкое свечение */}
        <div className="relative group mb-24">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#F4BB44] to-[#ffdb8f] rounded-lg blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
          <div className="relative border border-gray-800 bg-[#161616] p-12 md:p-20 text-center rounded-sm">
            <p className="text-xl md:text-2xl leading-relaxed text-gray-100 font-light italic">
              “Don’t limit yourself. Many people limit themselves to what they 
              think they can do. You can go as far as your mind lets you. What 
              you believe, remember, you can achieve.”
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <div className="h-[1px] w-8 bg-gray-700"></div>
              <span className="text-[#F4BB44] font-bold tracking-widest uppercase text-sm">Mary Kay Ash</span>
              <div className="h-[1px] w-8 bg-gray-700"></div>
            </div>
          </div>
        </div>

        {/* Сетка изображений: убран grayscale, добавлены насыщенность и зум */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <img 
              src={pl1} 
              alt="Interior" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110 saturate-[1.2]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
              <span className="text-[#F4BB44] font-medium tracking-widest uppercase text-xs">Premium Interior</span>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <img 
              src={pl2}
              alt="Pool" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110 saturate-[1.2]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
              <span className="text-[#F4BB44] font-medium tracking-widest uppercase text-xs">Infinity Pool</span>
            </div>
          </div>
        </div>

        {/* Двухколоночный текст: улучшена читаемость и акценты */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-[15px] leading-loose text-gray-400">
          <div className="relative pl-6 border-l border-gray-800">
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-[#F4BB44] first-letter:mr-3 first-letter:float-left">
              Sed in nisl pellentesque, eleifend erat vitae, tincidunt turpis. 
              Pellentesque augue elit, rutrum sit amet consequat vel, porta 
              quis purus. Nullam faucibus, odio eu bibendum auctor, eros 
              dolor aliquet purus, vel amet pellentesque neque elit id 
              tortor. In egestas, erat a egestas dapibus, mi augue ornare 
              lorem, nec pretium ligula purus nec lectus. Aenean a 
              scelerisque nisl. 
            </p>
            <p className="mt-6">
              Nullam pretium fermentum nunc, feugiat placerat eros rutrum eget. 
              Nullam mattis justo consequat risus.
            </p>
          </div>
          <div className="relative pr-6">
            <p>
              Vivamus non diam vel lorem efficitur mattis in gravida eros. 
              Ut ullamcorper dapibus ante, eu tincidunt nisl feugiat vel. 
              Curabitur eget lectus lectus. Pellentesque malesuada, felis 
              id accumsan interdum, nisi mi fermentum est, eu suscipit 
              dui lorem a dui.
            </p>
            <p className="mt-6 text-gray-500 border-t border-gray-800 pt-6 italic">
              "Experience the fusion of luxury and comfort in every square meter of our property."
            </p>
          </div>
        </div>

      </div>
    </div>
 
      {/* ── CONTACT CTA ── */}
  <Comps/>
 
      {/* ── USEFUL ARTICLES ── */}
     <div className="bg-[#0f0f0f] min-h-screen text-white font-sans py-24 px-10 selection:bg-[#F4BB44] selection:text-black">
  <div className="max-w-6xl mx-auto">
    
    {/* SECTION 1: Useful articles - Добавлена глубина и сочность */}
    <div className="flex justify-between items-center mb-16">
      <h2 className="text-4xl font-bold tracking-tight">Useful articles</h2>
      <a href="#" className="text-[10px] text-gray-400 uppercase tracking-[0.3em] flex items-center gap-3 hover:text-[#F4BB44] transition-all group">
        View all articles <span className="text-xl group-hover:translate-x-1 transition-transform">›</span>
      </a>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-40">
      {/* Article 1 */}
      <div className="relative h-[420px] group cursor-pointer overflow-hidden rounded-xl shadow-2xl">
        <img src={aimg1} alt="Pool" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 saturate-[1.1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
        <div className="absolute bottom-10 left-8 pr-8">
          <h3 className="text-2xl font-bold leading-tight group-hover:text-[#F4BB44] transition-colors">Discover Architecture</h3>
        </div>
      </div>

      {/* Article 2 (Center - Glass Card) */}
      <div className="relative h-[420px] p-10 flex flex-col justify-between rounded-xl border border-gray-800 bg-[#161616] hover:border-[#F4BB44]/50 transition-all duration-500 group">
        <div className="absolute -inset-0.5 bg-[#F4BB44] rounded-xl blur opacity-0 group-hover:opacity-5 transition duration-500"></div>
        <div className="relative">
          <p className="text-[10px] text-[#F4BB44] uppercase tracking-widest mb-8 font-bold">Jan 20, 2022</p>
          <h3 className="text-2xl font-bold mb-6 group-hover:text-white transition-colors">Discover Architecture</h3>
          <p className="text-gray-400 text-[15px] leading-loose">
            Projects for many large domestic and foreign corporations, enterprises in many areas.
          </p>
        </div>
        <a href="#" className="relative text-[#F4BB44] text-[11px] font-black uppercase tracking-[0.2em] border-b-2 border-[#F4BB44] w-fit pb-1 hover:pb-2 transition-all">
          Learn more
        </a>
      </div>

      {/* Article 3 */}
      <div className="relative h-[420px] group cursor-pointer overflow-hidden rounded-xl shadow-2xl">
        <img src={aimg2} alt="Architecture" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 saturate-[1.1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
        <div className="absolute bottom-10 left-8 pr-8">
          <h3 className="text-2xl font-bold leading-tight group-hover:text-[#F4BB44] transition-colors">Discover Architecture</h3>
        </div>
      </div>
    </div>

    {/* SECTION 2: Testimonials - Исправлены фото и добавлен лоск */}
    <div className="relative flex justify-center gap-10 mb-20">
      
      {/* Center Quote 1: Paul */}
      <div className="min-w-[480px] group">
        <div className="flex flex-col items-center">
          {/* Фото теперь ПОЛНОЕ и сверху */}
          <div className="relative z-20 mb-[-40px]">
            <div className="absolute -inset-1 bg-[#F4BB44] rounded-full blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
            <img src={mg1} alt="Paul" className="relative w-24 h-24 rounded-full border-4 border-[#0f0f0f] object-cover shadow-2xl scale-100 group-hover:scale-110 transition-transform duration-500" />
          </div>
          
          <div className="w-full border border-gray-800 bg-[#161616] p-12 pt-16 rounded-2xl relative transition-all duration-500 group-hover:bg-[#1a1a1a]">
            <span className="absolute left-6 top-10 text-[#F4BB44] text-6xl font-serif opacity-10">“</span>
            <div className="text-center">
              <h4 className="text-2xl font-bold mb-1 group-hover:text-[#F4BB44] transition-colors">Paul</h4>
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-8 font-bold">Owner in Apple Inc.</p>
              <p className="text-gray-400 text-[15px] leading-loose italic">
                “Projects for many large domestic and foreign corporations, enterprises in many areas such as finance, banking, F&B, education.”
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Center Quote 2: Robert */}
      <div className="min-w-[480px] group">
        <div className="flex flex-col items-center">
          <div className="relative z-20 mb-[-40px]">
            <div className="absolute -inset-1 bg-[#F4BB44] rounded-full blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
            <img src={mg2} alt="Robert" className="relative w-24 h-24 rounded-full border-4 border-[#0f0f0f] object-cover shadow-2xl scale-100 group-hover:scale-110 transition-transform duration-500" />
          </div>
          
          <div className="w-full border border-gray-800 bg-[#161616] p-12 pt-16 rounded-2xl relative transition-all duration-500 group-hover:bg-[#1a1a1a]">
            <span className="absolute left-6 top-10 text-[#F4BB44] text-6xl font-serif opacity-10">“</span>
            <div className="text-center">
              <h4 className="text-2xl font-bold mb-1 group-hover:text-[#F4BB44] transition-colors">Robert</h4>
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-8 font-bold">Founder in Apple Inc.</p>
              <p className="text-gray-400 text-[15px] leading-loose italic">
                “Founded in 2007, Sparch is specialized in providing innovative services such as interior design, brand identity, and marketing.”
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>

    {/* Pagination Dots - Современные */}
    <div className="flex justify-center items-center gap-4">
      <div className="w-1.5 h-1.5 bg-gray-800 rounded-full hover:bg-gray-600 cursor-pointer transition-colors"></div>
      <div className="w-1.5 h-1.5 bg-gray-800 rounded-full hover:bg-gray-600 cursor-pointer transition-colors"></div>
      <div className="w-12 h-1 bg-[#F4BB44] rounded-full shadow-[0_0_10px_rgba(244,187,68,0.3)]"></div>
      <div className="w-1.5 h-1.5 bg-gray-800 rounded-full hover:bg-gray-600 cursor-pointer transition-colors"></div>
    </div>

  </div>
</div>
      {/* ── FAQ ── */}
      <div className="bg-[#252525] min-h-screen text-white font-sans py-20 px-10">
      <div className="max-w-5xl mx-auto">
        
        {/* Заголовок FAQ */}
        <h2 className="text-5xl font-bold mb-16 tracking-tight">FAQ</h2>

        <div className="border-t border-gray-700">
          
          {/* ПУНКТ 1: Сделан открытым по умолчанию (defaultExpanded) */}
          <Accordion 
            defaultExpanded
            sx={{
              backgroundColor: 'transparent',
              color: 'white',
              boxShadow: 'none',
              borderBottom: '1px solid #374151', // border-gray-700
              borderRadius: '0 !important',
              '&:before': { display: 'none' }, // Убираем стандартную линию MUI
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#6b7280', fontSize: '18px' }} />}
              sx={{ padding: '24px 0', '& .MuiAccordionSummary-content': { margin: 0 } }}
            >
              <h3 className="text-[15px] font-medium hover:text-[#F4BB44] transition-colors">
                The largest and oldest Quotations Page on the Web with about 30 categories
              </h3>
            </AccordionSummary>
            <AccordionDetails sx={{ padding: '0 80px 32px 0' }}>
              <p className="text-[13px] leading-[1.8] text-gray-400">
                Sed in nisl pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet consequat vel, porta quis purus. 
                Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, vel amet pellentesque neque elit id tortor. In egestas, erat a egestas 
                dapibus, mi augue ornare lorem, nec pretium ligula purus nec lectus. Aenean a scelerisque nisl.
              </p>
            </AccordionDetails>
          </Accordion>

          {/* ПУНКТ 2 */}
          <Accordion 
            sx={{
              backgroundColor: 'transparent',
              color: 'white',
              boxShadow: 'none',
              borderBottom: '1px solid #374151',
              borderRadius: '0 !important',
              '&:before': { display: 'none' },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#6b7280', fontSize: '18px' }} />}
              sx={{ padding: '20px 0', '& .MuiAccordionSummary-content': { margin: 0 } }}
            >
              <h3 className="text-[15px] font-medium hover:text-[#F4BB44] transition-colors">
                A huge collection of inspirational quotes, thoughts of greatest minds in history
              </h3>
            </AccordionSummary>
            <AccordionDetails sx={{ padding: '0 80px 32px 0' }}>
              <p className="text-[13px] leading-[1.8] text-gray-400">
                Дополнительный текст для второго пункта FAQ.
              </p>
            </AccordionDetails>
          </Accordion>

          {/* ПУНКТ 3 */}
          <Accordion 
            sx={{
              backgroundColor: 'transparent',
              color: 'white',
              boxShadow: 'none',
              borderBottom: '1px solid #374151',
              borderRadius: '0 !important',
              '&:before': { display: 'none' },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#6b7280', fontSize: '18px' }} />}
              sx={{ padding: '20px 0', '& .MuiAccordionSummary-content': { margin: 0 } }}
            >
              <h3 className="text-[15px] font-medium hover:text-[#F4BB44] transition-colors">
                Quotations from the great works of literature
              </h3>
            </AccordionSummary>
            <AccordionDetails sx={{ padding: '0 80px 32px 0' }}>
              <p className="text-[13px] leading-[1.8] text-gray-400">
                Текст для третьего пункта.
              </p>
            </AccordionDetails>
          </Accordion>

          {/* ПУНКТ 4 */}
          <Accordion 
            sx={{
              backgroundColor: 'transparent',
              color: 'white',
              boxShadow: 'none',
              borderBottom: '1px solid #374151',
              borderRadius: '0 !important',
              '&:before': { display: 'none' },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#6b7280', fontSize: '18px' }} />}
              sx={{ padding: '20px 0', '& .MuiAccordionSummary-content': { margin: 0 } }}
            >
              <h3 className="text-[15px] font-medium hover:text-[#F4BB44] transition-colors">
                Read quotes and sayings from famous people in history
              </h3>
            </AccordionSummary>
            <AccordionDetails sx={{ padding: '0 80px 32px 0' }}>
              <p className="text-[13px] leading-[1.8] text-gray-400">
                Текст для четвертого пункта.
              </p>
            </AccordionDetails>
          </Accordion>

          {/* ПУНКТ 5 */}
          <Accordion 
            sx={{
              backgroundColor: 'transparent',
              color: 'white',
              boxShadow: 'none',
              borderBottom: '1px solid #374151',
              borderRadius: '0 !important',
              '&:before': { display: 'none' },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: '#6b7280', fontSize: '18px' }} />}
              sx={{ padding: '20px 0', '& .MuiAccordionSummary-content': { margin: 0 } }}
            >
              <h3 className="text-[15px] font-medium hover:text-[#F4BB44] transition-colors">
                Collected quotes from Albert Einstein
              </h3>
            </AccordionSummary>
            <AccordionDetails sx={{ padding: '0 80px 32px 0' }}>
              <p className="text-[13px] leading-[1.8] text-gray-400">
                Текст для пятого пункта.
              </p>
            </AccordionDetails>
          </Accordion>

        </div>
      </div>
    </div>
  
    </div>
  )
}
