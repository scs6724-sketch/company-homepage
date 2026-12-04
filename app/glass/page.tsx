import Image from "next/image";
import Link from "next/link";
import FileContact from "../file-contact";
import "../company.css";

export default function Glass() {
  return (
    <main className="company-site">
      <div className="site-wrap inner-page">
        <section className="editorial-split">
          <div><p className="page-label">맞춤 렌즈 제작</p><h1>이미지글래스</h1>
            <p className="intro-copy">로고, 문구, 패턴을 조명으로 투사할 수 있도록 내열 강화유리에 새깁니다. 도안 설계부터 레이저 가공과 검수까지 국내에서 직접 진행합니다.</p>
            <Link className="action-blue" href="/contact">제작 문의</Link>
          </div>
          <figure className="editorial-photo glass-photo"><Image src="/images/gobolaser.jpg" alt="이미지글래스 레이저 가공 장비" fill sizes="(max-width: 700px) 100vw, 55vw" priority /><figcaption>이미지글래스 레이저 가공</figcaption></figure>
        </section>
        <section className="glass-spec"><h2>제작 규격</h2><div><p className="lens-sizes">27 · 30 · 37 · 48 · 53 · 67 <small>mm</small></p><p>다른 규격도 사용 중인 조명에 맞춰 상담할 수 있습니다.</p></div></section>
        <section className="process"><h2>제작 절차</h2><ol>{["사용 환경 상담","도안 확인","레이저 가공","투사 검수·출고"].map(step=><li key={step}>{step}</li>)}</ol></section>
        <FileContact />
      </div>
    </main>
  );
}
