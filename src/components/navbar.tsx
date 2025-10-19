"use client"

import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navbar() {
  return (
    <nav className="w-full px-4 sm:px-6 lg:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* 로고 */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-foreground">StatsAI</h1>
        </div>

        {/* 중앙 네비게이션 링크들 */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-foreground/80 hover:text-foreground transition-colors">
            Features
          </a>
          <a href="#pricing" className="text-foreground/80 hover:text-foreground transition-colors">
            Pricing
          </a>
          <a href="#about" className="text-foreground/80 hover:text-foreground transition-colors">
            About
          </a>
          <a href="#contact" className="text-foreground/80 hover:text-foreground transition-colors">
            Contact
          </a>
          <a href="#docs" className="text-foreground/80 hover:text-foreground transition-colors">
            Docs
          </a>
        </div>

        {/* 우측 CTA 버튼들 */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <Button variant="ghost" size="sm">
            Login
          </Button>
          <Button size="sm">
            Join up
          </Button>
        </div>
      </div>
    </nav>
  )
}
