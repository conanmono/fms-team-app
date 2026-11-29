# Implementation Plan: หน้าแรก, Navbar และ Footer (Home & Storefront Layout)

- **Spec:** [spec.md](spec.md) (FR-01–FR-10, AC1–AC38)
- **Tasks:** [tasks.md](tasks.md)
- **Status:** Approved (2026-11-29)
- **ADR:** 0001 Repository pattern + composition root (course-catalog อ้างถึง แต่ยังไม่มีไฟล์ `docs/adr/` ใน repo ใช้ตามที่ course-catalog plan.md ข้อ 1–4 อธิบาย)

เอกสารนี้บอกว่า **จะสร้างอย่างไร** ถ้า plan ขัดกับ spec ให้ถือ spec เป็นหลัก แล้วแก้ plan
plan นี้ไม่เพิ่ม requirement ใหม่ ทุกหัวข้ออ้างกลับไปที่ FR/AC ของ spec

## 1. ภาพรวม

```
src/app/layout.tsx                       <html lang="th"> + ฟอนต์ไทย + metadata (FR-10)
 ├─ src/app/(front)/layout.tsx           ─┐
 └─ src/app/(auth)/layout.tsx            ─┴─ <StorefrontShell> (FR-01, Q1)
                                               ├─ SkipLink → #main-content          (AC20)
                                               ├─ SiteHeader                         (FR-02–FR-05)
                                               │    ├─ Logo → /
                                               │    ├─ <Suspense> NavLinks ("use client", usePathname)
                                               │    ├─ NavSearch (input ไม่มี form → Enter ไม่ทำอะไร, AC7b)
                                               │    ├─ NavCartLink count={0}         (รอ US-03)
                                               │    ├─ NavUserSection user={null}    (รอ US-01)
                                               │    └─ MobileMenu ("use client") ห่อลิงก์ชุดเดียวกันเป็น children
                                               ├─ <main id="main-content">{children}</main>
                                               └─ SiteFooter
                                                    └─ <Suspense> FooterCopyright (connection() + Clock)
src/app/(front)/page.tsx                 หน้าแรก (FR-06–FR-08)
 ├─ HomeHero (static shell, next/form → /courses)
 ├─ SectionErrorBoundary > <Suspense> CategorySection  → container.repos.home.listCategoryTiles()
 └─ SectionErrorBoundary > <Suspense> PopularSection   → container.repos.home.listPopularCourses(since, 6)
```

- อ่านข้อมูลอย่างเดียว ไม่มี Server Action, Route Handler หรือการแก้ schema
- กติกาที่คำนวณได้ (เมนู active, ตัวนับตะกร้า, ช่วง 30 วัน, เรียงยอดขาย, ปี) เป็น pure function ใน `src/lib/` เทสต์ได้โดยไม่ render
- DB เข้าถึงผ่าน repository ที่รับ `PrismaClient` และลงทะเบียนใน composition root ที่ course-catalog T5 สร้างไว้

## 2. Contract กลาง (ส่งมอบใน T1)
task ที่ทำขนานกันพึ่ง type ชุดนี้ จึงต้อง merge ก่อนแยกงาน หลัง T1 merge แล้ว การแก้ต้องตกลงกันทั้งทีมก่อน

```ts
// src/lib/layout/layout-types.ts
import type { UserRole } from "@/lib/shared/status"

export const SITE_NAME = "CodingThailand Academy"            // Q2
export type NavLink = { href: string; label: string }
export const MAIN_NAV_LINKS: readonly NavLink[] = [            // Q3, AC5
  { href: "/courses", label: "คอร์สทั้งหมด" },
  { href: "/free-courses", label: "คอร์สฟรี" },
]
export const FOOTER_LINKS: readonly NavLink[] = [              // Q8, AC36
  { href: "/courses", label: "คอร์สทั้งหมด" },
  { href: "/free-courses", label: "คอร์สฟรี" },
  { href: "/cart", label: "ตะกร้า" },
  { href: "/my-courses", label: "คอร์สของฉัน" },
]
/** ข้อมูลผู้ใช้ที่ navbar รับได้ ห้ามเพิ่ม email, id หรือ token (spec ข้อ 4) */
export type NavUser = { name: string; role: UserRole }

// src/lib/home/home-types.ts
import type { CourseSummary } from "@/lib/course/course-types"

export const POPULAR_COURSE_LIMIT = 6                          // Q7
export const POPULAR_WINDOW_DAYS = 30                          // Q6
export type CategoryTile = { name: string; slug: string; courseCount: number }
export type PopularCandidate = { course: CourseSummary; salesCount: number }
export type HomeRepository = {
  listCategoryTiles(): Promise<CategoryTile[]>
  listPopularCourses(since: Date, limit: number): Promise<CourseSummary[]>
}
```

