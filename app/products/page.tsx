"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type slide = {
  type: "image" | "video";
  src: string;
};

export default function products() {
  const products = [
    {
      title: "고보라이트",
      slides: [
        { type: "image", src: "/images/gobo1.jpg" },
        { type: "image", src: "/images/gobo2.jpg" },
        { type: "image", src: "/images/gobo3.jpg" },
        { type: "image", src: "/images/gobo4.jpg" },
      ] as slide[],
      desc: "렌즈에 이미지를 각인하여 LED 광원을 통해 공간에 투사하는 조명입니다.",
      detail:
        "로고, 문구, 패턴 등 원하는 이미지를 렌즈에 각인 후 LED 광원을 통해 바닥, 벽면, 외부 공간 등 다양한 장소에 선명하게 투사할 수 있습니다.",
      specs: [
        ["광원", "LED (AC220V)"],
        ["방수", "IP65"],
        ["사용환경", "실내 / 실외"],
        ["연출방식", "1구 고정 / 회전 / 4구 회전 점멸"],
        ["제작", "로고 / 문구 / 이미지 자유 제작"],
      ],
    },
    {
      title: "무빙젝터",
      slides: [
        { type: "video", src: "/videos/moving1.mp4" },
        { type: "video", src: "/videos/moving2.mp4" },
        { type: "video", src: "/videos/moving3.mp4" },
        { type: "image", src: "/images/moving-photo.png" },
      ] as slide[],
      desc: "Full HD 영상 투사와 DMX 제어가 가능한 실내외 무빙젝터입니다.",
      detail:
        "2000루멘 밝기와 IP65 방수 성능을 갖춰 실내외 공간에서 움직이는 영상, 로고, 패턴 연출에 활용할 수 있습니다.",
      specs: [
        ["크기", "475 × 275 × 175mm"],
        ["밝기", "2000루멘"],
        ["투사비", "1.5:1"],
        ["해상도", "1920 × 1080"],
        ["방수", "IP65"],
        ["통신", "DMX512"],
        ["영상 업로드", "USB 비디오 업로드"],
        ["사용환경", "실내 / 실외"],
      ],
    },
    {
      title: "DMX",
      slides: [
        { type: "video", src: "/videos/dmx1.mp4" },
        { type: "video", src: "/videos/dmx2.mp4" },
        { type: "video", src: "/videos/dmx3.mp4" },
      ] as slide[],
      desc: "조명 장비를 전문적으로 제어하는 시스템입니다.",
      detail:
        "여러 조명 장비를 통합 제어하고 시간, 밝기, 패턴 등을 구성해 전문적인 공간 연출이 가능합니다.",
      specs: [
        ["제어방식", "DMX512"],
        ["연결", "유선 제어"],
        ["적용", "조명 전체 제어"],
        ["용도", "행사 / 전시 / 경관 연출"],
      ],
    },
    {
      title: "투광등",
      slides: [
        { type: "image", src: "/images/4.jpg" },
        { type: "image", src: "/images/5.jpg" },
        { type: "image", src: "/images/1.jpg" },
      ] as slide[],
      desc: "넓은 공간과 외부 환경을 안정적으로 비추는 고출력 조명입니다.",
      detail:
        "건물 외벽, 간판, 조형물, 야외 공간 등 밝기와 안정성이 필요한 장소에 적합합니다.",
      specs: [
        ["광원", "LED"],
        ["방수", "IP65"],
        ["사용환경", "외부 / 야외"],
        ["용도", "건축물 / 간판 / 경관 조명"],
      ],
    },
  ];

  const [slideindex, setslideindex] = useState([0, 0, 0, 0]);
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);

  useEffect(() => {
    if (expandedProduct !== null) {
      document.getElementById(`product-${expandedProduct + 1}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [expandedProduct]);

  function prev(productindex: number, total: number) {
    setslideindex((prev) =>
      prev.map((value, index) =>
        index === productindex ? (value - 1 + total) % total : value
      )
    );
  }

  function next(productindex: number, total: number) {
    setslideindex((prev) =>
      prev.map((value, index) =>
        index === productindex ? (value + 1) % total : value
      )
    );
  }

  return (
    <main className="mobile-products bg-white text-black">
      <section className="px-6 max-md:px-4 py-32 max-md:pt-20 max-md:pb-7">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold text-blue-500">PRODUCTS</p>

          <h1 className="text-5xl max-md:text-[2rem] font-black leading-tight md:text-6xl">
            제품소개
          </h1>

          <p className="mt-6 max-md:mt-3 max-w-2xl text-lg max-md:text-base leading-8 max-md:leading-7 text-gray-500">
            케이라이트는 현장 목적과 설치 환경에 맞춰 고보라이트, 무빙젝터, DMX 제어 시스템, 투광등을 제안합니다.
          </p>
        </div>
      </section>

      <div className="product-index hidden max-md:grid" aria-label="제품 선택">
        {products.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-expanded={expandedProduct === index}
            aria-controls={`product-${index + 1}`}
            onClick={() => setExpandedProduct(previous => previous === index ? null : index)}
          >
            <img src={item.title === "무빙젝터" ? "/images/moving-preview.jpg" : item.title === "DMX" ? "/images/dmx-preview.jpg" : item.slides[0].src} alt="" />
            <strong>{item.title}</strong>
            <span>{["로고·문구를 빛으로 투사", "영상으로 만드는 움직이는 연출", "여러 조명의 연출을 함께 제어", "외벽과 야외 공간을 밝히는 조명"][index]}</span>
          </button>
        ))}
      </div>
      <section className="px-6 max-md:px-4 pb-28 max-md:pb-8">
        <div className="mx-auto max-w-7xl space-y-12 max-md:space-y-5">
          {products.map((item, index) => {
            const currentslide = item.slides[slideindex[index]];

            return (
              <article id={`product-${index + 1}`}
                key={item.title}
                className={`overflow-hidden rounded-[36px] border border-gray-100 bg-white shadow-xl ${expandedProduct === index ? "" : "max-md:hidden"}`}
              >
                <div
                  className={`grid gap-0 lg:grid-cols-2 ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="flex max-md:flex-col items-center justify-center bg-gray-100 p-6 max-md:p-4">
                    <div className="hidden max-md:flex items-center justify-between w-full">
                      <h2 className="product-mobile-name">{item.title}</h2>
                      <button type="button" onClick={() => setExpandedProduct(null)} className="min-h-11 px-2 font-semibold text-gray-700" aria-label={item.title + " 상세 접기"}>접기</button>
                    </div>
                    <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-md">
                      {currentslide.type === "video" ? (
                        <>
                        <video className="hidden max-md:block w-full max-h-[60vh] object-contain bg-black" key={"mobile-" + currentslide.src} src={currentslide.src} poster={item.title === "DMX" ? "/images/dmx-preview.jpg" : "/images/moving-preview.jpg"} onError={() => setVideoErrors(previous => ({ ...previous, [currentslide.src]: true }))} controls autoPlay loop muted playsInline aria-label={item.title + " 영상"} />
                        {videoErrors[currentslide.src] && <p className="hidden max-md:block bg-black p-3 text-sm text-white">이 브라우저에서 영상을 재생할 수 없습니다. <a className="underline" href={currentslide.src} target="_blank" rel="noreferrer">영상 파일 열기</a> 또는 다음 영상을 확인해 주세요.</p>}
                        <video
                          key={currentslide.src}
                          src={currentslide.src}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className={`max-md:hidden aspect-square w-full ${
                            item.title === "DMX"
                              ? "object-contain bg-black"
                              : "object-cover"
                          }`}
                        />
                        </>
                      ) : (
                        <img
                          src={currentslide.src}
                          alt={item.title}
                          className="aspect-square w-full object-cover max-md:object-contain transition duration-500"
                        />
                      )}

                      <button
                        onClick={() => prev(index, item.slides.length)}
                        className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold shadow"
                      >
                        ‹
                      </button>

                      <button
                        onClick={() => next(index, item.slides.length)}
                        className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold shadow"
                      >
                        ›
                      </button>

                      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                        {item.slides.map((_, dotindex) => (
                          <span
                            key={dotindex}
                            className={`h-2 w-2 rounded-full ${
                              slideindex[index] === dotindex
                                ? "bg-black"
                                : "bg-white/70"
                            }`}
                          ></span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 max-md:p-4 md:p-12">
                    <div className="max-md:hidden mb-6 max-md:mb-3 flex items-center gap-3">
                      <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-bold text-gray-400">
                        K-LIGHT PRODUCT
                      </span>
                    </div>

                    <h2 className="max-md:hidden text-4xl max-md:text-[1.5rem] font-black">{item.title}</h2>

                    <p className="hidden max-md:block leading-7 text-gray-700">{["로고·문구·패턴을 렌즈에 각인하고 LED 광원으로 바닥과 벽면, 외부 공간에 투사하는 조명입니다.", "움직이는 영상·로고·패턴을 투사하고 DMX로 제어할 수 있는 실내외 무빙젝터입니다.", "여러 조명 장비를 통합 제어하고 시간·밝기·패턴을 구성하는 시스템입니다.", "건물 외벽·간판·조형물·야외 공간을 밝히는 고출력 조명입니다."][index]}</p>
                    <p className="max-md:hidden mt-5 max-md:mt-3 text-xl leading-8 max-md:leading-7 text-gray-700">
                      {item.desc}
                    </p>

                    <p className="max-md:hidden mt-4 leading-8 max-md:leading-7 text-gray-500">
                      {item.detail}
                    </p>

                    <div className="mt-8 max-md:mt-4 overflow-hidden rounded-3xl border border-gray-100">
                      {item.specs.map(([key, value]) => (
                        <div
                          key={key}
                          className="product-spec flex justify-between gap-6 max-md:gap-3 border-b border-gray-100 px-5 py-4 max-md:py-3 last:border-b-0"
                        >
                          <span className="font-bold">{key}</span>
                          <span className="text-right text-gray-500">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 max-md:mt-4 inline-block rounded-full bg-black px-8 py-4 max-md:py-3 font-bold text-white transition hover:bg-zinc-800"
                    >
                      상담 문의하기
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
