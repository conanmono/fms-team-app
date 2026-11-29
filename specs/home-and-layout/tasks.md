# Tasks: หน้าแรก, Navbar และ Footer (Home & Storefront Layout)

- **Spec:** [spec.md](spec.md)
- **Plan:** [plan.md](plan.md)
- **Status:** Approved (2026-11-29) ยังไม่เริ่มพัฒนา

1 task = 1 branch = 1 PR ทุก task ทำตาม spec และ plan ฉบับที่อนุมัติแล้วเท่านั้น
ถ้าพบว่า spec กำกวมหรือขัดกับโค้ดจริง ให้หยุดแล้วแจ้งทีม ห้ามแก้ AC หรือ contract เองเพื่อให้งานผ่าน

## 1. Task board

| ID | Task | Owner | Status | Depends on | FR / AC | Decision ที่ใช้ |
|---|---|---|---|---|---|---|
| T1 | Contract กลาง: type และ const | Akenarin Komkoon | Blocked | course-catalog T1 | ทุก FR | – |
| T2 | กติกา pure: เมนู active, ตัวนับตะกร้า, ปี, ช่วง 30 วัน, เรียงยอดขาย | Akenarin Komkoon | Blocked | T1 | FR-02, FR-04, FR-08, FR-09 / AC6, AC7, AC13–AC15, AC27, AC27a, AC27b, AC28, AC32, AC37 | – |
| T3 | Component ของ navbar | Akenarin Komkoon | Blocked | T2 | FR-02–FR-05 / AC4–AC20 (ยกเว้น AC12 ทั้ง flow, AC16) | D5, D6, D7 |
| T4 | Footer, layout รวม, ฟอนต์ และ metadata | Akenarin Komkoon | Blocked | T2, T3 | FR-01, FR-09, FR-10 / AC1–AC3, AC12, AC20, AC36–AC38 | D3, D4 |
| T5 | Data layer หน้าแรก และ integration test | Akenarin Komkoon | Blocked | T2, course-catalog T3, T5 | FR-07, FR-08 / AC24, AC26, AC27, AC27a, AC29, AC30 | D2 |
| T6 | Component ของหน้าแรก | Akenarin Komkoon | Blocked | T1, course-catalog T6 | FR-06–FR-08 / AC21–AC26, AC31–AC35 | – |
| T7 | ประกอบหน้า `/` และตรวจทั้ง flow | Akenarin Komkoon | Blocked | T4, T5, T6 | ทุก FR / AC1–AC38 | D1 |

T1 ขึ้นกับ course-catalog T1 เพราะ `home-types.ts` import `CourseSummary` เมื่อ course-catalog T1 merge แล้ว T1 เปลี่ยนเป็น Ready

## 2. ลำดับและงานที่ทำขนานได้

```
course-catalog:  T1 ──────────── T3, T5 ─────────── T6
                  │                 │                 │
รอบ 0            T1                 │                 │
                  │                 │                 │
รอบ 1            T2                 │                 │
                ┌─┴────────┐        │                 │
รอบ 2          T3          T5 ◄─────┘          T6 ◄──┘  (T6 เริ่มได้ตั้งแต่หลัง T1)
                │           │                    │
รอบ 3          T4           │                    │
                └───────────┼────────────────────┘
รอบ 4                      T7
```

- T3 และ T5 ไม่มีไฟล์ซ้อนกัน ทำพร้อมกันได้ T6 ทำพร้อมกับ T2–T5 ได้ถ้า course-catalog T6 merge แล้ว
- T4 ต้องรอ T3 เพราะ `StorefrontShell` ประกอบ `SiteHeader`
- T7 เป็นงานรวม ต้องรอ T4, T5 และ T6 merge ครบ
- ถ้า course-catalog ยังไม่คืบ ทำ T1 (ส่วน `layout-types.ts`) → T2 → T3 → T4 ได้ก่อน: navbar และ footer จะขึ้นในทุกหน้า `(front)` แม้ยังไม่มีหน้าแรกใหม่ ในกรณีนี้ให้แยก T1 เป็น T1a (`layout-types.ts`) และ T1b (`home-types.ts`) ตกลงกันในทีมก่อนเริ่ม