Props ของ component:
- `NavLinkList({ links: readonly NavLink[]; activeHref: string | null })`
- `NavCartLink({ count: number })`, `NavUserSection({ user: NavUser | null })`
- `MobileMenu({ children: React.ReactNode })`
- `CategoryGrid({ categories: CategoryTile[] })`, `PopularCourseList({ courses: CourseSummary[] })`

## 3. ไฟล์ที่เพิ่มหรือแก้

| ไฟล์ | export | รายละเอียด | Task |
|---|---|---|---|
| `src/lib/layout/layout-types.ts` | ตามข้อ 2 | type และ const | T1 |
| `src/lib/home/home-types.ts` | ตามข้อ 2 | type และ const | T1 |
| `src/lib/layout/nav-rules.ts` | `activeNavHref(pathname: string \| null, links: readonly NavLink[]): string \| null` | pure: ตรงตัว หรือขึ้นต้นด้วย `href + "/"` (`/courses-x` ไม่นับ), `/` และ `null` คืน `null` (AC6, AC7) search params ไม่อยู่ใน pathname อยู่แล้ว | T2 |
| | `formatCartCount(count: number): string` | pure: `0`–`99` เป็นตัวเลข, `>99` เป็น `"99+"`, ค่าติดลบหรือไม่ใช่จำนวนเต็มเป็น `"0"` (AC13–AC15) | T2 |
| | `copyrightYear(clock: Clock): number` | pure: `toBusinessYear(clock())` จาก `@/lib/shared/clock` (AC37) | T2 |
| `src/lib/shared/date-range.ts` | `businessWindowStart(now: Date, days: number): Date` | pure: เวลา 00:00 ตามเวลาไทยของวันที่ `days - 1` วันก่อนวันนี้ (`toDateKey` ของ `now - (days-1) × DAY_MS` แล้วต่อ `T00:00:00+07:00`) Asia/Bangkok ไม่มี DST จึงใช้ offset คงที่ได้ ตั้งใจให้ US-12 ใช้ตัวเดียวกัน (AC27a, AC27b) | T2 |
| `src/lib/home/popular-courses.ts` | `rankPopularCourses(candidates: readonly PopularCandidate[], limit: number): CourseSummary[]` | pure: `salesCount` มากไปน้อย → `createdAt` ใหม่ไปเก่า → `id` มากไปน้อย แล้วตัดเหลือ `limit` คืน array ใหม่ (AC27, AC28, Q6a) | T2 |
| `src/lib/home/home-repository.ts` | `createPrismaHomeRepository(db: PrismaClient): HomeRepository` | ดูข้อ 4 | T5 |
| `src/lib/repositories.ts` | เพิ่ม `home: HomeRepository` | แก้เฉพาะ key `home` (ไฟล์ของ course-catalog T5) | T5 |
| `src/components/layout/nav-link-list.tsx` | `NavLinkList` | ลิงก์ + `aria-current="page"` ตาม `activeHref` | T3 |
| `src/components/layout/nav-links.tsx` | `NavLinks` | `"use client"` เรียก `usePathname()` + `activeNavHref` แล้ว render `NavLinkList` | T3 |
| `src/components/layout/nav-search.tsx` | `NavSearch` | `<label class="sr-only">ค้นหาคอร์ส</label><input type="search">` **ไม่ห่อ `<form>`** Enter จึงไม่ submit ไม่ต้องใช้ JS (AC7a, AC7b) spec ถัดไปค่อยห่อด้วย `next/form` | T3 |
| `src/components/layout/nav-cart-link.tsx` | `NavCartLink` | `data-testid="nav-cart"`, ลิงก์ `/cart`, badge `formatCartCount` กว้างคงที่ (`min-w`) กัน layout ขยับ (AC16), ข้อความ sr-only `ตะกร้า N รายการ` | T3 |
| `src/components/layout/nav-user-section.tsx` | `NavUserSection` | `null` → ลิงก์เข้าสู่ระบบ/สมัครสมาชิก; มีผู้ใช้ → `data-testid="nav-user-name"` (`truncate` + `title`), "คอร์สของฉัน", ปุ่ม "ออกจากระบบ" (ยังไม่มี handler รอ US-01), `role === "admin"` เพิ่ม "หลังบ้าน" (AC8–AC11) | T3 |
| `src/components/layout/mobile-menu.tsx` | `MobileMenu` | `"use client"` ปุ่ม `aria-expanded`/`aria-controls`, ปิดด้วย Escape (คืน focus ปุ่ม), กดซ้ำ, หรือคลิกลิงก์ใน panel (AC17–AC19) | T3 |
| `src/components/layout/site-header.tsx` | `SiteHeader` | ประกอบตามข้อ 1 desktop ใช้ `hidden md:flex` mobile ใช้ `md:hidden` | T3 |
| `src/components/layout/site-footer.tsx` | `SiteFooter` | ชื่อ, คำอธิบาย 1 บรรทัด, `FOOTER_LINKS`, `<Suspense fallback={© SITE_NAME}><FooterCopyright/></Suspense>` (AC36–AC38) | T4 |
| `src/components/layout/footer-copyright.tsx` | `FooterCopyright` | async: `await connection()` แล้ว `copyrightYear(systemClock)` (ข้อ 5) | T4 |
| `src/components/layout/storefront-shell.tsx` | `StorefrontShell` | skip link + header + `<main id="main-content" className="flex-1">` + footer (AC1, AC2, AC20) | T4 |
| `src/app/(front)/layout.tsx`, `src/app/(auth)/layout.tsx` | default export | render `<StorefrontShell>{children}</StorefrontShell>` อย่างเดียว | T4 |
| `src/app/layout.tsx` | แก้ | `lang="th"`, `metadata.title = { default: SITE_NAME, template: "%s · " + SITE_NAME }`, ฟอนต์ตาม D3 (AC3) | T4 |
| `src/app/globals.css` | แก้ | `body { font-family: var(--font-sans) }` แทน Arial (ตอนนี้ Arial ทับฟอนต์ของ next/font) | T4 |
| `src/components/home/home-hero.tsx` | `HomeHero` | `h1` เดียว, คำอธิบาย, `<Form action="/courses">` จาก `next/form` ช่อง `name="q"` `maxLength={100}`, ปุ่ม "ดูคอร์สทั้งหมด" (AC21–AC23) | T6 |
| `src/components/home/category-grid.tsx` | `CategoryGrid` | การ์ดหมวดลิงก์ `/courses?category=<slug>` + "N คอร์ส" (AC24–AC26) | T6 |
| `src/components/home/popular-course-list.tsx` | `PopularCourseList` | กริด `CourseCard` 1/2/3 คอลัมน์ หรือข้อความ "ยังไม่มีคอร์ส" เมื่อว่าง + ลิงก์ "ดูทั้งหมด" (AC31–AC34) | T6 |
| `src/components/home/home-skeletons.tsx` | `CategoryGridSkeleton`, `CourseGridSkeleton` | fallback ของ `<Suspense>` ขนาดเท่าของจริง กัน layout ขยับ | T6 |
| `src/components/home/section-error-boundary.tsx` | `SectionErrorBoundary` | `"use client"` สร้างด้วย `catchError` จาก `next/error` แสดง "โหลดข้อมูลไม่สำเร็จ" ไม่แสดง `error.message` (AC35) | T6 |
| `src/app/(front)/page.tsx` | default export | ดูข้อ 5 | T7 |
| `src/app/page.tsx`, `public/next.svg`, `public/vercel.svg` | ลบ | `/` ย้ายไป `(front)` (route group ต้องไม่มี path ซ้ำ) | T7 |
| `__tests__/page.test.tsx` | แก้ | ดูข้อ 6 | T7 |
| `.claude/skills/verify/feature-map.md` | แก้แถว F1 | ให้ตรงกับหน้าจริง | T7 |

