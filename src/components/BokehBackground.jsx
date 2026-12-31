import { motion } from 'framer-motion';

/**
 * Hạt ánh sáng bokeh & shimmer — tông xanh băng, xanh ngọc, bạc & vàng champagne
 */
const ORBS = ['#8BC4E8', '#6BC4B8', '#E8D6AF'];
const MOTES = ['#49B6C9', '#E6CFA0', '#B8E0EE'];

const BOKEH_ORBS = [
  { id: 'b1', x: '8%', y: '18%', size: 120, cIdx: 0, delay: 0, duration: 16 },
  { id: 'b2', x: '82%', y: '15%', size: 150, cIdx: 1, delay: 2, duration: 18 },
  { id: 'b3', x: '12%', y: '72%', size: 130, cIdx: 2, delay: 1, duration: 15 },
  { id: 'b4', x: '78%', y: '68%', size: 140, cIdx: 0, delay: 3, duration: 17 },
  { id: 'b5', x: '45%', y: '82%', size: 100, cIdx: 1, delay: 1.5, duration: 14 },
];

const SHIMMER_MOTES = [
  { id: 'm1', x: '15%', y: '25%', size: 4, cIdx: 0, delay: 0.5, duration: 6 },
  { id: 'm2', x: '75%', y: '22%', size: 5, cIdx: 1, delay: 1.5, duration: 7 },
  { id: 'm3', x: '25%', y: '65%', size: 4, cIdx: 2, delay: 2, duration: 5.5 },
  { id: 'm4', x: '85%', y: '55%', size: 5, cIdx: 0, delay: 0.8, duration: 6.5 },
  { id: 'm5', x: '50%', y: '15%', size: 3, cIdx: 1, delay: 3, duration: 5 },
  { id: 'm6', x: '35%', y: '80%', size: 4, cIdx: 2, delay: 1.2, duration: 7.5 },
];

export default function BokehBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {BOKEH_ORBS.map((orb) => {
        const color = ORBS[orb.cIdx % ORBS.length];
        return (
          <motion.div
            key={orb.id}
            style={{
              left: orb.x,
              top: orb.y,
              width: orb.size,
              height: orb.size,
              background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
            }}
            initial={{ opacity: 0.08 }}
            animate={{
              y: [0, -15, 5, 0],
              x: [0, 8, -5, 0],
              opacity: [0.12, 0.25, 0.12],
              scale: [0.95, 1.05, 0.95],
            }}
            transition={{
              duration: orb.duration,
              delay: orb.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full will-change-transform"
          />
        );
      })}

      {SHIMMER_MOTES.map((mote) => {
        const color = MOTES[mote.cIdx % MOTES.length];
        return (
          <motion.div
            key={mote.id}
            style={{
              left: mote.x,
              top: mote.y,
              width: mote.size,
              height: mote.size,
              backgroundColor: color,
              boxShadow: `0 0 ${mote.size * 2}px ${color}`,
            }}
            initial={{ opacity: 0.1 }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.15, 0.5, 0.15],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full"
          />
        );
      })}
    </div>
  );
}
