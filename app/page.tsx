import Image from "next/image";
import Link from "next/link";
import FileContact from "./file-contact";
import "./company.css";

const cases = [
  ["/images/5.jpg", "바닥과 벽면을 함께 비추는 꽃 패턴 조명", "공간 연출"],
  ["/images/portfolio2.jpg", "건물 외벽에 투사한 푸른 패턴", "건축 외벽"],
  ["/images/portfolio1.jpg", "보행로 바닥에 투사한 꽃 이미지", "보행로"],
];

export default function Home() {
  return (
    <main className="company-site">
      <section className="home-cover">
        <Image src="/images/5.jpg" alt="바닥과 벽면에 꽃무늬를 비춘 케이라이트 설치 현장" fill sizes="100vw" priority className="cover-photo" />
        <div className="cover-shade" />
        <div className="site-wrap cover-copy">
          <h1>고보조명과<br />이미지글래스 제작</h1>
          <p>로고와 문구를 빛으로 투사합니다.<br />렌즈 도안부터 조명 설치까지 케이라이트가 함께합니다.</p>
          <div className="site-actions"><Link className="action-blue" href="/products">제품 살펴보기</Link><Link className="action-outline" href="/contact">제작 문의</Link></div>
        </div>
      </section>
      <section className="site-wrap site-section">
        <div className="section-title"><h2>현장에서 보는 고보조명</h2><Link href="/portfolio">사례 전체 보기 ↗</Link></div>
        <div className="case-strip">{cases.map(([src, alt, label]) => (
          <Link href="/portfolio" key={src}><div className="case-photo"><Image src={src} alt={alt} fill sizes="(max-width: 700px) 33vw, 370px" /></div><span>{label}</span></Link>
        ))}</div>
        <div className="home-directory">
          <Link href="/glass"><strong>이미지글래스 제작 ↗</strong><span>렌즈 규격과 도안 준비</span></Link>
          <Link href="/about"><strong>기업소개 ↗</strong><span>제작 경험과 협력 분야</span></Link>
          <a href="https://kko.to/UfFg41qVMo" target="_blank" rel="noreferrer"><strong>오시는 길 ↗</strong><span>대전광역시 동구 동부로99</span></a>
        </div>
        <FileContact />
      </section>
    </main>
  );
}