สไตล์โค้ดตาม `code-style.md` และไฟล์ที่มีอยู่ในโฟลเดอร์เดียวกัน: `src/lib/shared/` ไฟล์เดิมใช้ semicolon จึงใช้ตาม, `src/app/` มี semicolon, `__tests__/` ใช้ single quote ไม่มี semicolon

## 4. Data access
`createPrismaHomeRepository(db)` (ต้องรอ course-catalog T3 และ T5)

- `listCategoryTiles()`
  ```ts
  db.category.findMany({
    orderBy: { name: "asc" },                                  // AC24
    select: { name: true, slug: true,
      _count: { select: { courses: { where: { isPublished: true } } } } },  // AC26, AC29
  })
  ```
  แล้ว map `_count.courses` เป็น `courseCount` หมวดที่ไม่มีคอร์สได้ 0 เอง (Q5)
- `listPopularCourses(since, limit)`
  ```ts
  db.course.findMany({
    where: { isPublished: true },                              // AC29
    include: {
      ...courseSummaryInclude,                                 // ชุดเดียวกับ CourseRow ของ course-catalog (D2)
      _count: { select: { orderItems: { where: {
        status: "PAID",                                        // AC30: ไม่นับ REFUNDED/PENDING
        order: { status: "PAID", paidAt: { gte: since } },     // AC30: ไม่นับ FAILED, AC27a
      } } } },
    },
  })
  ```
  แล้ว `rankPopularCourses(rows.map(r => ({ course: toCourseSummary(r), salesCount: r._count.orderItems })), limit)`
