import { Suspense } from "react";
import { ShopClient } from "@/components/shop/shop-client";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop",
  language: "ja",
  title: "ショップ｜rt18_formula1",
  description: "rt18_formula1のデジタルコンテンツ、グッズ、イラストコミッションのショップです。",
});

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black" /></div>}>
      <ShopClient />
    </Suspense>
  );
}