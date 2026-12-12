import './App.css'
import { MotionConfig } from 'motion/react'
import { FranchiseSection } from './sections/FranchiseSection.jsx'
import { HeroSection } from './sections/HeroSection.jsx'
import { MenuSection } from './sections/MenuSection.jsx'
import { PromiseSection } from './sections/PromiseSection.jsx'
import { SiteFooter } from './sections/SiteFooter.jsx'
import { SiteHeader } from './sections/SiteHeader.jsx'
import { StorySection } from './sections/StorySection.jsx'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteHeader />
      <main>
        <HeroSection />
        <PromiseSection />
        <MenuSection />
        <StorySection />
        <FranchiseSection />
      </main>
      <SiteFooter />
    </MotionConfig>
  )
}

export default App