- `_count` แบบมี `where` ยืนยันจาก type ที่ generate แล้ว: `CourseCountOutputTypeCountOrderItemsArgs` และ `CategoryCountOutputTypeCountCoursesArgs` รับ `where` (`generated/prisma/models/Course.ts:1315`, `Category.ts:403`)
- โหลดคอร์สเปิดขายทั้งหมดแล้วเรียงในหน่วยความจำ ตามแนวทางเดียวกับ course-catalog (ADR 0001) seed มี 12 คอร์ส
- ใช้ค่าสถานะจาก `ORDER_STATUSES` / `ORDER_ITEM_STATUSES` ใน `@/lib/shared/status` ไม่เขียน string ซ้ำ
- `since` มาจาก `businessWindowStart(systemClock(), POPULAR_WINDOW_DAYS)` ที่ page เรียก repository ไม่เรียกนาฬิกาเอง

## 5. Rendering และ caching
`cacheComponents: true` ทำให้การอ่าน DB, เวลาปัจจุบัน และ session ต้องอยู่ใน `<Suspense>`

```tsx
// src/app/(front)/page.tsx
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <section aria-labelledby="home-categories">
        <h2 id="home-categories">หมวดคอร์ส</h2>
        <SectionErrorBoundary>
          <Suspense fallback={<CategoryGridSkeleton />}><CategorySection /></Suspense>
        </SectionErrorBoundary>
      </section>
      <section aria-labelledby="home-popular">
        <h2 id="home-popular">คอร์สยอดนิยม</h2>
        <SectionErrorBoundary>
          <Suspense fallback={<CourseGridSkeleton />}><PopularSection /></Suspense>
        </SectionErrorBoundary>
      </section>
    </>
  );
}

async function CategorySection() {
  await connection();
  return <CategoryGrid categories={await container.repos.home.listCategoryTiles()} />;
}

async function PopularSection() {
  await connection();
  const since = businessWindowStart(systemClock(), POPULAR_WINDOW_DAYS);
  const courses = await container.repos.home.listPopularCourses(since, POPULAR_COURSE_LIMIT);
  return <PopularCourseList courses={courses} />;
}
```

