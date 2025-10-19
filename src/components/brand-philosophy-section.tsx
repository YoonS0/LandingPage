"use client"

export function BrandPhilosophySection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">우리가 시작한 이유</h2>
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: image placeholder */}
          <div className="w-full">
            <div className="aspect-[4/3] w-full rounded-xl border bg-muted/30 flex items-center justify-center">
              <span className="text-muted-foreground">브랜드 이미지</span>
            </div>
          </div>

          {/* Right: story paragraph */}
          <div className="text-muted-foreground text-lg leading-relaxed">
            <p>
              오가닉 멍냥은 반려가족이 매일 마주하는 식탁의 고민에서 시작했습니다. 재료의 출처와 제조 과정
              하나까지 투명하게 공개하며, 자연에 가까운 방식으로 정직하게 만들고자 합니다. 신선한 원료,
              불필요한 첨가물 배제, 그리고 생산지의 윤리까지 고려한 선택으로 우리 가족의 일상을 더 건강하게
              만들겠습니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}


