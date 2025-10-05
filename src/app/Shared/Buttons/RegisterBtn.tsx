"use client";
import { Button } from "@/components/ui/button";
// import useAuth from '@/Hooks/useAuth';
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import React from "react";

const RegisBtn = () => {
  // later
  // const { user } = useAuth();
  // href={user ? `/profile?uid=${user?.uid}` : '/register'}
  return (
    <div className="w-fit mx-auto 2xl:mt-10 xl:mt-8 mt-6">
      <Link href={"/"}>
        <Button className="bg-[#FFE500] !py-6 !px-4">
          <span className="text-gray-600">SIGN UP</span>
          <ArrowUpRight
            className={
              "2xl:w-[14px] 2xl:h-[14px] w-[8px] h-[8px] xl:w-[10px] xl:h-[10px] 2xl:mt-1"
            }
            color={"black"}
          />
        </Button>
      </Link>
    </div>
  );
};

export default RegisBtn;
