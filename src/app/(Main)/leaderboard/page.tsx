import { morgana } from "@/app/fonts/font";
import React from "react";

const page = () => {
  return (
    <section id="leaderboard">
      <div className="max-h-[750px] min-h-[550px] flex flex-col">
        <h2
          className={`${morgana.className} uppercase m-auto text-white 2xl:text-[120px] xl:text-7xl text-5xl`}
        >
          leaderboard
        </h2>
      </div>
    </section>
  );
};

export default page;
