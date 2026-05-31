import { AnimatePresence, motion } from 'framer-motion';

const StartupIntro = ({ show }) => (
  <AnimatePresence>
    {show && (
      <motion.div
        className="fixed inset-0 z-50 grid place-items-center bg-slate-950 text-white"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.04, filter: 'blur(18px)' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mx-auto mb-6 h-20 w-20 rounded-[2rem] bg-white/10 shadow-[0_0_80px_rgba(56,189,248,0.35)] ring-1 ring-white/20 backdrop-blur-2xl" />
          <p className="text-4xl font-semibold tracking-normal sm:text-6xl">Atmos OS</p>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.28em] text-white/42">
            cinematic weather engine
          </p>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default StartupIntro;
