import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Heart } from "lucide-react";

interface TimelineSectionProps {
  date: string;
  title: string;
  description: string;
  imageUrl: string;
  index: number;
}

export function TimelineSection({
  date,
  title,
  description,
  imageUrl,
  index,
}: TimelineSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative px-6 py-12"
    >
      {/* Timeline dot */}
      <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-pink-300 via-pink-400 to-pink-300 -z-10" />
      
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="absolute left-1/2 top-6 -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg"
      >
        <Heart className="w-6 h-6 text-white fill-white" />
      </motion.div>

      <div className={`flex flex-col gap-6 ${index % 2 === 0 ? 'items-start' : 'items-end'}`}>
        <div className={`w-full max-w-sm ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
          <motion.div
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            
            <div className="p-6">
              <p className="text-sm text-pink-500 mb-2">{date}</p>
              <h3 className="text-xl mb-3">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {description}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
