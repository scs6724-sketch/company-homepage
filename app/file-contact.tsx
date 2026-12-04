"use client";

import { useState } from "react";

export default function FileContact() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("k-lights@daum.net");
      setStatus("이메일 주소를 복사했습니다.");
    } catch {
      setStatus("이메일 주소: k-lights@daum.net");
    }
  }
  return (
    <details className="file-contact">
      <summary>참고 사진·도안 보내기</summary>
      <p>디자인 파일이 없어도 참고 사진으로 상담할 수 있습니다.</p>
      <div className="file-links">
        <a href="https://pf.kakao.com/_Ajxlgxj" target="_blank" rel="noreferrer">카카오톡으로 보내기 ↗</a>
        <a href="mailto:k-lights@daum.net">이메일로 보내기 ↗</a>
        <button onClick={copyEmail}>주소 복사</button>
      </div>
      <span aria-live="polite">{status}</span>
    </details>
  );
}
