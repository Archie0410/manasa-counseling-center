import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "../ui/Button";
import { Sheet, SheetTrigger, SheetContent } from "../ui/Sheet";
import logo from "../../assets/counseling_logo.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger className="lg:hidden">
        <Menu className="h-7 w-7" />
      </SheetTrigger>
      <SheetContent side="left" className="w-full bg-white p-6">
        <div className="flex flex-col gap-4 mt-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-lg font-medium px-4 py-3 rounded-xl transition-colors ${
                  isActive
                    ? "bg-[#594A66] text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact">
            <Button className="w-full mt-4 bg-[#594A66] text-white rounded-full py-6 text-base hover:bg-[#45494F]">
              Let's Talk
            </Button>
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function HomeNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-[100] transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : ""
      }`}
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-4">
        <Link to="/" className="font-bold text-2xl">
          <img
            src={logo}
            alt="Manasa Counseling Center"
            className="h-24 w-auto transition-opacity duration-300"
          />
        </Link>

        <nav
          className={`hidden lg:flex gap-10 text-lg font-[300] transition-all duration-300 ${
            scrolled ? "text-[#45494F]" : "text-white"
          }`}
        >
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </nav>

        <Button className="hidden lg:flex transition-all duration-300 text-[18px] rounded-full px-8 py-8 font-[300] hover:bg-[#45494F] bg-[#594A66] text-white">
          <Link to="/contact">Let's Talk</Link>
        </Button>

        <MobileNav />
      </div>
    </header>
  );
}

function InnerNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-[100] transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : ""
      }`}
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-4">
        <Link to="/" className="font-bold text-2xl">
          <img
            src={logo}
            alt="Manasa Counseling Center"
            className="h-24 w-auto transition-opacity duration-300"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 bg-[#594a66] px-6 py-3 rounded-xl">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-4 py-2 border border-gray-500 rounded-xl text-white hover:text-black font-medium transition-colors duration-200 ${
                  isActive ? "border-white" : "hover:bg-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Button className="hidden lg:flex transition-all duration-300 text-[18px] rounded-full px-8 py-8 font-[300] hover:bg-[#45494F] bg-[#594A66] text-white">
          Let's Talk
        </Button>

        <MobileNav />
      </div>
    </header>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  return pathname === "/" ? <HomeNavbar /> : <InnerNavbar />;
}
