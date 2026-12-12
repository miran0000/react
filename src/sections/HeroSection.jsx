import { useRef, useState } from 'react'
import {
  A11y,
  Autoplay,
  EffectFade,
  Keyboard,
  Navigation,
  Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { motion, useReducedMotion } from 'motion/react'
import { Eyebrow } from '../components/Eyebrow.jsx'
import { heroSlides } from '../data/homePage.js'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const heroTextReveal = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export function HeroSection() {
  const swiperRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const [autoplayPlaying, setAutoplayPlaying] = useState(true)

  const toggleAutoplay = () => {
    const swiper = swiperRef.current

    if (swiper.autoplay.running) {
      swiper.autoplay.stop()
      setAutoplayPlaying(false)
      return
    }

    swiper.autoplay.start()
    setAutoplayPlaying(true)
  }

  return (
    <section className="hero-section" id="home" aria-label="온담커피 소개">
      <Swiper
        className="hero-swiper"
        modules={[A11y, Autoplay, EffectFade, Keyboard, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        speed={prefersReducedMotion ? 0 : 700}
        autoplay={prefersReducedMotion ? false : {
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation
        pagination={{ clickable: true }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
          if (prefersReducedMotion) {
            swiper.autoplay.stop()
            setAutoplayPlaying(false)
          }
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.eyebrow}>
            <article className="hero-slide">
              <motion.img
                className="hero-slide-image"
                src={slide.image}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                initial={false}
                animate={{ scale: activeIndex === index ? 1 : 1.055 }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="hero-slide-shade" />
              <div className="hero-copy">
                <motion.div
                  initial="hidden"
                  animate={activeIndex === index ? 'visible' : 'hidden'}
                  variants={{
                    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
                  }}
                >
                <motion.div variants={heroTextReveal}>
                  <Eyebrow withLine>{slide.eyebrow}</Eyebrow>
                </motion.div>
                <motion.h1 variants={heroTextReveal}>
                  {slide.titleLines[0]}
                  <br />
                  {slide.titleLines[1]}
                </motion.h1>
                <motion.p className="hero-description" variants={heroTextReveal}>
                  {slide.description}
                </motion.p>
                <motion.div className="hero-actions" variants={heroTextReveal}>
                  <a className="button button-dark" href={slide.primaryHref}>
                    {slide.primaryLabel} <span aria-hidden="true">→</span>
                  </a>
                  <a className="text-link" href={slide.secondaryHref}>
                    {slide.secondaryLabel} <span aria-hidden="true">↗</span>
                  </a>
                </motion.div>
                </motion.div>
              </div>
              <motion.div
                className="roast-stamp"
                aria-hidden="true"
                initial={false}
                animate={activeIndex === index
                  ? { opacity: 1, scale: 1, rotate: 9 }
                  : { opacity: 0, scale: 0.7, rotate: -8 }}
                transition={{ duration: 0.7, delay: 0.5, type: 'spring', stiffness: 120 }}
              >
                <span>ROASTED</span>
                <strong>WITH<br />CARE</strong>
                <span>EVERY DAY</span>
              </motion.div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
      <motion.button
        className="hero-autoplay-toggle"
        type="button"
        onClick={toggleAutoplay}
        aria-label={autoplayPlaying ? '슬라이드 자동 재생 일시정지' : '슬라이드 자동 재생 시작'}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
      >
        <span aria-hidden="true">{autoplayPlaying ? 'Ⅱ' : '▶'}</span>
        <span>{autoplayPlaying ? 'PAUSE' : 'PLAY'}</span>
      </motion.button>
    </section>
  )
}
