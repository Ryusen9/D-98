import logo from "@/public/logo.svg";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const navItems = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Achievements", link: "/achievements" },
    { name: "Gallery", link: "/gallery" },
    { name: "Contact", link: "/contact" },
  ];
  return (
    <header className="fixed top-0 left-0 w-full">
      <nav className="w-full md:w-3/4 mx-auto px-4 py-2 md:rounded-xl flex items-center justify-between border-2 mt-2">
        {/* logo */}
        <div className="flex items-center justify-center">
          <Image src={logo} alt="Logo" width={45} height={45} />
          <p className="text-3xl font-electrolize ml-2 font-semibold">D-98</p>
        </div>
        {/* nav items */}
        <ul className="flex items-center justify-center gap-4 text-sm">
          {navItems.map((item, index) => (
            <Link key={index} href={`${item.link}`} className="">
              {item.name}
            </Link>
          ))}
        </ul>
      </nav>
    </header>
  );
};
export default Navbar;