## 3. ไฟล์ที่ใช้ร่วมกัน

| ไฟล์ | เจ้าของ | กติกา |
|---|---|---|
| `src/lib/layout/layout-types.ts`, `src/lib/home/home-types.ts` | T1 | หลัง T1 merge ห้ามแก้ ถ้าจำเป็นต้องตกลงกันทั้งทีมแล้วแก้เป็น PR แยก |
| `src/lib/shared/date-range.ts` | T2 | US-12 จะใช้ต่อ ห้ามเปลี่ยน signature โดยไม่แจ้ง |
| `src/lib/repositories.ts` | course-catalog T5 | T5 ของ spec นี้เพิ่มเฉพาะ key `home` |
| `src/lib/course/course-mapper.ts` | course-catalog T3 | ต้องมี `courseSummaryInclude` ตาม D2 ถ้ายังไม่มีให้ขอเจ้าของ course-catalog เพิ่มเป็น PR แยก ห้ามแก้เองใน T5 |
| `src/components/course/course-card.tsx` | course-catalog T6 | T6 ของ spec นี้ใช้เท่านั้น ห้ามแก้ |
| `src/app/layout.tsx`, `src/app/globals.css` | T4 | task อื่นห้ามแตะ |
| `.claude/skills/verify/feature-map.md` | T7 | แก้เฉพาะแถว F1 |
| `specs/home-and-layout/` | เจ้าของ spec | แก้ผ่าน PR แยก ไม่รวมใน PR ของ task |

## 4. รายละเอียด task

### T1: Contract กลาง
- **Objective:** สร้าง type และ const ตาม plan.md ข้อ 2 ไม่มี logic
- **Allowed changes:** `src/lib/layout/layout-types.ts`, `src/lib/home/home-types.ts`
- **Deliverables:** PR ที่ type-check ผ่าน ชื่อ ค่า และ field ตรงกับ plan.md ข้อ 2 ทุกตัว (`SITE_NAME`, `MAIN_NAV_LINKS`, `FOOTER_LINKS`, `POPULAR_COURSE_LIMIT = 6`, `POPULAR_WINDOW_DAYS = 30`)
- **Done when:** quality gate ผ่าน และทีมที่จะทำ T2–T6 อ่าน contract แล้วไม่มีข้อคัดค้าน

### T2: กติกา pure
- **Objective:** เขียน `activeNavHref`, `formatCartCount`, `copyrightYear`, `businessWindowStart`, `rankPopularCourses` พร้อม unit test
- **Allowed changes:** `src/lib/layout/nav-rules.ts`, `src/lib/shared/date-range.ts`, `src/lib/home/popular-courses.ts`, `__tests__/lib/layout/nav-rules.test.ts`, `__tests__/lib/shared/date-range.test.ts`, `__tests__/lib/home/popular-courses.test.ts`
- **ห้ามแตะ:** `src/lib/shared/clock.ts` (ใช้ `toDateKey`, `toBusinessYear`, `DAY_MS` ที่มีอยู่)
- **Tests:** TC-H-01–08
- **Done when:** AC6, AC7, AC13–AC15, AC27a, AC27b, AC28, AC32, AC37 มีเทสต์ที่ผ่าน รวมค่าขอบ 99/100, 23:59:59/00:00 เวลาไทย และ array ต้นทางไม่ถูกแก้

