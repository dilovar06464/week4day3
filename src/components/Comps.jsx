import React from 'react'

export default function Comps() {
  return (
    <div
           className="relative w-[1450px] ml-[50px] flex flex-col items-center justify-center"
           style={{ minHeight: "350px", background: "#f5c200", overflow: "hidden" }}
         >
    
           {/* City skyline SVG silhouette overlay */}
           <svg
             className="absolute inset-0 w-full h-full"
             viewBox="0 0 1060 220"
             preserveAspectRatio="xMidYMid slice"
             xmlns="http://www.w3.org/2000/svg"
             style={{ opacity: 0.25 }}
           >
             {/* Left cluster */}
             <rect x="0"   y="140" width="18" height="80" fill="#c8900a"/>
             <rect x="20"  y="120" width="14" height="100" fill="#c8900a"/>
             <rect x="36"  y="100" width="10" height="120" fill="#b07800"/>
             <rect x="48"  y="130" width="16" height="90" fill="#c8900a"/>
             <rect x="66"  y="90"  width="12" height="130" fill="#b07800"/>
             <rect x="80"  y="110" width="20" height="110" fill="#c8900a"/>
             <rect x="102" y="80"  width="8"  height="140" fill="#b07800"/>
             <rect x="112" y="95"  width="22" height="125" fill="#c8900a"/>
             <rect x="136" y="115" width="14" height="105" fill="#b07800"/>
             <rect x="152" y="70"  width="10" height="150" fill="#c8900a"/>
             <rect x="164" y="105" width="18" height="115" fill="#b07800"/>
             <rect x="184" y="125" width="12" height="95"  fill="#c8900a"/>
             <rect x="198" y="85"  width="16" height="135" fill="#b07800"/>
             <rect x="216" y="100" width="20" height="120" fill="#c8900a"/>
             <rect x="238" y="60"  width="10" height="160" fill="#b07800"/>
             <rect x="250" y="90"  width="14" height="130" fill="#c8900a"/>
             <rect x="266" y="110" width="18" height="110" fill="#b07800"/>
    
             {/* Center cluster - taller */}
             <rect x="290" y="50"  width="12" height="170" fill="#b07800"/>
             <rect x="304" y="30"  width="16" height="190" fill="#c8900a"/>
             <rect x="322" y="55"  width="10" height="165" fill="#b07800"/>
             <rect x="334" y="40"  width="22" height="180" fill="#c8900a"/>
             <rect x="358" y="65"  width="14" height="155" fill="#b07800"/>
             <rect x="374" y="45"  width="18" height="175" fill="#c8900a"/>
             <rect x="394" y="75"  width="10" height="145" fill="#b07800"/>
             <rect x="406" y="35"  width="20" height="185" fill="#c8900a"/>
             <rect x="428" y="60"  width="12" height="160" fill="#b07800"/>
             <rect x="442" y="50"  width="16" height="170" fill="#c8900a"/>
             <rect x="460" y="80"  width="10" height="140" fill="#b07800"/>
             <rect x="472" y="40"  width="14" height="180" fill="#c8900a"/>
             <rect x="488" y="70"  width="18" height="150" fill="#b07800"/>
             <rect x="508" y="55"  width="12" height="165" fill="#c8900a"/>
             <rect x="522" y="45"  width="20" height="175" fill="#b07800"/>
             <rect x="544" y="65"  width="10" height="155" fill="#c8900a"/>
             <rect x="556" y="35"  width="16" height="185" fill="#b07800"/>
             <rect x="574" y="75"  width="14" height="145" fill="#c8900a"/>
    
             {/* Right cluster */}
             <rect x="596" y="90"  width="18" height="130" fill="#b07800"/>
             <rect x="616" y="70"  width="12" height="150" fill="#c8900a"/>
             <rect x="630" y="100" width="16" height="120" fill="#b07800"/>
             <rect x="648" y="85"  width="10" height="135" fill="#c8900a"/>
             <rect x="660" y="110" width="20" height="110" fill="#b07800"/>
             <rect x="682" y="75"  width="14" height="145" fill="#c8900a"/>
             <rect x="698" y="95"  width="12" height="125" fill="#b07800"/>
             <rect x="712" y="115" width="18" height="105" fill="#c8900a"/>
             <rect x="732" y="80"  width="10" height="140" fill="#b07800"/>
             <rect x="744" y="100" width="16" height="120" fill="#c8900a"/>
             <rect x="762" y="120" width="14" height="100" fill="#b07800"/>
             <rect x="778" y="90"  width="20" height="130" fill="#c8900a"/>
             <rect x="800" y="110" width="12" height="110" fill="#b07800"/>
             <rect x="814" y="130" width="16" height="90"  fill="#c8900a"/>
             <rect x="832" y="100" width="10" height="120" fill="#b07800"/>
             <rect x="844" y="120" width="18" height="100" fill="#c8900a"/>
             <rect x="864" y="140" width="14" height="80"  fill="#b07800"/>
             <rect x="880" y="115" width="20" height="105" fill="#c8900a"/>
             <rect x="902" y="135" width="12" height="85"  fill="#b07800"/>
             <rect x="916" y="125" width="16" height="95"  fill="#c8900a"/>
             <rect x="934" y="145" width="10" height="75"  fill="#b07800"/>
             <rect x="946" y="130" width="18" height="90"  fill="#c8900a"/>
             <rect x="966" y="150" width="14" height="70"  fill="#b07800"/>
             <rect x="982" y="140" width="20" height="80"  fill="#c8900a"/>
             <rect x="1004" y="155" width="12" height="65" fill="#b07800"/>
             <rect x="1018" y="145" width="16" height="75" fill="#c8900a"/>
             <rect x="1036" y="160" width="24" height="60" fill="#b07800"/>
    
             {/* Windows grid hints */}
             <rect x="306" y="50"  width="2" height="2" fill="rgba(255,220,50,0.6)"/>
             <rect x="312" y="50"  width="2" height="2" fill="rgba(255,220,50,0.6)"/>
             <rect x="306" y="56"  width="2" height="2" fill="rgba(255,220,50,0.4)"/>
             <rect x="312" y="56"  width="2" height="2" fill="rgba(255,220,50,0.6)"/>
             <rect x="408" y="45"  width="2" height="2" fill="rgba(255,220,50,0.5)"/>
             <rect x="414" y="45"  width="2" height="2" fill="rgba(255,220,50,0.6)"/>
             <rect x="408" y="51"  width="2" height="2" fill="rgba(255,220,50,0.4)"/>
           </svg>
    
           {/* Contact content */}
           <div className="relative z-10 flex flex-col items-center w-full px-4">
             <p className="text-black mb-1" style={{ fontSize: "13px" }}>Do you have any questions?</p>
             <h2 className="text-black font-bold mb-6" style={{ fontSize: "58px", lineHeight: 1, letterSpacing: "-1px" }}>
               Contact us
             </h2>
    
             {/* Email input + button */}
             <div className="flex" style={{ width: "420px" }}>
               <input
                 type="email"
                 placeholder="Enter your mail"
                 className="flex-1 bg-white text-gray-500 outline-none px-4"
                 style={{ fontSize: "13px", height: "44px", border: "none" }}
               />
               <button
                 className="bg-zinc-800 text-white font-semibold px-6"
                 style={{ fontSize: "13px", height: "44px", border: "none", cursor: "pointer" }}
               >
                 Send
               </button>
             </div>
           </div>
    
         </div>
  )
}
