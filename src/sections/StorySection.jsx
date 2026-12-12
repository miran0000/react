import { motion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow.jsx'
import { revealFromLeft, revealUp } from '../animations/reveal.js'

export function StorySection() {
  return (
    <section className="story-section section-wrap" id="story">
      <motion.div
        className="story-photo-wrap"
        variants={revealFromLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <img
          className="story-photo"
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85"
          alt="손으로 정성스럽게 내리는 커피"
          loading="lazy"
        />
        <span className="story-photo-label">A MOMENT TO SLOW DOWN</span>
      </motion.div>
      <motion.div
        className="story-copy"
        variants={revealUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
      >
        <Eyebrow>OUR STORY</Eyebrow>
        <h2>좋은 커피를 넘어,<br />좋은 하루를 만듭니다.</h2>
        <p>
          온담은 ‘따뜻한 마음을 담다’라는 이름처럼,
          커피 한 잔에 사람을 생각하는 마음을 담습니다.
          천천히 고른 원두, 매일의 정성, 편안한 공간으로
          당신의 오늘에 작은 온기를 더할게요.
        </p>
        <motion.a
          className="text-link"
          href="#promise"
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.97 }}
        >
          온담이 지키는 약속 <span aria-hidden="true">→</span>
        </motion.a>
        <div className="story-signature" aria-hidden="true">따뜻함을 담다</div>
      </motion.div>
    </section>
  )
}
