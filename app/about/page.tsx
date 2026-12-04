import Image from "next/image";
import Link from "next/link";
import "../company.css";

export default function About() {
  return (
    <main className="company-site">
      <div className="site-wrap inner-page">
        <section className="editorial-split">
          <div><p className="page-label">기업소개</p><h1>케이라이트</h1>
            <p className="intro-copy">이미지글래스를 직접 제작하고, 매장과 전시장, 공공 공간에 고보조명과 경관조명을 설치합니다.</p>
            <Link className="text-link" href="/portfolio">설치 현장 보기 ↗</Link>
          </div>
          <figure className="editorial-photo"><Image src="/images/portfolio2.jpg" alt="건물 외벽에 푸른 패턴을 투사한 야간 설치 현장" fill sizes="(max-width: 700px) 100vw, 55vw" priority /><figcaption>건축 외벽 고보조명 설치 사례</figcaption></figure>
        </section>
        <dl className="stats">{[["누적 제작", "100,000+", "건"], ["협력 파트너", "100+", "곳"], ["전문 제작 경력", "7+", "년"]].map(([name,number,unit]) => <div key={name}><dt>{name}</dt><dd>{number}<small>{unit}</small></dd></div>)}</dl>
        <section className="info-grid">
          <div><h2>제작 기준</h2><p>설치 장소와 투사 거리에 맞춰 도안을 설계합니다. 제작한 렌즈는 출고 전 선명도와 색 표현을 확인합니다.</p></div>
          <div><h2>협력 분야</h2><p>브랜드 매장과 프랜차이즈, 전시·행사 공간, 관공서, 건축·인테리어 및 광고·사인 업체와 협력합니다.</p></div>
        </section>
        <Link className="action-blue" href="/contact">프로젝트 문의</Link>
      </div>
    </main>
  );
}
