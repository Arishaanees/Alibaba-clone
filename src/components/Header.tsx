
import { useState } from "react";
import { 
  FaShoppingCart, FaUser, FaGlobe, FaChevronRight, 
  FaArrowRight, FaShieldAlt, FaRegCommentDots, FaRegListAlt,
  FaCheck, FaStar, FaFacebook, FaGoogle, FaLinkedinIn
} from "react-icons/fa";

/**
 * Alibaba Header Clone - Final Full Code
 */
const Header: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50 font-sans text-black">
      {/* 🔶 TOP BAR */}
      <div className="bg-white border-b text-[12px] text-gray-600">
        <div className="max-w-[1400px] mx-auto px-6 py-2 flex justify-end items-center gap-6 overflow-visible relative">
          
          {/* 📍 DELIVER TO */}
          <div 
            className="relative flex items-center gap-1 cursor-pointer py-1 group mr-auto"
            onMouseEnter={() => setActiveMenu("location")}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <span className="text-gray-500">Deliver to:</span>
            <span className="flex items-center gap-1 font-bold text-black group-hover:text-orange-500 transition-colors">
              <img src="https://flagcdn.com/w20/pk.png" alt="PK Flag" className="w-4 h-3 object-cover rounded-sm" /> PK
            </span>
            {activeMenu === "location" && <LocationPopup />}
          </div>

          <div className="flex items-center gap-6">
            <div className="relative flex items-center gap-2 cursor-pointer py-1 hover:text-orange-500 transition-colors"
                 onMouseEnter={() => setActiveMenu("language")}
                 onMouseLeave={() => setActiveMenu(null)}>
              <FaGlobe className="text-[16px]" /> <span className="font-medium">English-PKR</span>
              {activeMenu === "language" && <LanguageDropdown />}
            </div>

            {/* ✉️ MESSAGES */}
            <div className="relative flex items-center gap-2 cursor-pointer py-1 hover:text-orange-500 transition-colors"
                 onMouseEnter={() => setActiveMenu("messages")}
                 onMouseLeave={() => setActiveMenu(null)}>
              <FaRegCommentDots className="text-[18px]" />
              {activeMenu === "messages" && <MessagesPopup />}
            </div>

            <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500 transition-colors">
              <FaRegListAlt className="text-[18px]" />
            </div>
            <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500 transition-colors">
              <FaShoppingCart className="text-[18px]" />
            </div>

            {/* 👤 SIGN IN (Updated Hover) */}
            <div className="relative flex items-center gap-2 cursor-pointer py-1 hover:text-orange-500 transition-colors group"
                 onMouseEnter={() => setActiveMenu("signin")}
                 onMouseLeave={() => setActiveMenu(null)}>
              <FaUser className="text-[18px]" /> <span className="font-medium">Sign in</span>
              {activeMenu === "signin" && <SignInPopup />}
            </div>
          </div>
        </div>
      </div>

      {/* 🔶 MAIN NAVBAR */}
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center gap-10 relative">
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/46/Alibaba.com_logo.svg" alt="Alibaba" className="h-7" />

        <nav className="hidden lg:flex items-center gap-7 text-[15px] text-[#222] w-full font-medium">
          <div className="py-2 cursor-pointer flex items-center gap-1" onMouseEnter={() => setActiveMenu("categories")} onMouseLeave={() => setActiveMenu(null)}>
            <div className="flex flex-col gap-[3px] mr-1">
               <span className="w-4 h-[2px] bg-black"></span>
               <span className="w-4 h-[2px] bg-black"></span>
               <span className="w-4 h-[2px] bg-black"></span>
            </div>
            <span className={activeMenu === "categories" ? 'text-orange-500' : ''}>All categories</span>
            {activeMenu === "categories" && <CategoryMegaMenu />}
          </div>

          <div className="py-2 cursor-pointer" onMouseEnter={() => setActiveMenu("verified")} onMouseLeave={() => setActiveMenu(null)}>
            <span className={activeMenu === "verified" ? 'text-orange-500' : ''}>Verified manufacturers</span>
            {activeMenu === "verified" && <VerifiedMegaMenu />}
          </div>

          <div className="py-2 cursor-pointer" onMouseEnter={() => setActiveMenu("protection")} onMouseLeave={() => setActiveMenu(null)}>
            <span className={activeMenu === "protection" ? 'text-orange-500' : ''}>Order protections</span>
            {activeMenu === "protection" && <TradeAssuranceMenu />}
          </div>

          <div className="h-4 w-[1px] bg-gray-300 mx-1"></div>

          <div className="py-2 cursor-pointer" onMouseEnter={() => setActiveMenu("accio")} onMouseLeave={() => setActiveMenu(null)}>
            <span className={activeMenu === "accio" ? 'text-emerald-600 border-b-2 border-emerald-600 pb-1' : ''}>Accio Work</span>
            {activeMenu === "accio" && <AccioWorkMegaMenu />}
          </div>

          <div className="py-2 cursor-pointer hover:text-orange-500">Tax exemption</div>

          <div className="py-2 cursor-pointer" onMouseEnter={() => setActiveMenu("buyer")} onMouseLeave={() => setActiveMenu(null)}>
            <span className={activeMenu === "buyer" ? 'text-orange-500' : ''}>Buyer Central</span>
            {activeMenu === "buyer" && <BuyerCentralMegaMenu />}
          </div>

          <div className="py-2 cursor-pointer hover:text-orange-500">App & extension</div>

          <div className="py-2 cursor-pointer ml-auto font-bold hover:text-orange-500">Become a supplier</div>
        </nav>
      </div>
    </header>
  );
};

