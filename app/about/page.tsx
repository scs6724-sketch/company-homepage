import Link from "next/link";

export default function about() {
  const strengths = [
    ["전문 제작", "이미지글래스 중심의 정밀 제작 노하우", "bg-blue-50 text-blue-600", "01"],
    ["풍부한 현장 경험", "고보조명, 경관조명, 특수조명 프로젝트 수행", "bg-indigo-50 text-indigo-600", "02"],
    ["다양한 협업 경험", "매장, 행사, 관공서, 기업 공간 등 다양한 현장 대응", "bg-cyan-50 text-cyan-600", "03"],
  ];

  const partners = [
    "브랜드 매장",
    "프랜차이즈",
    "전시·행사 공간",
    "관공서",
    "건축·인테리어 업체",
    "광고·사인 업체",
  ];

  return (
    <main className="bg-white text-black">
      <section className="px-4 py-9 sm:px-6 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-bold text-blue-500">
            ABOUT K-LIGHT
          </p>

          <h1 className="max-w-4xl text-3xl sm:text-5xl font-black leading-tight md:text-6xl">
            결과로 증명하는
            <br />
            이미지글래스 제작 전문기업
          </h1>

          <p className="mt-6 max-w-5xl text-lg leading-8 text-gray-500">
            케이라이트는 이미지글래스 제작을 중심으로 고보조명, 경관조명, 특수조명 분야에서 다양한 현장 경험을 쌓아온 제작 전문 업체입니다.
          </p>

          <div className="mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6">
              <p className="text-2xl sm:text-4xl font-black text-blue-600">100,000+</p>
              <p className="mt-2 font-bold text-gray-900">누적 제작 건수</p>
              <p className="mt-2 text-sm text-gray-500">정밀 제작 경험</p>
            </div>

            <div className="rounded-3xl border border-cyan-100 bg-cyan-50 p-6">
              <p className="text-2xl sm:text-4xl font-black text-cyan-600">100+</p>
              <p className="mt-2 font-bold text-gray-900">전국 협력 파트너사</p>
              <p className="mt-2 text-sm text-gray-500">현장 대응 네트워크</p>
            </div>

            <div className="rounded-3xl border border-indigo-100 bg-indigo-50 p-6">
              <p className="text-2xl sm:text-4xl font-black text-indigo-600">7년+</p>
              <p className="mt-2 font-bold text-gray-900">전문 제작 경력</p>
              <p className="mt-2 text-sm text-gray-500">전문가 중심 제작</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-6 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-[32px]">
            <img
              src="/images/5.jpg"
              alt="케이라이트 회사 소개 이미지"
              className="aspect-video h-auto md:h-[460px] w-full object-cover"
            />
          </div>

          <div>
            <p className="mb-4 text-sm font-bold text-gray-400">
              EXPERIENCE
            </p>

            <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
              제작부터 현장 적용까지
              <br />
              결과를 고려합니다
            </h2>

            <div className="mt-8 space-y-6 text-lg leading-8 text-gray-600">

  <p>
    케이라이트는 단순한 이미지 제작이 아닌,<br />
    <span className="font-semibold text-black">실제 조명 환경에서 완성되는 결과</span>를 기준으로 제작합니다.
  </p>

  <p>
    매장, 전시장, 행사장, 건축 공간 등 다양한 현장에서의 경험을 바탕으로,<br />
    <span className="font-semibold text-black">공간 목적에 맞는 최적의 결과</span>를 제안합니다.
  </p>

  <p>
    로고, 문구, 패턴 등 브랜드 요소가 자연스럽게 표현될 수 있도록<br />
    <span className="font-semibold text-black">디테일과 완성도</span>를 끝까지 책임집니다.
  </p>

</div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-12 sm:px-6 md:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-4 text-sm font-bold text-gray-400">
            K-LIGHT STRENGTH
          </p>

          <h2 className="mb-12 text-2xl sm:text-4xl font-bold md:text-5xl">
            많은 현장에서 선택받는 이유
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {strengths.map(([title, desc, color, number]) => (
              <div
                key={title}
                className="rounded-3xl bg-white p-5 sm:p-8 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`mb-8 flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-black ${color}`}
                >
                  {number}
                </div>

                <h3 className="text-2xl font-bold">{title}</h3>
                <p className="mt-4 leading-7 text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <p className="mb-4 text-sm font-bold text-gray-400">
              PARTNERSHIP
            </p>

            <h2 className="text-2xl sm:text-4xl font-bold leading-tight md:text-5xl">
              다양한 업종과 함께한
              <br />
              제작 경험
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
  케이라이트는 여러 업종의 고객과 협력하며 <br />
  공간 목적에 맞는 결과물을 제작해왔습니다.
</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {partners.map((partner, index) => (
              <div
                key={partner}
                className={`rounded-2xl border p-5 font-bold shadow-sm ${
                  index % 3 === 0
                    ? "border-blue-100 bg-blue-50"
                    : index % 3 === 1
                    ? "border-slate-100 bg-slate-50"
                    : "border-cyan-100 bg-cyan-50"
                }`}
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-12 sm:px-6 md:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-4 text-sm font-bold text-gray-400">
            QUALITY STANDARD
          </p>

          <h2 className="mb-12 text-2xl sm:text-4xl font-bold md:text-5xl">
            제작 품질 기준
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-blue-100 bg-white p-5 sm:p-8 text-left shadow-sm">
              <div className="mb-6 h-2 w-16 rounded-full bg-blue-500"></div>
              <h3 className="mb-3 text-xl font-bold">선명도 기준</h3>
              <p className="leading-7 text-gray-500">
                투사 환경을 고려한 최적의 이미지 선명도 기준 제작
              </p>
            </div>

            <div className="rounded-3xl border border-indigo-100 bg-white p-5 sm:p-8 text-left shadow-sm">
              <div className="mb-6 h-2 w-16 rounded-full bg-indigo-500"></div>
              <h3 className="mb-3 text-xl font-bold">내구성</h3>
              <p className="leading-7 text-gray-500">
                장시간 사용에도 안정적인 성능 유지
              </p>
            </div>

            <div className="rounded-3xl border border-cyan-100 bg-white p-5 sm:p-8 text-left shadow-sm">
              <div className="mb-6 h-2 w-16 rounded-full bg-cyan-500"></div>
              <h3 className="mb-3 text-xl font-bold">현장 적용성</h3>
              <p className="leading-7 text-gray-500">
                실제 설치 환경을 고려한 제작
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-4 text-sm font-bold text-gray-400">WHY K-LIGHT</p>

          <h2 className="mb-12 text-2xl sm:text-4xl font-bold md:text-5xl">
            케이라이트를 선택하는 이유
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-white p-8">
              <p className="mb-4 text-2xl sm:text-4xl font-black text-blue-600">01</p>
              <p className="font-bold">풍부한 제작 경험</p>
              <p className="mt-2 text-gray-500">다양한 현장 대응 경험</p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-indigo-50 to-white p-8">
              <p className="mb-4 text-2xl sm:text-4xl font-black text-indigo-600">02</p>
              <p className="font-bold">맞춤 제작</p>
              <p className="mt-2 text-gray-500">목적에 맞는 결과물 제작</p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-cyan-50 to-white p-8">
              <p className="mb-4 text-2xl sm:text-4xl font-black text-cyan-600">03</p>
              <p className="font-bold">친절하고 빠른 상담</p>
              <p className="mt-2 text-gray-500">신속한 응대</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:py-28">
        <div className="mx-auto max-w-7xl rounded-[40px] bg-gradient-to-br from-blue-50 via-blue-100 to-white p-5 sm:p-10 text-center md:p-16">
          <p className="mb-4 text-sm font-bold text-blue-400">
            K-LIGHT IN NUMBERS
          </p>

          <h2 className="mb-12 text-2xl sm:text-4xl font-bold text-gray-900 md:text-5xl">
            DATA & PERFORMANCE
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl bg-white p-5 sm:p-8 shadow-md">
              <p className="mb-3 text-3xl sm:text-5xl font-black text-blue-600">100,000+</p>
              <p className="font-medium text-gray-500">누적 제작 건수</p>
            </div>

            <div className="rounded-3xl bg-white p-5 sm:p-8 shadow-md">
              <p className="mb-3 text-3xl sm:text-5xl font-black text-blue-600">100+</p>
              <p className="font-medium text-gray-500">협력 파트너사</p>
            </div>

            <div className="rounded-3xl bg-white p-5 sm:p-8 shadow-md">
              <p className="mb-3 text-3xl sm:text-5xl font-black text-blue-600">전국</p>
              <p className="font-medium text-gray-500">현장 대응</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:py-28">
        <div className="mx-auto max-w-7xl rounded-[40px] bg-black p-5 sm:p-10 text-white md:p-16">
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <h2 className="text-2xl sm:text-4xl font-bold md:text-5xl lg:whitespace-nowrap">
  프로젝트 상담이 필요하신가요?
</h2>

              <p className="mt-6 text-zinc-400">
                제작 이미지, 설치 장소, 목적을 알려주시면 상담드립니다.
              </p>
            </div>

            <div className="flex md:justify-end">
              <Link
                href="/contact"
                className="rounded-full bg-white px-9 py-4 font-bold text-black"
              >
                문의하기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}