- **hero, navbar, footer (ยกเว้นปี) อยู่ใน static shell** ส่วนข้อมูลจาก DB stream ตามมา (AC35)
- `await connection()` บังคับให้ query ทุก request แทนการ prerender ผล DB ตอน build และรองรับการอ่านเวลาปัจจุบัน (`node_modules/next/dist/docs/01-app/01-getting-started/08-caching.md` หัวข้อ "Random values and timestamps")
- ปีใน footer ใช้รูปแบบเดียวกัน: `FooterCopyright` เรียก `connection()` ภายใน `<Suspense>` fallback เป็น `© CodingThailand Academy` ไม่มีปี (D4)
- `NavLinks` อยู่ใน `<Suspense fallback={<NavLinkList activeHref={null} />}>` เพราะ `usePathname` จะ suspend ในหน้าที่มี dynamic param ที่ไม่มี `generateStaticParams` เช่น `/courses/[slug]` และถ้าไม่มี boundary build จะล้ม (`03-api-reference/04-functions/use-pathname.md` หัวข้อ "Cache Components")
- error boundary ใช้ `catchError` (`03-api-reference/04-functions/catchError.md`) ครอบนอก `<Suspense>` ของแต่ละส่วน
- **ไม่ใช้ `"use cache"` รอบนี้** (D1)
- ยังไม่อ่าน session: `NavUserSection user={null}` ตายตัวจนกว่า US-01 จะต่อ Better Auth ตอนนั้นให้ครอบส่วนผู้ใช้ด้วย `<Suspense>` ที่ fallback เป็น placeholder กว้างคงที่ ไม่ใช่ลิงก์เข้าสู่ระบบ (กันผู้ใช้ที่ login แล้วเห็นลิงก์เข้าสู่ระบบแว่บ ๆ) ตาม `02-guides/authentication-with-cache-components.md`
- โครงนี้มาจากเอกสาร ยังไม่ได้ build จริง T7 ต้องรัน `next build` ยืนยันว่าไม่มี blocking-route error

## 6. Testing strategy
spec นี้ไม่มี US ของตัวเอง จึงใช้เลข TC-H-xx

**Unit (Vitest)** ไม่ mock, เวลาใช้ `fixedClock`

| TC | สิ่งที่ทดสอบ | Task | AC |
|---|---|---|---|
| TC-H-01 | `activeNavHref("/courses")`, `("/courses/react-fundamentals")` ได้ `"/courses"` | T2 | AC6 |
| TC-H-02 | `activeNavHref("/")`, `(null)`, `("/courses-old")`, `("/cart")` ได้ `null` | T2 | AC6, AC7 |
| TC-H-03 | `formatCartCount` ค่า `0`, `1`, `99`, `100` ได้ `"0"`, `"1"`, `"99"`, `"99+"` (BVA) และ `-1` ได้ `"0"` | T2 | AC13–AC15 |
| TC-H-04 | `copyrightYear(fixedClock("2026-12-31T17:30:00Z"))` ได้ `2027` และ `("2026-12-31T16:59:59Z")` ได้ `2026` | T2 | AC37 |
| TC-H-05 | `businessWindowStart(new Date("2026-11-29T05:00:00Z"), 30)` เท่ากับ `2026-10-31T00:00:00+07:00` | T2 | AC27a |
| TC-H-06 | `now` ตอน 00:30 เวลาไทย (`2026-11-28T17:30:00Z`) ยังได้วันเริ่ม `2026-10-31` (ใช้วันไทย ไม่ใช่ UTC) และ `days = 1` ได้ 00:00 ของวันนี้ | T2 | AC27a, AC27b |
| TC-H-07 | `rankPopularCourses` เรียงยอดขายมากไปน้อย และตัดเหลือ 6 จาก 8 คอร์ส | T2 | AC27 |
| TC-H-08 | ยอดขายเท่ากัน (รวม 0) คอร์ส `createdAt` ใหม่กว่าขึ้นก่อน, น้อยกว่า 6 คอร์สคืนเท่าที่มี, array เดิมไม่เปลี่ยน | T2 | AC28, AC32 |

**Integration (Vitest + `prisma/test.db`)** ใช้ `createPrismaRepositories(createTestPrisma()).home` ห้าม mock Prisma และห้าม import `container.ts` ขึ้นต้นไฟล์ด้วย `// @vitest-environment node` ข้อมูลที่สร้างต้องลบใน teardown

| TC | สิ่งที่ทดสอบ | Task | AC |
|---|---|---|---|
| TC-H-09 | `listCategoryTiles()` ได้ 5 หมวดเรียงตามชื่อ และผลรวม `courseCount` = จำนวนคอร์สเปิดขาย (ไม่นับ `kubernetes-advanced`) | T5 | AC24, AC26, AC29 |
| TC-H-10 | สร้างหมวดใหม่ที่ไม่มีคอร์ส ได้ `courseCount: 0` | T5 | AC26 |
| TC-H-11 | สร้าง order `PAID` ของคอร์ส A 3 รายการภายในช่วง และของคอร์ส B 1 รายการ → A อยู่ก่อน B | T5 | AC27 |
| TC-H-12 | รายการ `REFUNDED`, `PENDING`, order `FAILED` และ `paidAt` ก่อน `since` 1 วินาที ไม่ถูกนับ | T5 | AC27a, AC30 |
| TC-H-13 | คอร์สฉบับร่างที่มียอดขาย ไม่อยู่ในผลลัพธ์ | T5 | AC29 |