/* --- 👤 SIGN IN POPUP --- */
const SignInPopup = () => (
  <div className="absolute top-full right-0 mt-4 w-[320px] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 rounded-3xl z-[80] overflow-hidden animate-in fade-in zoom-in-95 duration-200 text-black cursor-default">
    <div className="absolute -top-1.5 right-6 w-3 h-3 bg-white border-t border-l border-gray-100 rotate-45"></div>
    <div className="p-6">
      <p className="text-[14px] font-medium mb-4">Sign back in to continue</p>
      <button className="w-full bg-[#ff6a00] hover:bg-orange-600 text-white font-bold py-3 rounded-full text-[16px] mb-6 transition-colors">
        Sign in
      </button>

      <div className="text-center mb-6">
        <p className="text-[13px] text-gray-400 mb-4 flex items-center justify-center gap-3">
          <span className="w-full h-[1px] bg-gray-100"></span>
          Or, continue with:
          <span className="w-full h-[1px] bg-gray-100"></span>
        </p>
        <div className="flex justify-center gap-6">
          <button className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50">
            <FaFacebook className="text-[#1877F2] text-xl" />
          </button>
          <button className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50">
            <FaGoogle className="text-xl" />
          </button>
          <button className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50">
            <FaLinkedinIn className="text-[#0077B5] text-xl" />
          </button>
        </div>
      </div>

      <p className="text-[11px] text-gray-400 leading-relaxed mb-6">
        By signing in via social media, I agree to the <span className="underline cursor-pointer">Alibaba.com Free Membership Agreement</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
      </p>

      <hr className="border-gray-100 mb-4" />
      <div className="space-y-4">
        {["My Alibaba", "Orders", "Messages", "RFQs", "Favorites", "Account"].map((item) => (
          <div key={item} className="text-[14px] text-gray-700 hover:text-orange-500 cursor-pointer font-medium transition-colors">
            {item}
          </div>
        ))}
      </div>
      <hr className="border-gray-100 my-4" />
      <div className="text-[14px] text-gray-700 hover:text-orange-500 cursor-pointer font-medium transition-colors">
        Membership program
      </div>
    </div>
  </div>
);

/* --- ✉️ MESSAGES POPUP --- */
const MessagesPopup = () => (
  <div className="absolute top-full right-0 mt-4 w-[280px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-gray-100 rounded-2xl z-[80] p-6 animate-in fade-in zoom-in-95 duration-200 text-black cursor-default">
    <div className="absolute -top-1.5 right-6 w-3 h-3 bg-white border-t border-l border-gray-100 rotate-45"></div>
    <div className="flex flex-col items-center">
      <h3 className="w-full text-left text-[16px] font-bold mb-6">Messages</h3>
      <div className="relative w-20 h-20 mb-4 bg-orange-50 rounded-full flex items-center justify-center">
         <FaRegCommentDots className="text-orange-500 text-3xl" />
      </div>
      <p className="text-[13px] text-gray-600 mb-6 text-center">Go to Messenger for more</p>
      <button className="w-full bg-[#ff6a00] text-white font-bold py-3 rounded-full hover:bg-orange-600 transition-colors text-[15px]">
        View more
      </button>
    </div>
  </div>
);

