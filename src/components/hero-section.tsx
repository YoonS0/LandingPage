"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function HeroSection() {
  return (
    <section className="relative py-24 sm:py-28 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-foreground">
              우리의 가족을 위한 가장 순수한 약속, 오가닉 멍냥
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              반려가족의 식탁 위 행복을 위해 원료부터 제조까지 투명하게 만든 오가닉 펫푸드. 가장 가까운 가족에게, 가장 순수한 선택을.
            </p>
            <div className="mt-8 flex w-full max-w-xl gap-3">
              <Input type="email" placeholder="이메일을 입력하세요" className="h-12" />
              <Button size="lg" className="h-12 px-6 whitespace-nowrap">
                사전예약 알림받기
              </Button>
            </div>
          </div>

          {/* Right: 16:9 media placeholder */}
          <div className="relative w-full">
            <div className="aspect-video w-full rounded-xl border bg-muted/30 flex items-center justify-center">
              <span className="text-muted-foreground">제품 이미지 (16:9)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

