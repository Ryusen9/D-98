"use client";
import Lottie from "lottie-react";
import dataAnalyst from "@/public/Lottie/dataVisual.json";

const Stats = () => {
  const statInfo = [
    {
      label: "Total Students",
      value: "120",
    },
    {
      label: "Semesters Completed",
      value: "3",
    },
    {
      label: "Projects Delivered",
      value: "15",
    },
    {
      label: "Workshops Conducted",
      value: "8",
    },
  ];
  return (
    <section>
      <div className="max-w-6xl mx-auto my-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col items-start justify-center p-8 border-l-4 border-red-500">
            <p className="text-center text-2xl font-electrolize gap-3 font-semibold">
              Overview of our batch...
            </p>
            <p className="text-sm font-kanit text-gray-700">
              Our batch is a vibrant tapestry of diverse talents and
              backgrounds, coming together to create a dynamic and inspiring
              community.
            </p>
            <div className="h-40 mt-2 flex items-center justify-center">
              <Lottie animationData={dataAnalyst} />
            </div>
          </div>
          <div className="grid grid-cols-2">
            {statInfo.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-3"
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default Stats;
