"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "../company.css";

type slide = { type: "image" | "video"; src: string };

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

export default function Products() {
  const [selected, setSelected] = useState(0);
  const [position, setPosition] = useState(0);
  useEffect(() => {
    function readLocation() {
      const index = products.findIndex((_, i) => location.hash === `#product-${i + 1}`);
      setSelected(index < 0 ? 0 : index);
      setPosition(0);
    }
    readLocation();
    window.addEventListener("hashchange", readLocation);
    return () => window.removeEventListener("hashchange", readLocation);
  }, []);
  const product = products[selected];
  const media = product.slides[position];
  function move(offset: number) {
    setPosition(i => (i + offset + product.slides.length) % product.slides.length);
  }
  return (
    <main className="company-site">
      <div className="site-wrap inner-page">
        <h1>제품소개</h1>
        <nav className="product-picker" aria-label="제품 선택">
          {products.map((item,i) => <a key={item.title} href={`#product-${i+1}`} aria-current={selected === i ? "true" : undefined}>{item.title}</a>)}
        </nav>
        <article className="product-profile" aria-label={product.title}>
          <div>
            <div className="product-media">
              {media.type === "image" ? <Image src={media.src} alt={product.title} fill sizes="(max-width: 700px) 100vw, 48vw" /> : <video key={media.src} src={media.src} autoPlay muted loop playsInline controls aria-label={product.title + " 작동 영상"} />}
            </div>
            <div className="media-controls"><button aria-label={product.title + " 이전 사진"} onClick={() => move(-1)}>←</button><span aria-live="polite">{position+1} / {product.slides.length}</span><button aria-label={product.title + " 다음 사진"} onClick={() => move(1)}>→</button></div>
          </div>
          <div className="product-copy"><h2>{product.title}</h2><p>{product.desc}</p><p>{product.detail}</p>
            <dl className="spec-table">{product.specs.map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
            <Link className="action-blue" href="/contact">제품 문의</Link>
          </div>
        </article>
      </div>
    </main>
  );
}