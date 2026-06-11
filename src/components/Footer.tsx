
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";
import { FaQrcode } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#f7f7f7] text-[#666] mt-16 text-[13px]">

      {/* ================= TOP LINKS ================= */}
      <div className="max-w-[1200px] mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-5 gap-10">

        {[
          {
            title: "Get support",
            links: ["Help Center", "Live chat", "Check order status", "Refunds", "Report abuse"],
          },
          {
            title: "Payments and protections",
            links: [
              "Safe and easy payments",
              "Money-back policy",
              "On-time shipping",
              "After-sales protections",
              "Product monitoring services",
            ],
          },
          {
            title: "Source on Alibaba.com",
            links: [
              "Request for Quotation",
              "Membership program",
              "Sales tax and VAT",
              "Alibaba.com Reads",
            ],
          },
          {
            title: "Sell on Alibaba.com",
            links: [
              "Start selling",
              "Seller Central",
              "Become a Verified Supplier",
              "Partnerships",
              "Download the app for suppliers",
            ],
          },
        ].map((section, i) => (
          <div key={i}>
            <h3 className="font-semibold text-[#222] mb-4 text-[14px]">
              {section.title}
            </h3>

            <ul className="space-y-2">
              {section.links.map((link, idx) => (
                <li key={idx}>
                  <a
                    href="#"
                    className="hover:text-[#ff6a00] relative after:block after:h-[1px] after:bg-[#ff6a00] after:scale-x-0 hover:after:scale-x-100 after:transition after:origin-left"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* ================= SOCIAL ================= */}
        <div>
          <h3 className="font-semibold text-[#222] mb-4 text-[14px]">
            Get to know us
          </h3>

          <ul className="space-y-2 mb-4">
            <li><a href="#" className="hover:text-[#ff6a00]">About Alibaba.com</a></li>
            <li><a href="#" className="hover:text-[#ff6a00]">Corporate responsibility</a></li>
            <li><a href="#" className="hover:text-[#ff6a00]">News center</a></li>
            <li><a href="#" className="hover:text-[#ff6a00]">Careers</a></li>
          </ul>

          <p className="font-semibold text-[#222] mb-2">Stay Connected</p>

          <div className="flex gap-3 text-gray-500 text-sm">
            {[FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram, FaYoutube, FaTiktok].map((Icon, i) => (
              <Icon key={i} className="hover:text-black cursor-pointer transition" />
            ))}
          </div>
        </div>
      </div>

      {/* ================= PAYMENT + SECURITY ================= */}
      <div className="border-t border-gray-300">
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-wrap items-center gap-3">

          {/* Security */}
          {["ID Check", "PCI DSS", "SSL Secure", "Verified"].map((item, i) => (
            <div
              key={i}
              className="px-3 py-1 bg-white border rounded text-xs shadow-sm"
            >
              {item}
            </div>
          ))}

          <div className="mx-2 h-5 w-px bg-gray-300" />

          {/* Payment Logos */}
          <div className="flex flex-wrap items-center gap-3">
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5c/Google_Pay_Logo.svg" className="h-6" />
          </div>
        </div>
      </div>

      {/* ================= LENS + APP ================= */}
      <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Left */}
        <div className="flex items-center gap-4">
          <span className="text-gray-500">
            Add Alibaba Lens to Chrome
          </span>

          <button className="flex items-center gap-2 bg-[#ff6a00] text-white px-4 py-2 rounded-md hover:bg-orange-600 transition">
            <FaQrcode />
            Alibaba Lens
          </button>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          <p className="hidden md:block text-gray-500">
            Trade on the go with the{" "}
            <span className="text-[#222] font-medium">Alibaba.com app</span>
          </p>

          <img
            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
            className="h-10"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            className="h-10"
          />
        </div>
      </div>

      {/* ================= BOTTOM ================= */}
      <div className="bg-[#eeeeee] text-center text-[12px] text-gray-500 py-6 px-4 leading-6">

        <p>
          AliExpress | 1688.com | Tmall Taobao World | Alipay | Lazada |
          Taobao Global | TAO | Trendyol | Europages
        </p>

        <p>
          Policies and rules · Legal Notice · Product Listing Policy ·
          Intellectual Property Protection · Privacy Policy · Terms of Use ·
          Integrity Compliance
        </p>

        <p>
          © 1999-2026 Alibaba.com. 版权所有：杭州阿里巴巴海外信息技术有限公司
        </p>
      </div>
    </footer>
  );
}