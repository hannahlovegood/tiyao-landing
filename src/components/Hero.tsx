"use client";

import { useState } from "react";
import { heroContent } from "@/data/stories";

export default function Hero() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const { h1, h2, socialProof } = heroContent;

  return (
    <section>
      <h1 className="text-left text-4xl font-bold font-sans pb-4">{h1}</h1>
      <div>
        <h2 className="text-xl">{h2}</h2>
      </div>
      <form className="mt-3 px-0" id="subscribe-form" onSubmit={handleSubmit}>
        <input
          className="appearance-none min-w-[80%] md:min-w-0 md:mr-3 bg-gray-50 text-gray-800 border rounded py-1 px-1 leading-tight focus:outline-none focus:bg-white w-80"
          type="email"
          placeholder="邮箱地址"
          required
        />
        <button
          className="rounded px-2 hover:brightness-125 gradient min-w-[80%] mt-2 md:min-w-0 md:mt-0 text-[1.2rem] w-full md:w-40 h-10 transition-all"
          type="submit"
        >
          订阅
        </button>
      </form>
      <div className="mt-3 text-base">
        {submitted ? (
          <>收到！去邮箱看看吧 ✨</>
        ) : (
          <>
            {socialProof.prefix}
            {socialProof.count}
            {socialProof.middle}
            <a href={socialProof.linkHref} className="underline">
              {socialProof.linkText}
            </a>
          </>
        )}
      </div>
    </section>
  );
}