TC-H-11 และ TC-H-12 เทียบยอดขาย**ส่วนต่าง** ระหว่างก่อนและหลังสร้างข้อมูล หรือใช้คอร์สทดสอบที่สร้างเอง เพราะ seed มีคำสั่งซื้อย้อนหลังที่ขึ้นกับวันที่รัน seed

**Component (Vitest + RTL)** render ด้วย props ปลอม

| Component | สิ่งที่ตรวจ | Task | AC |
|---|---|---|---|
| `NavLinkList` | มี 2 ลิงก์ตาม AC5, ลิงก์ active มี `aria-current="page"`, `activeHref={null}` ไม่มีลิงก์ไหนมี | T3 | AC5–AC7 |
| `NavSearch` | หา `getByRole("searchbox", { name: "ค้นหาคอร์ส" })` ได้, ไม่มี `form` ครอบ, กด Enter (`fireEvent.keyDown`) แล้วไม่มี error | T3 | AC7a, AC7b |
| `NavCartLink` | `count={2}` แสดง "2" และ "ตะกร้า 2 รายการ", `0` แสดง "0", `150` แสดง "99+", `href="/cart"` | T3 | AC13–AC15 |
| `NavUserSection` | `null` / user / admin ตาม AC8–AC10, ชื่อ 50 ตัวอักษรมี `title` เป็นชื่อเต็ม | T3 | AC8–AC11 |
| `MobileMenu` | เริ่มปิด `aria-expanded="false"`, กดแล้วเปิด, Escape ปิดและ focus กลับปุ่ม, คลิกลิงก์ข้างในแล้วปิด | T3 | AC18, AC19 |
| `SiteFooter` | ชื่อแพลตฟอร์ม และลิงก์ 4 ลิงก์ตาม AC36 (render `FooterCopyright` แยกไม่ได้เพราะ async จึงตรวจ fallback) | T4 | AC36 |
| `HomeHero` | `h1` เพียงตัวเดียว, ลิงก์ "ดูคอร์สทั้งหมด" ไป `/courses`, ช่อง `name="q"` `maxLength` 100, form `action="/courses"` | T6, T7 | AC21–AC23 |
| `CategoryGrid` | ลิงก์ `/courses?category=frontend`, ข้อความ "3 คอร์ส" และ "0 คอร์ส" | T6 | AC25, AC26 |
| `PopularCourseList` | แสดงการ์ดตามจำนวน, รายการว่างแสดง "ยังไม่มีคอร์ส", ลิงก์ "ดูทั้งหมด" ไป `/courses` | T6 | AC31–AC34 |

**ผลต่อ `__tests__/page.test.tsx`:** หน้าแรกใหม่มีส่วนที่เป็น async Server Component ซึ่ง RTL render ไม่ได้ เทสต์นี้จึงเปลี่ยนไป render `HomeHero` และตรวจ `h1` ข้อความใหม่ตาม AC21 นี่คือการเปลี่ยนพฤติกรรมตาม spec ข้อ 8 ไม่ใช่การผ่อน assertion ต้องเขียนเหตุผลไว้ใน PR

**Manual** (T7) `npm run dev` ไล่ AC1–AC38 ด้วยข้อมูล seed: ขนาดจอ 375px และ 1280px, ใช้คีย์บอร์ดอย่างเดียว, หน้า `/courses/react-fundamentals` เพื่อดู active link, และปิดไฟล์ DB ชั่วคราวผ่าน `DATABASE_URL` ที่ผิด (ให้ผู้ใช้รันเอง ห้ามแก้ `.env`) เพื่อดู AC35

**E2E** ไม่มี (TC-01-12 และ TC-03-07 เป็นของ US-01/US-03)

## 7. Verification
ทุก PR ที่แตะ `src/` ต้องผ่านตามลำดับ
1. Quality gate: `npm run lint && npx next typegen && npx tsc --noEmit && npx vitest run`
2. `code-reviewer` โดยส่ง diff และ path ของ `specs/home-and-layout/spec.md` (T4, T5 และ T7 เพิ่ม `security-reviewer` เพราะแตะ layout ราก/config ฟอนต์ และการอ่าน DB)
3. skill `verify` ก่อน commit: T7 ต้องรวม `next build`, smoke `/` และ `/courses`, และ flow F1 ในเบราว์เซอร์ทั้งจอมือถือและเดสก์ท็อป
4. CI (`quality-gate` และ `build`)

