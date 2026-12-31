import { motion } from 'framer-motion';

/**
 * Con dấu sáp vàng champagne 3D trên phong bì xanh băng – trắng ngà
 */
export default function WaxSeal({ onClick, disabled = false }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chạm để mở thiệp"
      className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
    >
      {/* Outer pulse ring */}
      <span className="animate-seal-pulse pointer-events-none absolute -inset-3 rounded-full" />

      {/* Wax Seal - Irregular organic shape */}
      <div className="relative">
        <div
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#F3E7CA] via-[#D9C08C] to-[#B09052] shadow-[0_8px_22px_rgba(22,50,74,0.28),inset_0_2px_4px_rgba(255,252,240,0.75),inset_0_-1px_3px_rgba(22,50,74,0.16)] sm:h-16 sm:w-16"
          style={{ borderRadius: '48% 52% 50% 50% / 50% 48% 52% 50%' }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-white/45 via-transparent to-transparent"
            style={{ borderRadius: '48% 52% 50% 50% / 50% 48% 52% 50%' }}
          />

          {/* Inner embossed ring */}
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFBF0]/75 sm:h-11 sm:w-11"
            style={{ borderRadius: '50% 48% 52% 50% / 48% 52% 48% 52%' }}
          >
            {/* Govita Monogram - G with leaf */}
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1B5C8E]/50 text-[#1B5C8E] sm:h-9 sm:w-9">
              <svg
                viewBox="0 0 32 32"
                className="h-5 w-5 opacity-90 sm:h-5.5 sm:w-5.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 10C18 8 15 7 12 8C9 9 7 12 7 16C7 20 9 23 12 24C15 25 18 24 20 22V16H15" />
                <path d="M22 8C24 6 26 6 27 8C26 10 24 10 22 8Z" strokeWidth="1.3" />
              </svg>
            </div>
          </div>
        </div>

        {/* Wax drip effect at bottom */}
        <div
          className="absolute -bottom-1 left-1/2 h-2 w-3 -translate-x-1/2 bg-gradient-to-b from-[#D9C08C] to-[#B09052] opacity-70"
          style={{ borderRadius: '0 0 50% 50%' }}
        />
      </div>
    </motion.button>
  );
}
