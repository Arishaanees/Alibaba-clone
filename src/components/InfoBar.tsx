import { FaBullseye, FaTrophy, FaTools } from "react-icons/fa";

const InfoBar: React.FC = () => {
  return (
    <div className="bg-gray-100 border-t">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left Text */}
        <h2 className="text-lg md:text-xl font-semibold text-gray-800">
          Welcome to Alibaba.com
        </h2>

        {/* Right Features */}
        <div className="flex flex-wrap items-center gap-6 text-gray-700 text-sm md:text-base">
          
          {/* Item 1 */}
          <div className="flex items-center gap-2">
            <FaBullseye />
            <span>Request for Quotation</span>
          </div>

          {/* Divider */}
          <span className="hidden md:block text-gray-400">|</span>

          {/* Item 2 */}
          <div className="flex items-center gap-2">
            <FaTrophy />
            <span>Top Ranking</span>
          </div>

          {/* Divider */}
          <span className="hidden md:block text-gray-400">|</span>

          {/* Item 3 */}
          <div className="flex items-center gap-2">
            <FaTools />
            <span>Fast customization</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default InfoBar;