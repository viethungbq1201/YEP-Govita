import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { eventConfig } from '../data/eventConfig';
import GovitaLogo from './GovitaLogo';
import InvitationCard from './InvitationCard';

const EASE_CINEMATIC = [0.16, 1, 0.3, 1];
const EASE_OUT = [0.22, 1, 0.36, 1];

const SPARKLES = [
  { x: -128, y: -138, size: 9, delay: 0.08, dur: 0.85 },
  { x: -64, y: -182, size: 7, delay: 0.12, dur: 0.82 },
  { x: -8, y: -202, size: 11, delay: 0.06, dur: 0.96 },
  { x: 56, y: -186, size: 8, delay: 0.14, dur: 0.84 },
  { x: 122, y: -144, size: 9, delay: 0.1, dur: 0.92 },
  { x: -152, y: -88, size: 6, delay: 0.16, dur: 0.78 },
  { x: 152, y: -92, size: 6, delay: 0.18, dur: 0.78 },
  { x: 0, y: -220, size: 6, delay: 0.2, dur: 0.88 },
];

function GoldBurst() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-[20%] z-40 -translate-x-1/2">
      {/* Wrapper tĩnh giữ tâm; motion.div con chỉ chạy scale/opacity để không bị ghi đè transform */}
      <div className="absolute left-1/2 top-0 h-36 w-60 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={{ opacity: 0, scale: 0.45 }}
          animate={{ opacity: [0, 0.7, 0], scale: [0.45, 1.15, 1.5] }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,253,245,0.92) 0%, rgba(139,196,232,0.45) 32%, rgba(217,192,140,0.22) 58%, transparent 74%)',
            willChange: 'transform, opacity',
          }}
        />
      </div>
      {SPARKLES.map((s, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 0], x: s.x, y: s.y, scale: [0.5, 1, 0.35] }}
          transition={{ duration: s.dur, delay: s.delay, ease: 'easeOut' }}
          className="absolute left-0 top-0 block"
          style={{
            width: s.size,
            height: s.size,
            marginLeft: -s.size / 2,
            marginTop: -s.size / 2,
            background:
              i % 3 === 0
                ? 'radial-gradient(circle, #FFFFFF 0%, #E8D5AB 58%, #C7A86A 100%)'
                : i % 3 === 1
                  ? 'linear-gradient(180deg, #EBF8FC 0%, #6BC4B8 100%)'
                  : 'linear-gradient(180deg, #DCEFF8 0%, #2F94C9 100%)',
            borderRadius: i % 2 === 0 ? '999px' : '2px',
            boxShadow:
              i % 3 === 0
                ? '0 0 8px rgba(217, 192, 140, 0.85)'
                : '0 0 8px rgba(73, 182, 201, 0.75)',
            willChange: 'transform, opacity',
          }}
        />
      ))}
    </div>
  );
}

/** Bức thư bay tách từ miệng dê — 100% GPU transform (x, y, scale, rotate, opacity) cực mượt */
function FlyingEnvelope() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: '-27%', y: '35%', scale: 0.38, rotate: 9.8, opacity: 1 }}
      animate={{
        x: ['-27%', '-6%', '0%'],
        y: ['35%', '6%', '-4%'],
        scale: [0.38, 0.86, 1.12],
        rotate: [9.8, 2.2, 0],
        opacity: [1, 1, 0],
      }}
      transition={{ duration: 0.56, times: [0, 0.56, 1], ease: EASE_CINEMATIC }}
      className="pointer-events-none absolute inset-0 z-40 m-auto aspect-[16/10] w-[58%] max-w-[440px] overflow-hidden rounded-xl border-2 border-[#C9AE74] bg-gradient-to-br from-[#FFFDF9] via-[#FDF6EB] to-[#F3E7D2] shadow-[0_22px_54px_-12px_rgba(22,50,74,0.28)]"
      style={{ willChange: 'transform, opacity' }}
    >
      <svg viewBox="0 0 400 250" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <polygon points="0,0 200,140 0,250" fill="rgba(217,192,140,0.12)" stroke="#C9AE74" strokeWidth="1" />
        <polygon points="400,0 200,140 400,250" fill="rgba(217,192,140,0.16)" stroke="#C9AE74" strokeWidth="1" />
        <polygon points="0,250 200,122 400,250" fill="rgba(243,231,210,0.65)" stroke="#C9AE74" strokeWidth="1.2" />
        <polygon points="0,0 400,0 200,142" fill="#FFFBF4" stroke="#C9AE74" strokeWidth="1.5" />
      </svg>
      <div className="absolute left-1/2 top-[54%] flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#F3E7CA] via-[#D9C08C] to-[#B09052] shadow-md ring-2 ring-[#FFFBF0]/80 sm:h-12 sm:w-12">
        <span className="font-serif-luxury text-lg font-bold text-[#1B5C8E]">G</span>
      </div>
    </motion.div>
  );
}

