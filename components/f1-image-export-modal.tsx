"use client";

import React, { useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";

const LOGO_URL = "https://media.base44.com/images/public/69b87e9c6e1efd5a9a74241e/0bcbda8a2_rt18_formula1-icon.png";

interface F1ImageExportModalProps {
  output: string;
  onClose: () => void;
}

export default function F1ImageExportModal({ output, onClose }: F1ImageExportModalProps) {
  const { language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);

  if (!output) return null;

  // ハッシュタグやメンションを取り除いたものをプレビュー・画像に使う
  const cleanedOutput = output
    .split("\n")
    .filter((line) => !(line.includes("#f1") || line.includes("#formula1") || line.includes("@f1") || line.includes("@rt18")))
    .join("\n")
    .trimEnd();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cleanedOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Failed to copy text:", e);
    }
  };

  const handleExportJpeg = async () => {
    setExporting(true);
    try {
      const scale = 2;
      const width = 780 * scale;
      const paddingX = 56 * scale;
      const paddingTop = 48 * scale;
      const fontSize = 18 * scale;
      const lineHeight = fontSize * 1.6;
      const logoGap = 32 * scale;
      const logoH = 52 * scale;
      const paddingBottom = 48 * scale;

      const lines = cleanedOutput.split("\n");

      // Load logo first
      const logo = new window.Image();
      logo.crossOrigin = "anonymous";
      await new Promise<void>((resolve) => {
        logo.onload = () => resolve();
        logo.onerror = () => resolve();
        logo.src = LOGO_URL;
      });
      const logoAspect = logo.naturalWidth && logo.naturalHeight ? logo.naturalWidth / logo.naturalHeight : 3;
      const logoW = logoH * logoAspect;

      // Helper: measure wrapped lines using a temp canvas
      const wrapLine = (text: string, maxWidth: number, ctx: CanvasRenderingContext2D): string[] => {
        if (!text.trim()) return [""];
        const words = text.split(" ");
        const wrapped: string[] = [];
        let current = "";
        for (const word of words) {
          const test = current ? current + " " + word : word;
          if (ctx.measureText(test).width > maxWidth && current) {
            wrapped.push(current);
            current = word;
          } else {
            current = test;
          }
        }
        if (current) wrapped.push(current);
        return wrapped;
      };

      // Step 1: measure total text height on a temp canvas
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = width;
      tempCanvas.height = 100;
      const tempCtx = tempCanvas.getContext("2d");
      if (!tempCtx) throw new Error("Could not get 2d context for temp canvas");
      tempCtx.font = `${fontSize}px monospace`;
      const maxTextWidth = width - paddingX * 2;

      let totalLines = 0;
      lines.forEach((line) => {
        totalLines += wrapLine(line, maxTextWidth, tempCtx).length;
      });
      const textHeight = totalLines * lineHeight;

      // Step 2: compute canvas height to satisfy 4:5 ratio
      const contentHeight = paddingTop + textHeight + logoGap + logoH + paddingBottom;
      const requiredHeightFor45 = width * (5 / 4);
      const height = Math.max(contentHeight, requiredHeightFor45);

      // Step 3: draw on final canvas
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not get 2d context for final canvas");

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#111111";
      ctx.font = `${fontSize}px monospace`;
      ctx.textBaseline = "top";

      let y = paddingTop;
      lines.forEach((line) => {
        const wrappedLines = wrapLine(line, maxTextWidth, ctx);
        wrappedLines.forEach((wl) => {
          if (wl !== "") ctx.fillText(wl, paddingX, y);
          y += lineHeight;
        });
      });

      // Logo centered near bottom
      const logoX = (width - logoW) / 2;
      const logoY = height - paddingBottom - logoH;
      if (logo.naturalWidth) {
        ctx.drawImage(logo, logoX, logoY, logoW, logoH);
      }

      const link = document.createElement("a");
      link.download = "rt18_formula1.jpg";
      link.href = canvas.toDataURL("image/jpeg", 0.95);
      link.click();
    } catch (err) {
      console.error("Error exporting JPEG image:", err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 text-black"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
            <h3 className="font-semibold text-gray-900 text-[15px]">{language === "ja" ? "出力結果" : language === "zh" ? "输出结果" : language === "es" ? "Resultado" : language === "fr" ? "Résultat" : language === "de" ? "Ergebnis" : language === "it" ? "Risultato" : language === "pt" ? "Resultado" : language === "nl" ? "Resultaat" : language === "ko" ? "결과" : language === "ar" ? "النتائج" : language === "hu" ? "Eredmények" : language === "ro" ? "Rezultate" : language === "sk" ? "Výsledky" : language === "bg" ? "Резултати" : language === "hr" ? "Rezultati" : language === "sl" ? "Rezultati" : language === "lt" ? "Rezultatai" : language === "lv" ? "Rezultāti" : language === "no" ? "Resultater" : language === "fi" ? "Tulokset" : language === "da" ? "Resultater" : language === "sv" ? "Resultat" : language === "pl" ? "Wynik" : language === "tr" ? "Çıktı" : language === "ru" ? "Результат" : "Output"}</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-xs font-medium hover:bg-gray-200 transition-colors"
              >
                <span>{copied ? "✓" : "□"}</span>
                <span>{copied ? (language === "ja" ? "コピー済み" : language === "zh" ? "已复制" : language === "es" ? "Copiado" : language === "fr" ? "Copié" : language === "de" ? "Kopiert" : language === "it" ? "Copiato" : language === "pt" ? "Copiado" : language === "nl" ? "Gekopieerd" : language === "ko" ? "복사됨" : language === "ar" ? "تم النسخ" : language === "hu" ? "Másolva" : language === "ro" ? "Copiat" : language === "sk" ? "Skopírované" : language === "bg" ? "Копирано" : language === "hr" ? "Kopirano" : language === "sl" ? "Kopirano" : language === "lt" ? "Nukopijuota" : language === "lv" ? "Nokopēts" : language === "no" ? "Kopiert" : language === "fi" ? "Kopioitu" : language === "da" ? "Kopieret" : language === "sv" ? "Kopierat" : language === "pl" ? "Skopiowano" : language === "tr" ? "Kopyalandı" : language === "ru" ? "Скопировано" : "Copied") : language === "ja" ? "テキストコピー" : language === "zh" ? "复制文本" : language === "es" ? "Copiar texto" : language === "fr" ? "Copier le texte" : language === "de" ? "Text kopieren" : language === "it" ? "Copia testo" : language === "pt" ? "Copiar texto" : language === "nl" ? "Tekst kopiëren" : language === "ko" ? "텍스트 복사" : language === "ar" ? "نسخ النص" : language === "hu" ? "Szöveg másolása" : language === "ro" ? "Copiază textul" : language === "sk" ? "Kopírovať text" : language === "bg" ? "Копирай текста" : language === "hr" ? "Kopiraj tekst" : language === "sl" ? "Kopiraj besedilo" : language === "lt" ? "Kopijuoti tekstą" : language === "lv" ? "Kopēt tekstu" : language === "no" ? "Kopier tekst" : language === "fi" ? "Kopioi teksti" : language === "da" ? "Kopiér tekst" : language === "sv" ? "Kopiera text" : language === "pl" ? "Kopiuj tekst" : language === "tr" ? "Metni Kopyala" : language === "ru" ? "Копировать текст" : "Copy text"}</span>
              </button>
              <button
                onClick={handleExportJpeg}
                disabled={exporting}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-medium hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                <span>↓</span>
                <span>{exporting ? (language === "ja" ? "生成中..." : language === "zh" ? "生成中..." : language === "es" ? "Generando..." : language === "fr" ? "Génération en cours..." : language === "de" ? "Wird erstellt..." : language === "it" ? "Creazione in corso..." : language === "pt" ? "Criando..." : language === "nl" ? "Genereren..." : language === "ko" ? "생성 중..." : language === "ar" ? "جارٍ الإنشاء..." : language === "hu" ? "Létrehozás..." : language === "ro" ? "Se creează..." : language === "sk" ? "Vytvára sa..." : language === "bg" ? "Създава се..." : language === "hr" ? "Stvaranje..." : language === "sl" ? "Ustvarjanje..." : language === "lt" ? "Kuriama..." : language === "lv" ? "Tiek veidots..." : language === "no" ? "Oppretter..." : language === "fi" ? "Luodaan..." : language === "da" ? "Genererer..." : language === "sv" ? "Genererar..." : language === "pl" ? "Generowanie..." : language === "tr" ? "Oluşturuluyor..." : language === "ru" ? "Генерация..." : "Generating...") : language === "ja" ? "JPEG保存" : language === "zh" ? "保存 JPEG" : language === "es" ? "Guardar JPEG" : language === "fr" ? "Enregistrer en JPEG" : language === "de" ? "Als JPEG speichern" : language === "it" ? "Salva come JPEG" : language === "pt" ? "Salvar como JPEG" : language === "nl" ? "Opslaan als JPEG" : language === "ko" ? "JPEG로 저장" : language === "ar" ? "حفظ بصيغة JPEG" : language === "hu" ? "JPEG mentése" : language === "ro" ? "Salvează JPEG" : language === "sk" ? "Uložiť JPEG" : language === "bg" ? "Запази JPEG" : language === "hr" ? "Spremi JPEG" : language === "sl" ? "Shrani JPEG" : language === "lt" ? "Išsaugoti JPEG" : language === "lv" ? "Saglabāt JPEG" : language === "no" ? "Lagre JPEG" : language === "fi" ? "Tallenna JPEG" : language === "da" ? "Gem JPEG" : language === "sv" ? "Spara JPEG" : language === "pl" ? "Zapisz JPEG" : language === "tr" ? "JPEG Kaydet" : language === "ru" ? "Сохранить JPEG" : "Save JPEG"}</span>
              </button>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="text-gray-500">×</span>
              </button>
            </div>
          </div>

          {/* Text preview */}
          <div className="flex-1 overflow-y-auto p-5 bg-white">
            <pre className="whitespace-pre-wrap text-[13px] leading-relaxed text-gray-800 font-mono">
              {cleanedOutput}
            </pre>
          </div>
      </div>
    </div>
  );
}