/* --- 📍 LOCATION POPUP --- */
const LocationPopup = () => (
  <div className="absolute top-full left-0 mt-4 w-[380px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 rounded-3xl z-[70] p-8 animate-in fade-in zoom-in-95 duration-200 text-black cursor-default">
    <div className="absolute -top-2 left-12 w-4 h-4 bg-white border-t border-l border-gray-100 rotate-45"></div>
    <h3 className="text-[20px] font-bold mb-2">Specify your location</h3>
    <p className="text-[14px] text-gray-500 mb-8">Shipping options and fees vary based on your location</p>
    <div className="space-y-4">
      <button className="w-full bg-[#ff6a00] hover:bg-[#e65f00] text-white font-bold py-4 rounded-full transition-all text-[16px]">Add address</button>
      <div className="flex items-center gap-4 py-2 text-gray-300 text-[12px]">
        <div className="flex-1 h-[1px] bg-gray-100"></div> Or <div className="flex-1 h-[1px] bg-gray-100"></div>
      </div>
      <div className="w-full border rounded-2xl p-4 flex justify-between items-center cursor-pointer hover:border-orange-500">
        <div className="flex items-center gap-3">
          <img src="https://flagcdn.com/w20/pk.png" alt="PK" className="w-6" />
          <span className="text-[15px] font-medium">Pakistan</span>
        </div>
        <FaChevronRight className="text-[10px] rotate-90 text-gray-400" />
      </div>
      <input type="text" placeholder="Enter ZIP code" className="w-full border rounded-2xl p-4 text-[15px] outline-none focus:border-orange-500 bg-gray-50" />
      <button className="w-full bg-[#ff6a00] hover:bg-[#e65f00] text-white font-bold py-3.5 rounded-full transition-all text-[16px]">Save</button>
    </div>
  </div>
);

/* --- 🌐 LANGUAGE POPUP --- */
const LanguageDropdown = () => (
  <div className="absolute top-full right-0 mt-4 w-[340px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 rounded-3xl z-[70] p-8 animate-in fade-in zoom-in-95 duration-200 text-black cursor-default">
    <div className="absolute -top-2 right-12 w-4 h-4 bg-white border-t border-l border-gray-100 rotate-45"></div>
    <div className="space-y-6 text-left">
      <div>
        <h4 className="text-[14px] font-bold mb-4 text-gray-400">Region</h4>
        <div className="w-full border rounded-xl p-3.5 flex justify-between items-center cursor-pointer hover:border-orange-500">
          <span className="text-[14px]">Pakistan</span>
          <FaChevronRight className="text-[10px] rotate-90 text-gray-400" />
        </div>
      </div>
      <div>
        <h4 className="text-[14px] font-bold mb-4 text-gray-400">Language</h4>
        <div className="grid grid-cols-2 gap-4">
          {["English", "Español", "Português", "Français"].map((lang, idx) => (
            <div key={lang} className="flex items-center justify-between group cursor-pointer">
              <span className={`text-[14px] ${idx === 0 ? 'text-orange-500 font-bold' : 'text-gray-600 group-hover:text-orange-500'}`}>{lang}</span>
              {idx === 0 && <FaCheck className="text-orange-500 text-[10px]" />}
            </div>
          ))}
        </div>
      </div>
      <button className="w-full bg-orange-500 text-white font-bold py-3.5 rounded-full">Save</button>
    </div>
  </div>
);

