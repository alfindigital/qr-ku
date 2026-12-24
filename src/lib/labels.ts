import Papa from "papaparse";
export function parseLabels(csv: string) {
  if (csv.length > 250000) throw Error();
  const parsed = Papa.parse<string[]>(csv, { delimiter: ",", skipEmptyLines: "greedy" });
  const rows = parsed.data;
  if (rows[0]?.join(",").toLowerCase() === "label,data") rows.shift();
  if (parsed.errors.length || !rows.length || rows.length > 200) throw Error();
  rows.forEach(([name, data, ...rest], i) => {
    if (
      !name.trim() ||
      !data?.trim() ||
      rest.length ||
      name.length > 32 ||
      /[\r\n]/.test(name) ||
      new TextEncoder().encode(data).length > 500
    )
      throw Error(String(i + 1));
  });
  return rows;
}
