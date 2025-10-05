import "../globals.css";
import Image from "next/image";
import bgImage from "@/../public/Auth-Banner-Afs-Games.png";
import logo from "../../../public/logo afs games (3).svg";
import { ReactNode } from "react";
import { allianceNo2 } from "../fonts/font";

export const metadata = {
  title: "Afs Games",
  description: "A platform for gaming enthusiasts.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={allianceNo2.className}>
        <main className="h-dvh relative w-full">
          <Image
            src={bgImage}
            className="size-full inset-0 blur-[10px] object-cover"
            alt=""
            placeholder="blur"
          />
          <div className="top-2 left-4 absolute">
            <Image
              src={logo}
              className="2xl:w-[92px] lg:w-[72px] w-[40px] h-auto"
              alt="logo"
            />
          </div>
          <div className="absolute w-full z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