/**
 * Màn mở đầu sạch tĩnh -> click vào bức thư:
 * 1) Con dê pha lê xanh mở mắt đứng sẵn ngậm bức thư trắng ngà viền vàng champagne
 * 2) Click vào bức thư -> dê mỉm cười nhả thư (crossfade tức thì) + thư bay lên bằng GPU transform
 * 3) Chuyển cảnh chồng mượt: thiệp InvitationCard bung mở liền 1 nhịp
 */
export default function EnvelopeStage({ isOpen, onOpen, onClose, recipient }) {
  const [isReleasing, setIsReleasing] = useState(false);
  const hasOpenedRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    // Preload & decode sẵn cả 3 ảnh (màn giữ thư, nhả thư, và dê trong thiệp) để phone mở không mất/khựng animation
    [eventConfig.envelopeGoatHoldImage, eventConfig.envelopeGoatReleaseImage, eventConfig.goatImage].forEach((src) => {
      const preload = new Image();
      preload.src = src;
      if (typeof preload.decode === 'function') {
        preload.decode().catch(() => {});
      }
    });
  }, []);

  useEffect(() => {
    if (isOpen) {
      hasOpenedRef.current = true;
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isOpen]);

  const handleOpenLetter = () => {
    if (isReleasing || isOpen) return;
    hasOpenedRef.current = true;
    setIsReleasing(true);
    timerRef.current = setTimeout(() => {
      onOpen?.();
    }, 400);
  };

  const handleCloseCard = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    // Reset đồng bộ trước khi đóng để KHÔNG bao giờ nhá Frame 2, mất logo hay FlyingEnvelope
    setIsReleasing(false);
    if (typeof window !== 'undefined' && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    onClose?.();
  };

  const activeRelease = !isOpen && isReleasing;

  return (
    <div className="relative grid w-full place-items-center py-1 sm:py-2" style={{ overflowAnchor: 'none' }}>
      <AnimatePresence initial={false}>
        {!isOpen && (
          <motion.div
            key="goat-envelope-stage"
            initial={hasOpenedRef.current ? { opacity: 0 } : { opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: hasOpenedRef.current ? 0.28 : 0,
              delay: hasOpenedRef.current ? 0.1 : 0,
              ease: EASE_OUT,
            }}
            exit={{
              opacity: 0,
              position: 'absolute',
              pointerEvents: 'none',
              transition: { duration: 0.24, ease: EASE_OUT },
            }}
            className="relative col-start-1 row-start-1 mx-auto w-[96vw] max-w-[780px] select-none"
            style={{ willChange: 'opacity' }}
          >
            {/* Responsive: mobile xếp dọc căn giữa (text trên · ảnh dưới), desktop giữ bố cục thoáng */}
            <div className="relative flex w-full flex-col items-center sm:block">
              {/* Logo rõ nét không nền + tiêu đề Gala căn giữa cân đối trên cả mobile lẫn màn web */}
              <motion.div
                initial={false}
                animate={{ opacity: activeRelease ? 0 : 1, y: activeRelease ? -6 : 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="pointer-events-none z-20 mb-4 flex flex-col items-center gap-2 text-center sm:absolute sm:left-[0%] sm:top-[18%] sm:mb-0 sm:w-[34%]"
                style={{ willChange: 'transform, opacity' }}
              >
                <GovitaLogo variant="watermark" className="h-11 sm:h-11 md:h-12" />
                <div className="mt-1 flex flex-col items-center">
                  <div className="flex items-center gap-2">
                    <span className="h-px w-5 bg-gradient-to-r from-transparent to-[#C7A86A]" />
                    <span className="font-display-tech whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.22em] text-[#9A7C45] sm:text-[10.5px]">
                      Thư Mời Tất Niên
                    </span>
                    <span className="h-px w-5 bg-gradient-to-l from-transparent to-[#C7A86A]" />
                  </div>
                  <span
                    className="font-serif-luxury italic font-bold leading-tight text-[#165B9E] sm:whitespace-nowrap"
                    style={{ fontSize: 'clamp(22px, 2.7vw, 28px)' }}
                  >
                    Xuân Đinh Mùi 2027
                  </span>
                </div>
              </motion.div>

              {/* Khung khóa tỷ lệ 4:3 (dịch nhẹ -3% trên mobile để cân giữa hình con dê, giữ chung cả ảnh & hitbox) */}
              <div className="relative aspect-[4/3] w-full -translate-x-[3%] sm:translate-x-0">
                {/* Frame 1: Con dê tông xanh ngậm thư */}
                <motion.img
                  src={eventConfig.envelopeGoatHoldImage}
                  alt="Linh dương xanh Govita đang ngậm thư mời Tất Niên 2027"
                  draggable={false}
                  loading="eager"
                  initial={false}
                  animate={{ opacity: activeRelease ? 0 : 1 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                  style={{ willChange: 'opacity' }}
                />

                {/* Frame 2: Con dê mỉm cười nhả thư (tải sẵn & decode, crossfade mượt) */}
                <motion.img
                  src={eventConfig.envelopeGoatReleaseImage}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  loading="eager"
                  initial={false}
                  animate={{ opacity: activeRelease ? 1 : 0, scale: activeRelease ? 1.015 : 1 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                  style={{ willChange: 'opacity, transform' }}
                />

                {/* Tách riêng lớp vẽ sheen (pointer-events-none, đủ clipPath + WebkitClipPath) khỏi button để mobile chạm ăn 100% */}
                {!activeRelease && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                      style={{
                        clipPath: 'polygon(25.78% 54.17%, 47.31% 57.87%, 44.01% 78.70%, 22.14% 74.07%)',
                        WebkitClipPath: 'polygon(25.78% 54.17%, 47.31% 57.87%, 44.01% 78.70%, 22.14% 74.07%)',
                      }}
                    >
                      {/* Vệt sáng ánh kim mảnh lướt chéo CHỈ bên trong đúng 4 cạnh bức thư */}
                      <motion.span
                        initial={{ x: '-45%' }}
                        animate={{ x: ['-45%', '220%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2.0, ease: 'easeInOut' }}
                        className="block absolute top-[48%] left-[12%] h-[38%] w-[14%] rotate-[22deg]"
                        style={{
                          background:
                            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 25%, rgba(255,255,255,0.72) 50%, rgba(232,210,160,0.34) 72%, transparent 100%)',
                          willChange: 'transform',
                        }}
                      />
                    </div>

                    {/* Vòng gợn TRÒN ĐỀU đặt đúng tâm dấu sáp thật (34.08%, 67.92%), không bị clipPath cắt */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute z-30 aspect-square w-[5.2%] -translate-x-1/2 -translate-y-1/2"
                      style={{ left: '34.08%', top: '67.92%' }}
                    >
                      <motion.span
                        initial={{ scale: 0.78, opacity: 0 }}
                        animate={{ scale: [0.78, 2.0], opacity: [0.85, 0] }}
                        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
                        className="block h-full w-full rounded-full border-[1.5px] border-[#C7A86A]"
                        style={{ willChange: 'transform, opacity' }}
                      />
                    </div>

                    {/* Nút bấm thuần (KHÔNG clip-path) vùng rộng nhạy trên mọi điện thoại / WebView */}
                    <button
                      type="button"
                      onClick={handleOpenLetter}
                      aria-label="Mở thư mời Tất Niên Govita"
                      className="absolute z-40 cursor-pointer focus:outline-none"
                      style={{
                        left: '19%',
                        top: '52%',
                        width: '31%',
                        height: '30%',
                        background: 'transparent',
                        touchAction: 'manipulation',
                        WebkitTapHighlightColor: 'transparent',
                      }}
                    />
                  </>
                )}

                {/* Bức thư bay tách khỏi miệng dê (chỉ render khi đang mở từ màn dê) */}
                {activeRelease && <FlyingEnvelope />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="card-opened-stage"
            initial={{ opacity: 0, y: 26, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.96,
              position: 'absolute',
              pointerEvents: 'none',
              transition: { duration: 0.22, ease: 'easeOut' },
            }}
            transition={{ duration: 0.48, ease: EASE_CINEMATIC }}
            className="relative col-start-1 row-start-1 w-[92vw] max-w-[600px]"
            style={{ transformOrigin: '50% 54%', willChange: 'transform, opacity' }}
          >
            <GoldBurst />
            <div className="relative z-20 mx-auto w-full">
              <InvitationCard recipient={recipient} onClose={handleCloseCard} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
