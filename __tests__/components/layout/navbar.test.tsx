import { describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavCartLink } from "@/components/layout/nav-cart-link";
import { NavLinkList } from "@/components/layout/nav-link-list";
import { NavSearch } from "@/components/layout/nav-search";
import { NavUserSection } from "@/components/layout/nav-user-section";
import { MAIN_NAV_LINKS } from "@/lib/layout/layout-types";

// SignOutButton เรียก useRouter และ authClient ซึ่งต้องมี Next runtime
vi.mock("@/components/sign-out-button", () => ({
  SignOutButton: () => <button type="button">ออกจากระบบ</button>,
}));

describe("NavLinkList", () => {
  test("AC5 มีเมนูคอร์สทั้งหมดและคอร์สฟรี", () => {
    render(<NavLinkList links={MAIN_NAV_LINKS} activeHref={null} />);
    expect(
      screen.getByRole("link", { name: "คอร์สทั้งหมด" }).getAttribute("href"),
    ).toBe("/courses");
    expect(
      screen.getByRole("link", { name: "คอร์สฟรี" }).getAttribute("href"),
    ).toBe("/free-courses");
  });

  test("AC6 เมนูที่ active มี aria-current=page เมนูอื่นไม่มี", () => {
    render(<NavLinkList links={MAIN_NAV_LINKS} activeHref="/courses" />);
    expect(
      screen
        .getByRole("link", { name: "คอร์สทั้งหมด" })
        .getAttribute("aria-current"),
    ).toBe("page");
    expect(
      screen.getByRole("link", { name: "คอร์สฟรี" }).hasAttribute("aria-current"),
    ).toBe(false);
  });

  test("AC7 activeHref เป็น null ไม่มีเมนูไหน active", () => {
    const { container } = render(
      <NavLinkList links={MAIN_NAV_LINKS} activeHref={null} />,
    );
    expect(container.querySelector("[aria-current]")).toBeNull();
  });
});

describe("NavSearch", () => {
  test("AC7a มีช่องค้นหาที่มี label และ placeholder", () => {
    render(<NavSearch id="s" />);
    const input = screen.getByRole("searchbox", { name: "ค้นหาคอร์ส" });
    expect(input.getAttribute("placeholder")).toBe("ค้นหาคอร์ส…");
  });

  test("AC7b ไม่มี form ครอบ กด Enter แล้วไม่มีอะไรเกิดขึ้น", () => {
    render(<NavSearch id="s" />);
    const input = screen.getByRole("searchbox", { name: "ค้นหาคอร์ส" });
    expect(input.closest("form")).toBeNull();
    expect(() => fireEvent.keyDown(input, { key: "Enter" })).not.toThrow();
  });
});

describe("NavCartLink", () => {
  test("AC13 ตะกร้า 2 รายการ ลิงก์ไป /cart", () => {
    render(<NavCartLink count={2} />);
    const link = screen.getByRole("link", { name: "ตะกร้า 2 รายการ" });
    expect(link.getAttribute("href")).toBe("/cart");
    expect(link.getAttribute("data-testid")).toBe("nav-cart");
  });

  test("AC14 ตะกร้าว่างแสดง 0", () => {
    render(<NavCartLink count={0} />);
    expect(
      screen.getByRole("link", { name: "ตะกร้า 0 รายการ" }).textContent,
    ).toContain("0");
  });

  test("AC15 มากกว่า 99 รายการแสดง 99+", () => {
    render(<NavCartLink count={150} />);
    expect(screen.getByRole("link", { name: "ตะกร้า 99+ รายการ" })).toBeDefined();
  });
});

describe("NavUserSection", () => {
  test("AC8 ยังไม่เข้าสู่ระบบ เห็นเข้าสู่ระบบ/สมัครสมาชิก ไม่เห็นชื่อผู้ใช้", () => {
    render(<NavUserSection user={null} />);
    expect(
      screen.getByRole("link", { name: "เข้าสู่ระบบ" }).getAttribute("href"),
    ).toBe("/login");
    expect(
      screen.getByRole("link", { name: "สมัครสมาชิก" }).getAttribute("href"),
    ).toBe("/register");
    expect(screen.queryByTestId("nav-user-name")).toBeNull();
  });

  test("AC9 ผู้ใช้ทั่วไปเห็นชื่อ คอร์สของฉัน และออกจากระบบ แต่ไม่เห็นหลังบ้าน", () => {
    render(<NavUserSection user={{ name: "ผู้เรียน", role: "user" }} />);
    expect(screen.getByTestId("nav-user-name").textContent).toBe("ผู้เรียน");
    expect(
      screen.getByRole("link", { name: "คอร์สของฉัน" }).getAttribute("href"),
    ).toBe("/my-courses");
    expect(screen.getByRole("button", { name: "ออกจากระบบ" })).toBeDefined();
    expect(screen.queryByRole("link", { name: "เข้าสู่ระบบ" })).toBeNull();
    expect(screen.queryByRole("link", { name: "สมัครสมาชิก" })).toBeNull();
    expect(screen.queryByRole("link", { name: "หลังบ้าน" })).toBeNull();
  });

  test("AC10 ผู้ดูแลระบบเห็นลิงก์หลังบ้าน", () => {
    render(<NavUserSection user={{ name: "แอดมิน", role: "admin" }} />);
    expect(
      screen.getByRole("link", { name: "หลังบ้าน" }).getAttribute("href"),
    ).toBe("/admin");
  });

  test("AC11 ชื่อยาว 50 ตัวอักษรถูกตัดและอ่านชื่อเต็มจาก title", () => {
    const longName = "ก".repeat(50);
    render(<NavUserSection user={{ name: longName, role: "user" }} />);
    const name = screen.getByTestId("nav-user-name");
    expect(name.getAttribute("title")).toBe(longName);
    expect(name.className).toContain("truncate");
  });
});

describe("MobileMenu", () => {
  function renderMenu() {
    render(
      <MobileMenu>
        {/* กัน jsdom เปลี่ยนหน้า (ไม่รองรับ navigation) ตอนคลิกลิงก์ */}
        <a href="/courses" onClick={(event) => event.preventDefault()}>
          คอร์สทั้งหมด
        </a>
      </MobileMenu>,
    );
    return screen.getByRole("button", { name: "เปิดเมนู" });
  }

  test("AC18 เริ่มปิด กดแล้วเปิดและ aria-controls ชี้เมนู", () => {
    const button = renderMenu();
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("link", { name: "คอร์สทั้งหมด" })).toBeNull();

    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    const panel = document.getElementById(
      button.getAttribute("aria-controls") ?? "",
    );
    expect(panel?.hidden).toBe(false);
    expect(screen.getByRole("link", { name: "คอร์สทั้งหมด" })).toBeDefined();
  });

  test("AC19 Escape ปิดเมนูและคืน focus ให้ปุ่ม", () => {
    const button = renderMenu();
    fireEvent.click(button);
    screen.getByRole("link", { name: "คอร์สทั้งหมด" }).focus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });

  test("AC19 กดปุ่มซ้ำหรือคลิกลิงก์ในเมนูแล้วปิด", () => {
    const button = renderMenu();
    fireEvent.click(button);
    fireEvent.click(screen.getByRole("button", { name: "ปิดเมนู" }));
    expect(button.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(button);
    fireEvent.click(screen.getByRole("link", { name: "คอร์สทั้งหมด" }));
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });
});