## 8. Technical decisions และความเสี่ยง
ทุกข้อได้ข้อสรุปใน Plan Review เมื่อ 2026-11-29 แล้ว

| # | เรื่อง | ข้อสรุป | เหตุผล | กระทบ |
|---|---|---|---|---|
| D1 | cache หมวดและคอร์สยอดนิยมด้วย `"use cache"` + `cacheLife("hours")` หรือ query ทุก request | query ทุก request (`connection()` ใน `<Suspense>`) | ตรงกับ course-catalog D1 คอร์สที่ปิดเผยแพร่ต้องหายทันที (AC29) และยังไม่มีตัว invalidate (US-15) ทบทวนพร้อมกันเมื่อทำ US-15 | T7 |
| D2 | include ของ `CourseRow` | ขอให้ course-catalog T3 export `courseSummaryInclude` จาก `course-mapper.ts` คู่กับ `CourseRow` | กัน query สองที่ไม่ sync กับ mapper เป็นการเพิ่ม export ไม่แก้ type กลาง แต่ต้องตกลงกับเจ้าของ course-catalog | T5 |
| D3 | ฟอนต์ไทย | `Noto_Sans_Thai` (variable, subsets `thai` + `latin`) เป็น `--font-sans` คง `Geist_Mono` ไว้ ลบ `Geist` | Geist ไม่มีอักษรไทย Noto Sans Thai เป็น variable font ตาม `01-getting-started/13-fonts.md` ทางเลือก: `Anuphan` (variable), `IBM Plex Sans Thai` (ไม่ variable) | T4 |
| D4 | ปีใน footer | `connection()` + `<Suspense>` ไม่ใช้ `"use cache"` | `"use cache"` + `cacheLife("hours")` อาจแสดงปีเก่าได้ถึงชั่วโมงแรกของปีใหม่ ขัด AC37 ต้นทุนคือ footer มีช่อง dynamic เล็ก ๆ ทุกหน้า | T4 |
| D5 | ช่องค้นหาใน navbar | `<input type="search">` ไม่มี `<form>` และไม่มี JS | Enter ไม่ submit เองโดยธรรมชาติ (AC7b) ไม่มีโค้ดตาย spec ถัดไปห่อด้วย `next/form` | T3 |
| D6 | ลิงก์ที่ยังไม่มีหน้า | ใช้ `next/link` ตามปกติ ปล่อยเป็น 404 | spec ข้อ 2 อนุญาต และไม่ต้องกลับมาแก้ลิงก์เมื่อหน้าเสร็จ | T3, T4 |
| D7 | ปุ่ม "ออกจากระบบ" | render เป็น `<button type="button">` ที่ยังไม่มี handler จนกว่า US-01 | ตอนนี้ `user` เป็น `null` เสมอ ปุ่มนี้จึงไม่ปรากฏในแอปจริง มีไว้ให้ component test ของ AC9 | T3 |

ความเสี่ยงที่ตรวจแล้ว
- route group: ไม่มี layout รากใน group จึงไม่เกิด full page reload ระหว่าง `(front)` กับ `(auth)` แต่ `src/app/page.tsx` กับ `src/app/(front)/page.tsx` เป็น `/` เหมือนกันจะ error ต้องลบตัวเดิมใน PR เดียวกัน (`03-api-reference/03-file-conventions/route-groups.md` หัวข้อ Caveats)
- `globals.css` ตั้ง `body { font-family: Arial }` ซึ่งทับ `--font-sans` ถ้าไม่แก้ ฟอนต์ไทยจะไม่ถูกใช้แม้โหลดมาแล้ว
- course-catalog ยังไม่เริ่มพัฒนา (tasks.md Status: Ready/Blocked) T5–T7 ของ spec นี้จึงรอ course-catalog T3, T5, T6 ส่วน T1–T4 ทำได้ทันที
- seed มีคำสั่งซื้อย้อนหลัง 90 วัน คอร์สยอดนิยมบน dev.db จึงขึ้นกับวันที่รัน seed การตรวจ manual ให้ดูว่าเรียงตรงกับ query ไม่ใช่ตรงกับลำดับคงที่
