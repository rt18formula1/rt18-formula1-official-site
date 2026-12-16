import F1JolpicaClient from "@/components/f1-jolpica-client";
import F1DatabaseRoundModal from "@/components/f1-database-round-modal";
import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "ja",
  title: "F1データベース｜rt18_formula1",
  description: "F1のスケジュール、レース結果、ドライバー、チーム情報を確認できるデータベースです。",
});

export default function F1DatabasePage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <F1JolpicaClient />
    </div>
  );
}
