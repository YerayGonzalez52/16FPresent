import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { CakeSlice, Calendar, Film, SprayCan } from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  delay: number;
}

function StatCard({ icon, value, label, delay }: StatCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-2xl p-6 shadow-lg text-center"
    >
      <motion.div
        animate={isInView ? { rotate: [0, 360] } : {}}
        transition={{ duration: 0.6, delay: delay + 0.2 }}
        className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full mb-4"
      >
        {icon}
      </motion.div>
      <div className="text-3xl mb-2 bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
        {value}
      </div>
      <div className="text-sm text-gray-600">{label}</div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <div className="py-16 px-6 bg-gradient-to-b from-pink-50 to-white">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl text-center mb-12"
        >
          Nuestro Año en Números
        </motion.h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard
            icon={<Calendar className="w-8 h-8 text-white" />}
            value="365"
            label="Días juntos"
            delay={0.2}
          />
          <StatCard
            icon={<CakeSlice className="w-8 h-8 text-white" />}
            value="30+"
            label="Tartas de Julita"
            delay={0.3}
          />
          <StatCard
            icon={<Film className="w-8 h-8 text-white" />}
            value="∞"
            label="Películas"
            delay={0.4}
          />
          <StatCard
            icon={<SprayCan className="w-8 h-8 text-white" />}
            value="100+"
            label="Colonias olidas"
            delay={0.5}
          />
        </div>
      </div>
    </div>
  );
}