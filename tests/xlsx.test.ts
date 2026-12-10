import { describe, expect, it } from "vitest";
import { strFromU8, unzipSync } from "fflate";
import { buildXlsxWorkbook } from "../lib/xlsx";

describe("buildXlsxWorkbook", () => {
  it("creates an Excel workbook with escaped text and numeric cells", () => {
    const workbook = buildXlsxWorkbook([
      {
        name: "Progress",
        rows: [
          ["Subject", "Mastery"],
          ["Math & science\u0000", 82],
        ],
      },
    ]);
    const files = unzipSync(workbook);
    expect(Object.keys(files)).toContain("xl/workbook.xml");
    expect(Object.keys(files)).toContain("xl/worksheets/sheet1.xml");
    const xml = strFromU8(files["xl/worksheets/sheet1.xml"]);
    expect(xml).toContain("Math &amp; science");
    expect(xml).not.toContain("\u0000");
    expect(xml).toContain('<c r="B2"><v>82</v></c>');
    expect(strFromU8(files["xl/workbook.xml"])).toContain('name="Progress"');
  });
});
