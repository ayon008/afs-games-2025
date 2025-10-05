/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState } from "react";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import Image from "next/image";
import img1 from "@/../public/assets/Frame 127 (1).svg";
import img2 from "@/../public/assets/Frame 129.svg";
import img3 from "@/../public/assets/Frame 128.svg";
import img4 from "@/../public/assets/Frame 130.svg";
import img5 from "@/../public/assets/Frame 131.svg";
import img6 from "@/../public/assets/Frame 132.svg";
import img7 from "@/../public/assets/Frame.svg";
import img8 from "@/../public/assets/Frame 132 (1).svg";
import img9 from "@/../public/assets/Frame 126.svg";
import img10 from "@/../public/assets/Frame 133 (1).svg";
import Prize from "./Prize";

const Award = () => {
  const categories = [
    "Wingfoil",
    "Windfoil",
    "dockstart",
    "surfFoil",
    "dw",
    "waterman crown",
  ];
  const [tabIndex, setTabIndex] = useState(0);
  return (
    <div className="mt-4">
      <Tabs
        selectedIndex={tabIndex}
        onSelect={(index) => setTabIndex(index)}
        className={"2xl:mx-4 xl:mx-4 mx-0"}
      >
        <TabList
          className={
            "flex items-center 2xl:justify-center xl:justify-center justify-between 2xl:gap-10 xl:gap-10 gap-4 cursor-pointer w-full px-1 overflow-x-auto"
          }
        >
          {categories?.map((category, i) => {
            return (
              <Tab
                key={i}
                className={`${
                  tabIndex === i &&
                  "text-blue-500 pb-1 border-b-2 border-blue-500"
                } 2xl:text-lg xl:text-sm text-xs font-semibold uppercase pb-1`}
              >
                {category === "surfFoil"
                  ? "prone foil"
                  : category === "dw"
                  ? "Downwind"
                  : category}
              </Tab>
            );
          })}
        </TabList>
        <TabPanel className={"2xl:mt-14 xl:mt-8 mt-6"}>
          <div className="">
            <div className="flex 2xl:flex-row xl:flex-row flex-col items-center justify-between 2xl:gap-6 xl:gap-5 gap-20 mt-10">
              <div className="flex-1 2xl:order-1 xl:order-1 order-2 2xl:min-h-[700px] xl:min-h-[700px]">
                <div className="2xl:mt-40 xl:mt-40">
                  <div className="mb-8">
                    <Image className="w-full min-h-[200px]" src={img3} alt="" />
                  </div>
                  <Prize position={"2"} sup={"nd"} text={"Silver"} />
                </div>
              </div>
              <div className="flex-1 2xl:order-2 xl:order-2 order-1 2xl:min-h-[700px] xl:min-h-[700px]">
                <div>
                  <div className="mb-8">
                    <Image className="w-full min-h-[200px]" src={img1} alt="" />
                  </div>
                  <Prize position={"1"} sup={"st"} text={"Gold"} />
                </div>
              </div>
              <div className="flex-1 order-3 2xl:min-h-[700px] xl:min-h-[700px]">
                <div className="2xl:mt-[340px] xl:mt-[340px]">
                  <div className="mb-8">
                    <Image className="w-full min-h-[200px]" src={img2} alt="" />
                  </div>
                  <Prize position={"3"} sup={"rd"} text={"Bronze"} />
                </div>
              </div>
            </div>
          </div>
        </TabPanel>
        <TabPanel className={"2xl:mt-14 xl:mt-8 mt-6"}>
          <div className="">
            <div className="flex 2xl:flex-row xl:flex-row flex-col items-center justify-between 2xl:gap-6 xl:gap-5 gap-20 mt-10">
              <div className="flex-1 2xl:order-1 xl:order-1 order-2 2xl:min-h-[700px] xl:min-h-[700px]">
                <div className="2xl:mt-40 xl:mt-40">
                  <div className="mb-8">
                    <Image className="w-full min-h-[200px]" src={img4} alt="" />
                  </div>
                  <Prize position={"2"} sup={"nd"} text={"Silver"} />
                </div>
              </div>
              <div className="flex-1 2xl:order-2 xl:order-2 order-1 2xl:min-h-[700px] xl:min-h-[700px]">
                <div>
                  <div className="mb-8">
                    <Image className="w-full min-h-[200px]" src={img5} alt="" />
                  </div>
                  <Prize position={"1"} sup={"st"} text={"Gold"} />
                </div>
              </div>
              <div className="flex-1 order-3 2xl:min-h-[700px] xl:min-h-[700px]">
                <div className="2xl:mt-[340px] xl:mt-[340px]">
                  <div className="mb-8">
                    <Image
                      className="w-full max-w-[372px] mx-auto min-h-[200px]"
                      src={img6}
                      alt=""
                    />
                  </div>
                  <Prize position={"3"} sup={"rd"} text={"Bronze"} />
                </div>
              </div>
            </div>
          </div>
        </TabPanel>

        <TabPanel className={"2xl:mt-14 xl:mt-8 mt-6"}>
          <div className="">
            <div className="grid 2xl:grid-cols-3 xl:grid-cols-3 grid-cols-1 items-center justify-between 2xl:gap-6 xl:gap-5 gap-3 mt-10">
              <div className="2xl:block xl:block hidden"></div>
              <div className="flex-1">
                <div>
                  <div className="mb-8">
                    <Image className="w-full min-h-[200px]" src={img7} alt="" />
                  </div>
                  <Prize position={"1"} sup={"st"} text={"Gold"} />
                </div>
              </div>
              <div className="2xl:block xl:block hidden"></div>
            </div>
          </div>
        </TabPanel>
        <TabPanel className={"2xl:mt-14 xl:mt-8 mt-6"}>
          <div className="">
            <div className="grid 2xl:grid-cols-3 xl:grid-cols-3 grid-cols-1 items-center justify-between 2xl:gap-6 xl:gap-5 gap-3 mt-10">
              <div className="2xl:block xl:block hidden"></div>
              <div className="flex-1">
                <div>
                  <div className="mb-8">
                    <Image className="w-full min-h-[200px]" src={img8} alt="" />
                  </div>
                  <Prize position={"1"} sup={"st"} text={"Gold"} />
                </div>
              </div>
              <div className="2xl:block xl:block hidden"></div>
            </div>
          </div>
        </TabPanel>
        <TabPanel className={"2xl:mt-14 xl:mt-8 mt-6"}>
          <div className="grid 2xl:grid-cols-3 xl:grid-cols-3 grid-cols-1 items-center justify-between 2xl:gap-6 xl:gap-5 gap-3 mt-10">
            <div className="2xl:block xl:block hidden"></div>
            <div className="flex-1">
              <div>
                <div className="mb-8">
                  <Image className="w-full min-h-[200px]" src={img9} alt="" />
                </div>
                <Prize position={"1"} sup={"st"} text={"Gold"} />
              </div>
            </div>
            <div className="2xl:block xl:block hidden"></div>
          </div>
        </TabPanel>
        <TabPanel className={"2xl:mt-14 xl:mt-8 mt-6"}>
          <div className="">
            <div className="flex 2xl:flex-row xl:flex-row flex-col-reverse items-center justify-between 2xl:gap-6 xl:gap-5 gap-10 mt-10">
              <Prize position={"1"} sup={"st"} text={"Gold"} />
              <Image className="w-full min-h-[200px]" src={img10} alt="" />
            </div>
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default Award;
