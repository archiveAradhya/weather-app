import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

const WeatherAlerts = ({ alerts }) => (
  <section className="dashboard-card rounded-[2rem] p-5">
    <div className="mb-4 flex items-center justify-between gap-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/46">Weather Alerts</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Signal monitor</h2>
      </div>
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/12 text-white ring-1 ring-white/12">
        <ShieldAlert className="h-5 w-5" />
      </span>
    </div>

    <div className="grid gap-3 md:grid-cols-3">
      {alerts.map((alert, index) => (
        <motion.article
          key={`${alert.title}-${index}`}
          className="rounded-[1.4rem] bg-white/8 p-4 ring-1 ring-white/10"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-100/70">{alert.level}</p>
          <h3 className="mt-2 font-semibold text-white">{alert.title}</h3>
          <p className="mt-2 text-sm font-medium leading-6 text-white/52">{alert.detail}</p>
        </motion.article>
      ))}
    </div>
  </section>
);

export default WeatherAlerts;
