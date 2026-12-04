"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const images = [
  "/images/portfolio1.jpg",
  "/images/portfolio2.jpg",
  "/images/portfolio3.jpg",
  "/images/portfolio4.jpeg",
  "/images/portfolio5.jpg",
  "/images/portfolio6.jpg",
  "/images/portfolio7.jpg",
  "/images/portfolio8.jpg",
  "/images/portfolio9.png",
  "/images/portfolio10.jpg",
  "/images/portfolio11.jpg",
  "/images/portfolio12.png",
  "/images/portfolio13.jpg",
  "/images/portfolio14.png",
  "/images/portfolio15.jpg",
  "/images/portfolio16.jpg",
  "/images/portfolio17.jpg",
  "/images/portfolio18.jpg",
  "/images/portfolio19.jpg",
  "/images/portfolio20.jpg",
  "/images/portfolio21.jpg",
  "/images/portfolio22.png",
  "/images/portfolio23.jpg",
  "/images/portfolio24.jpg",
  "/images/portfolio25.jpg",
  "/images/portfolio26.jpg",
  "/images/portfolio27.jpg",
  "/images/portfolio28.jpg",
  "/images/portfolio29.jpg",
  "/images/portfolio30.jpg",
  "/images/portfolio31.jpeg",
  "/images/portfolio32.jpg",
  "/images/portfolio33.jpg",
  "/images/portfolio34.jpg",
  "/images/portfolio35.jpg",
  "/images/portfolio36.jpg",
  "/images/portfolio37.jpg",
  "/images/portfolio38.jpg",
  "/images/portfolio39.jpg",
  "/images/portfolio40.png",
  "/images/portfolio41.jpg",
  "/images/portfolio42.jpg",
  "/images/portfolio43.jpg",
  "/images/portfolio44.jpg",
  "/images/portfolio45.jpg",
  "/images/portfolio46.jpg",
  "/images/portfolio47.jpg",
  "/images/portfolio48.png",
];

const pageSize = 6;
const pageCount = Math.ceil(images.length / pageSize);
const control = "inline-flex min-h-11 min-w-14 items-center justify-center rounded-lg border border-gray-300 bg-white px-3 text-sm font-semibold disabled:opacity-35";

export default function Portfolio() {
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = page * pageSize;
  const visible = images.slice(start, start + pageSize);

  function openPhoto(index: number) {
    setSelected(index);
    dialog.current?.showModal();
  }

  return (
    <main className="bg-white px-4 pb-20 pt-5 text-black sm:px-6 lg:pt-28">
      <section className="mx-auto max-w-6xl" aria-labelledby="portfolio-title">
        <h1 id="portfolio-title" className="text-2xl font-bold lg:text-4xl">제작 및 시공 사례</h1>
        <p className="mt-1 text-sm text-gray-600 lg:mt-2 lg:text-base">고보라이트 · 이미지글래스 설치 사례 {images.length}건</p>

        <nav aria-label="사례 목록 페이지" className="my-3 flex items-center justify-between gap-2 lg:my-5">
          <label className="relative">
            <select aria-label="사례 범위 선택" value={page} onChange={event => setPage(Number(event.target.value))}
              className="min-h-11 rounded-lg border border-gray-300 bg-white px-2 text-sm font-semibold">
              {Array.from({ length: pageCount }, (_, i) => (
                <option key={i} value={i}>{i * pageSize + 1}–{Math.min((i + 1) * pageSize, images.length)}번 사례</option>
              ))}
            </select>
          </label>
          <div className="flex items-center gap-2">
            <button className={control} disabled={!page} onClick={() => setPage(page - 1)}>이전</button>
            <span aria-live="polite" className="text-sm tabular-nums">{page + 1} / {pageCount}</span>
            <button className={control} disabled={page === pageCount - 1} onClick={() => setPage(page + 1)}>다음</button>
          </div>
        </nav>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {visible.map((src, offset) => (
            <button key={src} onClick={() => openPhoto(start + offset)} aria-label={`설치 사례 ${start + offset + 1} 확대`}
              className="relative aspect-square max-h-[23svh] overflow-hidden rounded-lg bg-gray-100 sm:rounded-xl lg:aspect-[4/3] lg:max-h-[min(27svh,18rem)]">
              <Image src={src} alt="" fill sizes="(max-width: 1200px) 33vw, 380px" className="object-cover" />
              <span className="absolute bottom-1 left-1 rounded bg-black/65 px-1.5 text-xs leading-5 text-white">{start + offset + 1}</span>
            </button>
          ))}
        </div>
      </section>

      <dialog ref={dialog} onClose={() => setSelected(null)} aria-label="설치 사례 확대 보기"
        className="fixed inset-0 m-auto w-[94vw] max-w-4xl overflow-auto rounded-xl bg-neutral-950 p-3 text-white backdrop:bg-black/80">
        {selected !== null && (
          <>
            <div className="mb-2 flex items-center justify-between">
              <span aria-live="polite">설치 사례 {selected + 1} / {images.length}</span>
              <button autoFocus className="min-h-11 px-3 font-bold" onClick={() => dialog.current?.close()}>닫기</button>
            </div>
            <div className="relative h-[min(62svh,640px)]">
              <Image src={images[selected]} alt={`설치 사례 ${selected + 1} 확대 사진`} fill sizes="(max-width: 960px) 94vw, 900px" className="object-contain" />
            </div>
            <div className="mt-2 flex justify-between gap-3 text-black">
              <button className={control} disabled={selected === 0} onClick={() => setSelected(selected - 1)}>이전 사진</button>
              <button className={control} disabled={selected === images.length - 1} onClick={() => setSelected(selected + 1)}>다음 사진</button>
            </div>
          </>
        )}
      </dialog>
    </main>
  );
}
