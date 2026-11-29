import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { CopyrightText } from "@/components/layout/footer-copyright";
import { SiteFooter } from "@/components/layout/site-footer";

test("AC36 footer มีชื่อแพลตฟอร์มและลิงก์หลัก 4 ลิงก์", () => {
  render(<SiteFooter />);
  expect(screen.getAllByText("CodingThailand Academy", { exact: false }).length).toBeGreaterThan(0);
  const expected = [
    ["คอร์สทั้งหมด", "/courses"],
    ["คอร์สฟรี", "/free-courses"],
    ["ตะกร้า", "/cart"],
    ["คอร์สของฉัน", "/my-courses"],
  ];
  for (const [name, href] of expected) {
    expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(href);
  }
});

test("AC37 ข้อความลิขสิทธิ์แสดงปีที่ได้รับ", () => {
  render(<CopyrightText year={2027} />);
  expect(screen.getByText(/© 2027 CodingThailand Academy/)).toBeDefined();
});
