"use client";

import { useRouter } from "next/navigation";

export default function Banner() {
  const router = useRouter();
  const handleBtn = () => {
    const password = prompt("Enter your password:");
    if (password === "1234") {
      router.push("/dashboard");
    }
  };
  return (
    <div className="text-center space-y-5 bg-linear-60 to-sky-100 from-sky-300 p-10">
      <div>Banner</div>
      <button
        onClick={handleBtn}
        className="px-4 py-2 bg-sky-300 text-white cursor-pointer hover:bg-black duration-200"
      >
        Share Story
      </button>
    </div>
  );
}