### T3: Component ของ navbar
- **Objective:** สร้าง `NavLinkList`, `NavLinks`, `NavSearch`, `NavCartLink`, `NavUserSection`, `MobileMenu`, `SiteHeader` ตาม plan.md ข้อ 3 พร้อม component test
- **Allowed changes:** `src/components/layout/nav-link-list.tsx`, `nav-links.tsx`, `nav-search.tsx`, `nav-cart-link.tsx`, `nav-user-section.tsx`, `mobile-menu.tsx`, `site-header.tsx`, `__tests__/components/layout/` (ไฟล์เทสต์ของแต่ละตัว)
- **ห้ามแตะ:** `src/app/`, `src/lib/` (ใช้ของ T1, T2 เท่านั้น)
- **ข้อกำหนดสำคัญ:** `"use client"` เฉพาะ `NavLinks` และ `MobileMenu`, `NavLinks` ใน `SiteHeader` ต้องอยู่ใน `<Suspense>` ตาม plan.md ข้อ 5, test id `nav-cart` / `nav-user-name` ห้ามเปลี่ยนชื่อ, ทุกลิงก์และปุ่มมี `focus-visible` ring
- **Tests:** component test ของ navbar ตาม plan.md ข้อ 6
- **Done when:** AC4–AC11, AC13–AC15, AC17–AC19 มีเทสต์ที่ผ่าน

### T4: Footer, layout รวม, ฟอนต์ และ metadata
- **Objective:** สร้าง footer และ `StorefrontShell` แล้วผูกเข้ากับ `(front)` และ `(auth)` พร้อมปรับ layout ราก
- **Allowed changes:** `src/components/layout/site-footer.tsx`, `footer-copyright.tsx`, `storefront-shell.tsx`, `src/app/(front)/layout.tsx`, `src/app/(auth)/layout.tsx`, `src/app/layout.tsx`, `src/app/globals.css` (เฉพาะ `font-family` ของ `body`), `__tests__/components/layout/site-footer.test.tsx`
- **ห้ามแตะ:** `src/app/page.tsx` (ย้ายใน T7), `next.config.ts`
- **Tests:** component test ของ `SiteFooter`, manual: เปิดหน้าใดก็ได้ใน `(front)` แล้วเห็น navbar/footer, skip link, `lang="th"`, ฟอนต์ไทยถูกใช้ (ดูใน DevTools → Computed → font-family)
- **Done when:** AC1–AC3, AC12, AC20, AC36–AC38 ตรวจแล้ว, `next build` ไม่มี blocking-route error จาก `FooterCopyright` หรือ `NavLinks`, ผ่าน `security-reviewer`

### T5: Data layer หน้าแรก และ integration test
- **Objective:** สร้าง `createPrismaHomeRepository` ตาม plan.md ข้อ 4 แล้วลงทะเบียนเป็น `repos.home`
- **Allowed changes:** `src/lib/home/home-repository.ts`, `src/lib/repositories.ts` (เฉพาะ key `home`), `__tests__/lib/home/home-repository.test.ts`
- **ห้ามแตะ:** `prisma/schema.prisma`, `prisma/seed.ts`, `generated/`, `prisma/*.db`, `src/lib/course/`
- **Tests:** TC-H-09–13 บน `prisma/test.db` (`npm run db:test:setup`)
- **Done when:** AC24, AC26, AC27, AC27a, AC29, AC30 มี integration test ที่ผ่าน, เทสต์ไม่ชี้ `dev.db` และไม่ import `container.ts`, ข้อมูลที่สร้างถูกลบใน teardown, ผ่าน `security-reviewer`

### T6: Component ของหน้าแรก
- **Objective:** สร้าง `HomeHero`, `CategoryGrid`, `PopularCourseList`, `SectionErrorBoundary` และ skeleton ของสองส่วนข้อมูล พร้อม component test ด้วย props ปลอม
- **Allowed changes:** `src/components/home/home-hero.tsx`, `category-grid.tsx`, `popular-course-list.tsx`, `section-error-boundary.tsx`, `home-skeletons.tsx`, `__tests__/components/home/` (ไฟล์เทสต์ของแต่ละตัว)
- **ห้ามแตะ:** `src/lib/` (ใช้ type จาก T1 เท่านั้น ไม่เรียก repository), `src/components/course/`
- **Tests:** component test ของหน้าแรกตาม plan.md ข้อ 6
- **Done when:** AC21–AC26, AC31–AC34 มีเทสต์ที่ผ่าน และ `SectionErrorBoundary` ไม่แสดง `error.message` (AC35)

