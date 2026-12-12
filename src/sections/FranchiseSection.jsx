import { motion } from 'motion/react'
import { FranchiseStep } from '../components/FranchiseStep.jsx'
import { Eyebrow } from '../components/Eyebrow.jsx'
import { franchiseSteps } from '../data/homePage.js'
import { revealUp } from '../animations/reveal.js'

export function FranchiseSection() {
  return (
    <section className="franchise-section" id="franchise">
      <div className="franchise-inner section-wrap">
        <motion.div
          className="franchise-copy"
          variants={revealUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Eyebrow>GROW WITH ONDAM</Eyebrow>
          <h2>따뜻한 마음을 나누는<br />공간을 함께 만들어요.</h2>
          <p>
            처음의 설렘이 오래 이어지도록, 오픈 준비부터 운영까지
            온담의 경험과 노하우를 함께 나눕니다.
          </p>
          <a className="button button-light" href="#franchise-steps">
            가맹 절차 확인하기 <span aria-hidden="true">↓</span>
          </a>
          <span className="contact-note">상담부터 오픈까지, 온담이 함께합니다.</span>
        </motion.div>
        <div className="franchise-steps" id="franchise-steps">
          {franchiseSteps.map((step) => (
            <FranchiseStep key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  )
}
