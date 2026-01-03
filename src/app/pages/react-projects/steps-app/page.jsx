"use client";
// import { metadata } from "@/app/layout";
import { useState } from "react";
// import { Metadata } from "next";

const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

export default function Steps() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  return (
    <>
      {isOpen && (
        <div className="h-9/10 max-w-[500px] bg-purple-50 rounded-xl py-[100px] px-[50px] mx-auto">
          <div className="h-4/5">
            <div className="flex justify-between">
              <div
                className={`h-10 aspect-square bg-[${
                  step >= 1 ? "#7950f2" : "#e7e7e7"
                }] text-white rounded-full flex items-center justify-center text-[18px]`}
              >
                1
              </div>
              <div
                className={`h-10 aspect-square ${
                  step >= 2 ? "bg-[#7950f2] text-white" : "bg-[#e7e7e7]"
                } rounded-full flex items-center justify-center text-[18px]`}
              >
                2
              </div>
              <div
                className={`h-10 aspect-square ${
                  step >= 3 ? "bg-[#7950f2] text-white" : "bg-[#e7e7e7]"
                } rounded-full flex items-center justify-center text-[18px]`}
              >
                3
              </div>
            </div>
            <p className="text-center text-[20px] my-10 font-bold flex flex-col items-center">
              Step {step}: {messages[step - 1]}
            </p>
          </div>
          <div className="flex justify-between">
            <button
              onClick={() => {
                if (step > 1) {
                  setStep(step - 1);
                }
              }}
              className="bg-[#7950f2] text-white py-[10px] px-[15px] rounded-full text-sm font-bold "
            >
              Previous
            </button>
            <button
              onClick={() => {
                if (step < 3) {
                  setStep(step + 1);
                }
              }}
              className="bg-[#7950f2] text-white py-[10px] px-[15px] rounded-full text-sm font-bold"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
