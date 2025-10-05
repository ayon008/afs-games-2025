"use client";
// import useAuth from "@/Hooks/useAuth";
import Link from "next/link";
import React from "react";

const Ici = () => {
  // later
  //   const { user } = useAuth();
  // user ? `/profile?uid=${user?.uid}` : "/register
  return (
    <Link className="" href={"/"}>
      <span className="text-[#FFE500] underline cursor-pointer">here.</span>
    </Link>
  );
};

export default Ici;
