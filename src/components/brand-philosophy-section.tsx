"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function BrandPhilosophySection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          우리가 시작한 이유
        </motion.h2>
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: image placeholder */}
          <motion.div className="w-full" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border bg-muted/30">
              <Image
                src="https://images.unsplash.com/photo-1546443046-ed1ce6ffd1dc?q=80&w=1600&auto=format&fit=crop"
                alt="브랜드 철학 이미지"
                width={1600}
                height={1200}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right: story paragraph */}
          <motion.div className="text-muted-foreground text-lg leading-relaxed" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <p>
              오가닉 멍냥은 반려가족이 매일 마주하는 식탁의 고민에서 시작했습니다. 재료의 출처와 제조 과정
              하나까지 투명하게 공개하며, 자연에 가까운 방식으로 정직하게 만들고자 합니다. 신선한 원료,
              불필요한 첨가물 배제, 그리고 생산지의 윤리까지 고려한 선택으로 우리 가족의 일상을 더 건강하게
              만들겠습니다.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


