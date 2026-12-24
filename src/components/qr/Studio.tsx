import { useState } from "react";
import QR from "qrcode";
import jsQR from "jsqr";
import { jsPDF } from "jspdf";
import { parseLabels } from "@/lib/labels";

const examples = [
  "label,data\nTable 01,https://example.com/menu/1\nTable 02,https://example.com/menu/2",
  "Guest WiFi,WIFI:T:WPA;S:Cafe;P:example123;;",
  'Contact,"BEGIN:VCARD\r\nVERSION:3.0\r\nFN:Alex Example\r\nTEL:+12025550123\r\nEND:VCARD"',
  "SKU 001,https://example.com/product/001\nSKU 002,https://example.com/product/002",
];
export default function Studio({ en }: { en: boolean }) {
  const t = (id: string, eng: string) => (en ? eng : id);
  const [csv, set] = useState(examples[0]);
  const [busy, working] = useState(false);
  const [status, msg] = useState("");
  const [result, save] = useState<{ pdf: jsPDF; images: string[]; count: number }>();
  const reset = (value: string) => {
    set(value);
    save(undefined);
    msg("");
  };
  const invalid = t(
    "Periksa CSV. Maksimal 200 baris, nama 32 karakter dan isi 500 byte.",
    "Check CSV. Up to 200 rows, 32 characters per label and 500 bytes per value.",
  );
  async function generate() {
    working(true);
    save(undefined);
    let row = 0;
    try {
      const rows = parseLabels(csv);
      const pdf = new jsPDF();
      const images: string[] = [];
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
      for (const [i, [name, data]] of rows.entries()) {
        row = i + 1;
        if (i % 4 === 0) {
          msg(t("Memeriksa ", "Checking ") + row + " / " + rows.length);
          await new Promise((r) => setTimeout(r, 1));
        }
        await QR.toCanvas(canvas, data, { width: 420, margin: 4, errorCorrectionLevel: "M" });
        const pixels = ctx.getImageData(0, 0, 420, 420);
        if (jsQR(pixels.data, 420, 420, { inversionAttempts: "dontInvert" })?.data !== data)
          throw Error();
        const x = 12 + (i % 3) * 62,
          y = 13 + Math.floor((i % 12) / 3) * 68;
        if (i && i % 12 === 0) pdf.addPage();
        const image = canvas.toDataURL();
        pdf.setDrawColor(210);
        pdf.rect(x, y, 62, 68);
        pdf.addImage(image, "PNG", x + 6, y + 3, 50, 50, undefined, "FAST");
        canvas.height = 80;
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, 420, 80);
        ctx.fillStyle = "black";
        ctx.textAlign = "center";
        ctx.font = "bold 28px Arial";
        ctx.fillText(name, 210, 46, 410);
        pdf.addImage(canvas.toDataURL(), "PNG", x + 5, y + 54, 52, 10, undefined, "FAST");
        if (i < 12) images.push(image);
      }
      save({ pdf, images, count: rows.length });
      msg(
        rows.length +
          t(" QR terbaca. Uji satu cetakan dulu.", " codes decoded. Test one printed copy first."),
      );
    } catch (e) {
      msg(
        row
          ? t("Gagal memeriksa baris ", "Could not verify row ") + row
          : invalid + (e instanceof Error && /^\d+$/.test(e.message) ? " #" + e.message : ""),
      );
    } finally {
      working(false);
    }
  }
  return (
    <section className="mx-auto max-w-5xl p-4 pb-14">
      <h2 className="text-3xl font-bold tracking-tight">QRku Print Studio</h2>
      <p className="mt-2 text-muted-foreground">
        {t(
          "Buat hingga 200 QR di browser. Cetak 12 label per lembar A4.",
          "Create up to 200 codes in your browser. Print 12 labels per A4 sheet.",
        )}
      </p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <fieldset disabled={busy} className="min-w-0 space-y-4">
          <legend className="mb-2 font-semibold">{t("Contoh bisnis", "Business examples")}</legend>
          <div className="flex flex-wrap gap-2">
            {["Menu", "WiFi", t("Kartu nama", "Contact"), t("Produk", "Product")].map((v, i) => (
              <button
                key={i}
                className="rounded-full border px-4 py-2 hover:bg-muted"
                onClick={() => {
                  if (
                    examples.includes(csv) ||
                    !csv ||
                    confirm(t("Ganti data dengan contoh?", "Replace data with example?"))
                  )
                    reset(examples[i]);
                }}
              >
                {v}
              </button>
            ))}
          </div>
          <label className="block text-sm">
            {t("Unggah CSV untuk mengganti data", "Upload CSV to replace data")}
            <input
              className="mt-2 block w-full file:mr-3 file:rounded-md file:bg-muted file:p-2"
              type="file"
              accept=".csv"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                e.target.value = "";
                working(true);
                try {
                  if (file.size > 250000) throw Error();
                  reset(await file.text());
                } catch {
                  reset("");
                  msg(invalid);
                } finally {
                  working(false);
                }
              }}
            />
          </label>
          <label className="block text-sm">
            {t("Nama,isi · satu label per baris", "Label,data · one label per row")}
            <textarea
              spellCheck={false}
              className="mt-2 block w-full rounded-xl border bg-background p-3 font-mono text-sm"
              rows={7}
              value={csv}
              onChange={(e) => reset(e.target.value)}
            />
          </label>
          <button
            className="w-full rounded-xl bg-primary p-3 font-semibold text-primary-foreground disabled:opacity-50"
            onClick={generate}
          >
            {t("Buat dan cek QR", "Generate and verify")}
          </button>
          <p role="status">{status}</p>
          {result && (
            <button
              className="w-full rounded-xl border border-primary p-3 font-bold"
              onClick={() => result.pdf.save("qrku-a4.pdf")}
            >
              {t("Unduh", "Download")} PDF · {Math.ceil(result.count / 12)} A4
            </button>
          )}
        </fieldset>
        <div className="rounded-2xl bg-muted p-5">
          <h3 className="mb-3 font-semibold">{t("Lembar pertama", "First sheet")} · A4</h3>
          <div className="grid aspect-[210/297] grid-cols-3 grid-rows-4 bg-white p-[5%] text-black shadow-sm">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="flex min-w-0 flex-col items-center justify-center border border-dashed border-gray-200"
              >
                {result?.images[i] ? (
                  <>
                    <img className="w-4/5" alt={"QR " + (i + 1)} src={result.images[i]} />
                    <span className="max-w-full truncate px-1 text-xs">
                      {parseLabels(csv)[i][0]}
                    </span>
                  </>
                ) : (
                  <span className="text-xs text-gray-400">{i + 1}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
