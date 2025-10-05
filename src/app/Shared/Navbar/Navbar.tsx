import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "@/../public/logo afs games (3).svg";

// Logo
const Logo = () => {
  return (
    <Link href={""}>
      <Image
        src={logo}
        className="lg:w-[92px] md:w-[72px] w-[62px] h-auto"
        width={92}
        alt="afs-games-logo"
      />
    </Link>
  );
};

const Navbar = () => {
  // NavItems
  const navItems = ["Award", "Challenge", "Leaderboard", "Faq", "Contacts"];
  return (
    <nav className="fixed top-0 right-0 left-0 z-50">
      <div className="max-w-[1150px] mx-auto w-full flex items-center justify-between py-4">
        {/* Logo */}
        <Logo />
        {/* Nav Items */}
        <div className="flex items-center gap-1">
          <ul className="bg-[#000] lg:flex items-center rounded-[10px] 2xl:px-[15px] 2xl:py-[10px] xl:px-[12px] xl:py-[8px] hidden backdrop-blur-[10px] text-white">
            {navItems?.map((item, index) => {
              return (
                <li key={index} className="flex items-center">
                  <Link href={`/${item.toLowerCase()}`} passHref>
                    <p className="uppercase lg:text-xs font-semibold">
                      {item === "Faq" ? "GUIDES ⏐ FAQ" : item}
                    </p>
                  </Link>
                  <div className="w-[7px] h-[7px] rounded-[50%] bg-[#FFE500] mx-4"></div>
                </li>
              );
            })}
          </ul>
          {/* Login / Registration || User Details */}
          <ul className="text-white">
            {/* Login Part */}
            <li className="uppercase lg:text-xs font-semibold font-alliance bg-[#000] lg:flex items-center rounded-[10px] 2xl:px-[15px] 2xl:py-[10px] xl:px-[12px] xl:py-[8px] hidden backdrop-blur-[10px]">
              {/* Login */}
              <Link href={"/login"} className="text-[#FFF] opacity-50">
                Login
              </Link>
              <div className="w-[7px] h-[7px] rounded-[50%] bg-[#FFE500] mx-4"></div>
              {/* Registration */}
              <Link href={"/register"}>Registration</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
