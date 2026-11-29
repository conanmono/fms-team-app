import Form from "next/form";
import Link from "next/link";
import { FOCUS_RING } from "@/components/layout/focus-ring";

const HIGHLIGHTS = [
  { title: "สอนเป็นภาษาไทย", detail: "อธิบายทีละขั้น เข้าใจง่าย" },
  { title: "ลงมือทำจริง", detail: "มีโปรเจกต์ให้ฝึกทุกคอร์ส" },
  { title: "เรียนได้ตลอด", detail: "ซื้อครั้งเดียว ทบทวนได้ไม่จำกัด" },
] as const;

/** ส่วนแนะนำบนหน้าแรก (FR-06, AC21–AC23) */
export function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <p className="inline-flex rounded-full bg-brand-soft px-3 py-1 text-sm font-semibold text-brand-text">
          แพลตฟอร์มเรียนเขียนโปรแกรมออนไลน์
        </p>
        <h1
          id="home-hero-title"
          className="mt-4 max-w-3xl text-3xl leading-tight font-bold text-foreground sm:text-4xl md:text-5xl"
        >
          เรียนเขียนโปรแกรมออนไลน์ กับผู้สอนมืออาชีพ
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          คอร์ส Frontend, Backend, Mobile, DevOps และ Software Testing
          ตั้งแต่พื้นฐานจนนำไปใช้ทำงานได้จริง เรียนได้ทุกที่ทุกเวลา
        </p>

        <Form
          action="/courses"
          role="search"
          className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="home-search" className="sr-only">
            ค้นหาคอร์ส
          </label>
          <input
            id="home-search"
            name="q"
            type="search"
            maxLength={100}
            placeholder="อยากเรียนอะไร เช่น react, python"
            className="h-12 min-w-0 flex-1 rounded-lg border border-border bg-surface px-4 text-foreground placeholder:text-muted focus-visible:border-brand-ring focus-visible:ring-2 focus-visible:ring-brand-ring/40 focus-visible:outline-none"
          />
          <button
            type="submit"
            className={`inline-flex h-12 items-center justify-center rounded-lg bg-brand px-6 font-semibold text-on-brand shadow-sm transition-colors hover:bg-brand-strong ${FOCUS_RING}`}
          >
            ค้นหา
          </button>
        </Form>

        {/* ทางเข้าสองทาง: คอร์สทั้งหมด (มีค่าบริการ) และคอร์สฟรีสำหรับคนที่อยากลองก่อน */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/courses"
            className={`inline-flex min-h-11 items-center justify-center gap-1 rounded-lg bg-brand px-5 font-semibold text-on-brand shadow-sm transition-colors hover:bg-brand-strong ${FOCUS_RING}`}
          >
            ดูคอร์สทั้งหมด
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/free-courses"
            className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-brand px-5 font-semibold text-brand-text transition-colors hover:bg-brand-soft ${FOCUS_RING}`}
          >
            ลองเรียนฟรี
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <li
              key={item.title}
              className="rounded-xl border border-border bg-background p-4 shadow-sm"
            >
              <p className="font-semibold text-foreground">{item.title}</p>
              <p className="mt-1 text-sm text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
