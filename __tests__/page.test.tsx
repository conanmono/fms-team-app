import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { HomeHero } from "@/components/home/home-hero";

// หน้าแรกย้ายไป (front) และจะมีส่วน async ที่ RTL render ไม่ได้ จึงตรวจ HomeHero แทน (spec ข้อ 8)
test("AC21 หน้าแรกมี h1 เดียวที่บอกว่าสอนเขียนโปรแกรมออนไลน์", () => {
  render(<HomeHero />);
  const headings = screen.getAllByRole("heading", { level: 1 });
  expect(headings).toHaveLength(1);
  expect(headings[0].textContent).toContain("เรียนเขียนโปรแกรมออนไลน์");
});

test("AC21 ปุ่มดูคอร์สทั้งหมดไป /courses", () => {
  render(<HomeHero />);
  expect(
    screen.getByRole("link", { name: /ดูคอร์สทั้งหมด/ }).getAttribute("href"),
  ).toBe("/courses");
});

test("ปุ่มลองเรียนฟรีไป /free-courses", () => {
  render(<HomeHero />);
  expect(
    screen.getByRole("link", { name: "ลองเรียนฟรี" }).getAttribute("href"),
  ).toBe("/free-courses");
});

test("AC22 ช่องค้นหาส่ง q ไป /courses และจำกัด 100 ตัวอักษร", () => {
  render(<HomeHero />);
  const input = screen.getByRole("searchbox", { name: "ค้นหาคอร์ส" });
  expect(input.getAttribute("name")).toBe("q");
  expect(input.getAttribute("maxLength")).toBe("100");
  expect(input.closest("form")?.getAttribute("action")).toBe("/courses");
});
