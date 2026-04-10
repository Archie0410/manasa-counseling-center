import { Link } from "react-router-dom";
import lightLogo from "../../assets/manasa_light_cropped.png";

export default function Footer() {
  return (
    <footer className="bg-[#594A66] text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="flex flex-col gap-4">
          <img src={lightLogo} alt="Logo" className="w-52" />
          <p className="text-[#ffffffa6] text-[18px] max-w-xs">
            Helping you achieve mental clarity, emotional balance, and personal
            growth.
          </p>
        </div>

        <div>
          <h4 className="text-[24px] font-[200] mb-4">Useful Links</h4>
          <ul className="space-y-2">
            <li>
              <Link to="/about" className="hover:text-gray-300 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-gray-300 transition">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-300 transition">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-300 transition">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-gray-300 transition">
                Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[24px] font-[200] mb-4">Contact</h4>
          <p className="text-gray-300">info@manasacounselingcenter.com</p>
        </div>
      </div>

      <div className="border-t border-white/20 mt-12 pt-6 text-center text-gray-300 text-[16px]">
        &copy; {new Date().getFullYear()} Manasa Counseling Center. All rights
        reserved.
      </div>
    </footer>
  );
}