/* --- 🏗️ MEGA MENUS (Categories, Verified, Trade, Buyer, Accio) --- */
const CategoryMegaMenu = () => (
  <div className="absolute top-full left-0 w-full max-w-[1300px] bg-white shadow-2xl border flex z-[60] rounded-b-xl text-left h-[500px] overflow-hidden">
    <div className="w-[300px] border-r py-4 overflow-y-auto">
      <ul className="text-[14px]">
        <li className="px-6 py-3 bg-gray-50 font-bold border-l-4 border-orange-500 flex items-center gap-2"><FaStar className="text-gray-400"/> Categories for you</li>
        {["Apparel & Accessories", "Consumer Electronics", "Sports & Entertainment", "Shoes & Accessories", "Home & Garden"].map(cat => (
          <li key={cat} className="px-6 py-3 hover:bg-gray-50 hover:text-orange-500 flex justify-between items-center group cursor-pointer transition-colors">
            {cat} <FaChevronRight className="text-[10px] opacity-0 group-hover:opacity-100"/>
          </li>
        ))}
      </ul>
    </div>
    <div className="flex-1 p-8 bg-white">
      <h3 className="text-xl font-bold mb-8">Categories for you</h3>
      <div className="grid grid-cols-6 gap-y-10 gap-x-4">
        {["Hard Drives", "CPUs", "Scooters", "Drones", "Desktops", "Software"].map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-3 group cursor-pointer">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 group-hover:shadow-md transition-shadow">
               <div className="w-16 h-16 bg-gray-200 rounded-md"></div>
            </div>
            <span className="text-[12px] text-center font-medium group-hover:text-orange-500">{item}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const TradeAssuranceMenu = () => (
  <div className="absolute top-full left-0 w-full max-w-[1300px] bg-white shadow-2xl border flex z-[60] rounded-b-xl overflow-hidden p-12 text-left gap-12">
    <div className="w-[40%]">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 bg-orange-500 rounded-md flex items-center justify-center"><FaShieldAlt className="text-white"/></div>
        <span className="text-2xl font-bold">Trade Assurance</span>
      </div>
      <h2 className="text-4xl font-bold text-gray-900 leading-[1.2] mb-8">Enjoy protection from payment to delivery.</h2>
      <button className="bg-[#ff6a00] text-white px-10 py-3.5 rounded-full font-bold text-lg hover:bg-orange-600 transition-colors">Learn more</button>
    </div>
    <div className="flex-1 grid grid-cols-2 gap-4">
      {[{ t: "Safe payments", d: "Secure processing" }, { t: "Money-back", d: "Guaranteed refunds" }].map((item, idx) => (
        <div key={idx} className="bg-gray-50 p-6 rounded-2xl flex justify-between items-center group cursor-pointer hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
          <div><h4 className="font-bold text-gray-900 mb-1">{item.t}</h4><p className="text-xs text-gray-50">{item.d}</p></div>
          <FaArrowRight className="text-gray-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all"/>
        </div>
      ))}
    </div>
  </div>
);

const AccioWorkMegaMenu = () => (
  <div className="absolute top-full left-0 w-full max-w-[1300px] bg-white shadow-2xl border flex z-[60] rounded-b-xl overflow-hidden p-12 text-left">
    <div className="w-[45%] flex flex-col justify-center pr-10">
       <div className="text-2xl font-black italic tracking-tighter">Accio <span className="text-emerald-500">Work</span></div>
       <h2 className="text-5xl font-bold leading-[1.1] mb-6">Your <span className="text-emerald-500">AI business team</span> 7/24</h2>
       <p className="text-gray-500 text-lg mb-8">From design to sourcing, let Accio Work handle the heavy lifting.</p>
       <button className="bg-emerald-600 text-white px-8 py-4 rounded-full w-fit font-bold flex items-center gap-2 hover:bg-emerald-700 transition-all">
         Download Accio Work <FaArrowRight className="text-sm"/>
       </button>
    </div>
    <div className="flex-1 relative bg-emerald-50/50 rounded-3xl p-8 border border-emerald-100">
      <div className="bg-white rounded-2xl shadow-xl w-full h-full p-6">
          <div className="flex justify-between items-center mb-6">
            <span className="font-bold text-gray-400">Agents</span>
            <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">24/7 Always working</div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[1,2,3].map(i => <div key={i} className="h-32 bg-gray-50 rounded-xl animate-pulse"></div>)}
          </div>
      </div>
    </div>
  </div>
);

const BuyerCentralMegaMenu = () => (
  <div className="absolute top-full left-0 w-full max-w-[1300px] bg-white shadow-2xl border grid grid-cols-4 z-[60] rounded-b-xl p-12 text-left gap-10">
    <div>
      <h4 className="font-bold text-lg mb-6">Why Alibaba.com</h4>
      <ul className="space-y-4 text-[14px] text-gray-600">
        <li className="hover:text-orange-500 cursor-pointer">What is Alibaba.com</li>
        <li className="hover:text-orange-500 cursor-pointer">How sourcing works</li>
      </ul>
    </div>
    <div>
      <h4 className="font-bold text-lg mb-6">Help Center</h4>
      <ul className="space-y-4 text-[14px] text-gray-600">
        <li className="hover:text-orange-500 cursor-pointer">For buyers</li>
        <li className="hover:text-orange-500 cursor-pointer">Open a dispute</li>
      </ul>
    </div>
  </div>
);

const VerifiedMegaMenu = () => (
  <div className="absolute top-full left-0 w-full max-w-[1300px] bg-white shadow-2xl border flex z-[60] rounded-b-xl text-left overflow-hidden h-[300px]">
    <div className="w-[35%] bg-blue-50 p-10 flex flex-col justify-center">
      <h2 className="text-3xl font-bold text-[#003366] mb-4">Your shortcut to <span className="text-blue-600">Verified factories</span></h2>
      <button className="bg-[#002B5B] text-white px-8 py-3 rounded-full font-bold w-fit">Explore now</button>
    </div>
    <div className="flex-1 grid grid-cols-3">
      {["Smart factory search", "Manufacturer rankings", "Direct samples"].map((item) => (
        <div key={item} className="border-r p-8 flex flex-col justify-end group cursor-pointer hover:bg-gray-50">
          <span className="font-bold text-lg group-hover:text-blue-600">{item}</span>
        </div>
      ))}
    </div>
  </div>
);

export default Header;