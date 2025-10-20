"use client"

import { Beef, Leaf, SearchCheck } from "lucide-react"
import { motion } from "framer-motion"

export function ProductFeaturesSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-center" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          오가닉 멍냥만의 특별함
        </motion.h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <motion.div className="rounded-xl border p-6" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="mb-4 text-foreground"><Beef className="h-8 w-8" /></div>
            <h3 className="text-xl font-semibold text-foreground">100% 휴먼그레이드</h3>
            <p className="mt-2 text-muted-foreground">
              사람이 먹을 수 있는 등급의 원재료만 사용해 안전성과 신뢰를 높였습니다.
            </p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div className="rounded-xl border p-6" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.05 }}>
            <div className="mb-4 text-foreground"><Leaf className="h-8 w-8" /></div>
            <h3 className="text-xl font-semibold text-foreground">유기농 원료 중심</h3>
            <p className="mt-2 text-muted-foreground">
              인증된 유기농 농장에서 생산된 원료를 바탕으로 자연에 가까운 식단을 지향합니다.
            </p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div className="rounded-xl border p-6" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="mb-4 text-foreground"><SearchCheck className="h-8 w-8" /></div>
            <h3 className="text-xl font-semibold text-foreground">투명한 원산지 공개</h3>
            <p className="mt-2 text-muted-foreground">
              생산지와 제조 과정을 투명하게 공개하여 믿고 선택할 수 있도록 합니다.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