### T7: ประกอบหน้า `/` และตรวจทั้ง flow
- **Objective:** ประกอบ `src/app/(front)/page.tsx` ตาม plan.md ข้อ 5, ลบหน้า template แล้วตรวจ AC1–AC38 ในแอปจริง
- **Allowed changes:** `src/app/(front)/page.tsx`, ลบ `src/app/page.tsx`, `public/next.svg`, `public/vercel.svg`, `__tests__/page.test.tsx` (เปลี่ยนไปตรวจ `h1` ของ `HomeHero` ตาม plan.md ข้อ 6), `.claude/skills/verify/feature-map.md` (แถว F1)
- **ห้ามแตะ:** `src/app/layout.tsx`, `next.config.ts`, component ของ T3/T4/T6 (ถ้าต้องแก้ให้เปิด PR แยกของ task นั้น)
- **Tests:** manual ตาม plan.md ข้อ 6 และ skill `verify` (`next build`, smoke `/` และ `/courses`, flow F1 ทั้งจอ 375px และ 1280px, คีย์บอร์ดอย่างเดียว)
- **Done when:** AC1–AC38 ตรวจแล้วมีหลักฐานในรายงาน verify, `next build` ผ่าน, ไม่มี hydration warning ใน console, ตาราง Traceability ใน spec.md ครบทุกแถว, PR อธิบายเหตุที่เปลี่ยน `page.test.tsx`

## 5. Definition of Done (ทุก task)
- แก้เฉพาะไฟล์ใน Allowed changes
- Quality gate ผ่าน: lint, typegen + tsc, `vitest run`
- `code-reviewer` ให้ผล `APPROVED` โดยอ้าง `specs/home-and-layout/spec.md` และ task ที่ทำ
- task ที่แตะ `src/` รัน skill `verify` ก่อน commit และใส่บรรทัด `Verified:` ใน commit message
- PR ระบุ task ID, FR และ AC ที่ครอบคลุม, TC ที่เพิ่ม, และส่วนที่ต่างจาก spec (ถ้ามี ต้องได้รับอนุมัติก่อน)
- ปรับ Status ของ task ในตารางข้อ 1 ใน PR เดียวกัน

## 6. Prompt สำหรับเริ่ม task
ทุกคนใช้ prompt เดียวกัน เปลี่ยนเฉพาะ task ID

```
อ่านไฟล์ต่อไปนี้ก่อน:
- specs/home-and-layout/spec.md
- specs/home-and-layout/plan.md
- specs/home-and-layout/tasks.md
- specs/course-catalog/plan.md (ข้อ 2–5: CourseSummary, repository, composition root)

ทำ task T2 เท่านั้น

กติกา:
- ทำตาม spec และ contract ใน plan.md ข้อ 2 ห้ามแก้ type กลาง
- แก้เฉพาะไฟล์ใน Allowed changes ของ task
- ห้ามแก้ acceptance criteria หรือค่าที่คาดหวังในเทสต์เพื่อให้ผ่าน
- ถ้า spec กำกวมหรือขัดกับโค้ดจริง ให้หยุดแล้วรายงาน

ก่อนจบงาน:
1. รัน quality gate
2. ส่ง diff ให้ code-reviewer พร้อม path ของ spec
3. แก้ finding ระดับ Critical/High แล้วรัน gate ซ้ำ
4. รัน skill verify แล้วสรุปผลพร้อมบรรทัด Verified:
```
