// src/app/categories/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CategoriesRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (router) {
      router.replace("/export_catalogue");
    }
  }, [router]);

  return (
    <div className="w-full bg-[#fcfbf9] text-black min-h-screen flex flex-col items-center justify-center font-medium">
      <span className="text-[#947854] font-bold text-[14px]">Redirecting to Export Catalogue...</span>
    </div>
  );
}
