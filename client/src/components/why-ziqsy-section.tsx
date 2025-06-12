import { motion } from "framer-motion";

export default function WhyZiqsySection() {
  return (
    <section id="why-ziqsy" className="full-width-bg section-spacing relative" style={{ background: '#f5f4f2' }}>
      <div className="container relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
          style={{ marginBottom: 'var(--space-3xl)' }}
        >
          <h2 className="text-3xl md:text-4xl font-light mb-4 md:mb-6" style={{ color: '#000000' }}>
            Why Ziqsy?
          </h2>
          <p className="text-lg font-light" style={{ color: '#000000', maxWidth: '64rem', margin: '0 auto' }}>
            Stop settling for "okay" health when you could be unstoppable.
          </p>
          <p className="text-lg font-light" style={{ color: '#000000', maxWidth: '64rem', margin: 'var(--space-md) auto 0 auto' }}>
            While others focus on symptoms, Ziqsy optimizes everything—your energy, skin, mind, and longevity. We unite modern science with ancient wisdom, factor in your DNA and heritage, and automate the complexity so you can focus on living your best life.
          </p>
          <p className="text-lg font-light italic" style={{ color: '#000000', maxWidth: '64rem', margin: 'var(--space-md) auto 0 auto' }}>
            Because your health journey should be as extraordinary as you are.
          </p>
        </motion.div>
      </div>
    </section>
  );
}