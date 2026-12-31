import { eventConfig } from '../data/eventConfig';

/**
 * Hiển thị logo Govita nền trong suốt (/logo.png) thoáng trên mọi nền:
 * - 'watermark': logo gốc giữ nguyên sắc pastel, tương phản dịu để hòa mượt trên nền sáng xanh băng/trắng ngà
 * - 'glow': pill trắng ngà phía sau (giữ lại cho tương thích)
 * - 'light': hiển thị trực tiếp
 */
export default function GovitaLogo({ variant = 'light', className = 'h-14 sm:h-20' }) {
  if (variant === 'watermark') {
    return (
      <img
        src={eventConfig.logoUrl}
        alt={eventConfig.brandName}
        className={`${className} w-auto object-contain select-none`}
        style={{
          opacity: 1,
          filter: 'saturate(1.42) contrast(1.18) brightness(0.95)',
        }}
      />
    );
  }

  if (variant === 'glow') {
    return (
      <div className="relative inline-flex items-center justify-center">
        <span className="pointer-events-none absolute -inset-x-4 -inset-y-1.5 rounded-full bg-white/92 shadow-[0_6px_18px_-8px_rgba(22,50,74,0.22)] ring-1 ring-[#D9C08C]/60" />
        <img
          src={eventConfig.logoUrl}
          alt={eventConfig.brandName}
          className={`relative ${className} w-auto object-contain select-none`}
          style={{ filter: 'saturate(1.42) contrast(1.18) brightness(0.95)' }}
        />
      </div>
    );
  }

  return (
    <img
      src={eventConfig.logoUrl}
      alt={eventConfig.brandName}
      className={`${className} w-auto object-contain`}
    />
  );
}
