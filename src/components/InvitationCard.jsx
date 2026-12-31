import { ExternalLink, MapPin, RotateCcw } from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import GovitaLogo from './GovitaLogo';

/** Hoạ tiết góc (triện Tết) màu vàng champagne dịu */
function CornerMotif({ style, flipX = false, flipY = false }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="pointer-events-none absolute text-[#C7A86A]"
      style={{
        width: '7.4cqw',
        height: '7.4cqw',
        transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
        ...style,
      }}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <path d="M4 26V4h22" />
      <path d="M11 21V11h10v7h-5v-4h2" />
      <path d="M4 32v-3h4" />
      <path d="M32 4h-3v4" />
    </svg>
  );
}

/** Ngôi sao lấp lánh trang trí quanh khối năm (gỡ filter drop-shadow nặng GPU trên phone) */
function Sparkle({ style, delay = '0s', size = '3cqw', color = '#D9C08C' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="sparkle-twinkle absolute"
      style={{
        width: size,
        height: size,
        color,
        animationDelay: delay,
        ...style,
      }}
    >
      <path
        d="M12 0C13.2 7.6 16.4 10.8 24 12C16.4 13.2 13.2 16.4 12 24C10.8 16.4 7.6 13.2 0 12C7.6 10.8 10.8 7.6 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Thiệp "Thư Mời" — phối màu Pastel Blue · Mint Teal · Ivory · Champagne theo ảnh mẫu Govita.
 * Phần dưới: số 2027 cỡ lớn (trái) + hình linh dương pha lê xanh ngọc (phải).
 */
export default function InvitationCard({ recipient, onClose }) {
  const { hour, dayMonth, year } = eventConfig.timeParts || {
    hour: '18:00',
    dayMonth: '18.01',
    year: '2027',
  };

  const name = (recipient?.name || '').trim();
  const title = (recipient?.title || '').trim();
  const nameFontSize = name.length > 34 ? 'max(10.5px, 2.65cqw)' : name.length > 20 ? 'max(11.5px, 2.9cqw)' : 'max(14px, 3.8cqw)';
  const titleFontSize = title.length > 45 ? 'max(9.5px, 2.2cqw)' : 'max(10px, 2.45cqw)';

  return (
    <div className="stage-card mx-auto w-full">
      <div
        className="letter-card relative w-full overflow-hidden rounded-[3.2cqw] text-center shadow-[0_24px_54px_-22px_rgba(22,50,74,0.24)]"
        style={{
          minHeight: '124.4cqw',
          background:
            'radial-gradient(64% 54% at 0% 8%, rgba(250, 224, 200, 0.72) 0%, transparent 66%), radial-gradient(62% 52% at 100% 10%, rgba(164, 218, 238, 0.65) 0%, transparent 68%), radial-gradient(68% 58% at 8% 92%, rgba(154, 220, 222, 0.62) 0%, transparent 68%), radial-gradient(60% 50% at 96% 92%, rgba(248, 226, 202, 0.62) 0%, transparent 66%), linear-gradient(155deg, #FDF9F4 0%, #F4FAFC 50%, #EDF7FA 100%)',
        }}
      >
        {/* Soft luminous sheen + subtle edge framing */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 35%, rgba(255,255,255,0.52) 0%, transparent 68%), radial-gradient(ellipse at center, transparent 62%, rgba(217,192,140,0.16) 100%)',
          }}
        />

        {/* Mạng lưới công nghệ mờ ở góc trên phải & dưới trái giống ảnh mẫu */}
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[28cqw] w-[28cqw] opacity-45"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="0.6"
        >
          <path d="M120 14 L82 28 L96 64 L120 48 M82 28 L52 10 L36 38 L96 64 M52 10 L18 0 M96 64 L66 84 L36 38" />
          <circle cx="82" cy="28" r="1.8" fill="#FFFFFF" stroke="none" />
          <circle cx="96" cy="64" r="1.6" fill="#FFFFFF" stroke="none" />
          <circle cx="52" cy="10" r="1.4" fill="#FFFFFF" stroke="none" />
          <circle cx="36" cy="38" r="1.5" fill="#FFFFFF" stroke="none" />
          <circle cx="66" cy="84" r="1.2" fill="#FFFFFF" stroke="none" />
        </svg>

        {/* Điểm nhấn hoa đào rất nhẹ ở hai góc trên */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[2cqw] top-[2.6cqw] h-[6cqw] w-[6cqw] rounded-full opacity-55"
          style={{
            background: 'radial-gradient(circle, rgba(244,180,196,0.55) 0%, rgba(248,220,228,0.2) 55%, transparent 75%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[3cqw] top-[2.2cqw] h-[5.2cqw] w-[5.2cqw] rounded-full opacity-45"
          style={{
            background: 'radial-gradient(circle, rgba(244,180,196,0.5) 0%, rgba(248,220,228,0.18) 55%, transparent 75%)',
          }}
        />

        {/* 4 hoạ tiết góc */}
        <CornerMotif style={{ top: '13.4cqw', left: '9.2cqw' }} />
        <CornerMotif style={{ top: '13.4cqw', right: '9.2cqw' }} flipX />
        <CornerMotif style={{ top: '52.5cqw', left: '9.2cqw' }} flipY />
        <CornerMotif style={{ top: '52.5cqw', right: '9.2cqw' }} flipX flipY />

        {/* ===== Nội dung chữ ===== */}
        <div
          className="relative z-10 flex flex-col items-center"
          style={{ padding: '5.2cqw 15cqw 58cqw' }}
        >
          {/* Logo Govita nổi tự nhiên trên nền sáng */}
          <GovitaLogo variant="watermark" className="h-[6.2cqw]" />

          {/* THƯ MỜI */}
          <h1
            className="font-display-tech uppercase"
            style={{
              marginTop: '2.2cqw',
              fontSize: 'max(21px, 8.8cqw)',
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: '0.015em',
              background: 'linear-gradient(180deg, #165B9E 0%, #1F7CC2 46%, #36A6C7 82%, #5BBFB9 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: '#1E72B8',
            }}
          >
            {eventConfig.letterTitle}
          </h1>

          {/* Phụ đề: Year End Party 2026 · Tất Niên */}
          <p
            className="flex items-center justify-center gap-[1.8cqw] uppercase"
            style={{
              marginTop: '1.8cqw',
              fontSize: 'max(7.5px, 2.05cqw)',
              lineHeight: 1.35,
              fontWeight: 700,
              letterSpacing: '0.16em',
              color: '#A68B5B',
            }}
          >
            <span className="h-px w-[5cqw] bg-gradient-to-r from-transparent to-[#C7A86A]/85" />
            <span>{eventConfig.letterSubtitle}</span>
            <span className="h-px w-[5cqw] bg-gradient-to-l from-transparent to-[#C7A86A]/85" />
          </p>

          {/* Kính gửi khách mời */}
          <div style={{ marginTop: '3.2cqw', width: '74cqw' }}>
            <p style={{ fontSize: nameFontSize, lineHeight: 1.28, color: '#16324A', fontWeight: 500 }}>
              {eventConfig.greetingPrefix}{' '}
              <span style={{ fontWeight: 700, color: '#185A94' }}>{name}</span>,
            </p>
            {title && (
              <p
                style={{
                  marginTop: '0.5cqw',
                  fontSize: titleFontSize,
                  lineHeight: 1.3,
                  color: '#344E63',
                  fontWeight: 500,
                }}
              >
                {title}
              </p>
            )}
          </div>

          {/* Lời mời */}
          <p
            style={{
              marginTop: '3cqw',
              width: '70cqw',
              fontSize: 'max(10px, 2.4cqw)',
              lineHeight: 1.6,
              color: '#2B4459',
            }}
          >
            {eventConfig.invitationText}
          </p>

          {/* Lời chúc */}
          <p
            style={{
              marginTop: '2.8cqw',
              fontSize: 'max(10px, 2.45cqw)',
              lineHeight: 1.3,
              color: '#344E63',
            }}
          >
            {eventConfig.wishIntro}
          </p>
          <p
            className="font-display-tech flex flex-wrap justify-center uppercase"
            style={{
              marginTop: '1.4cqw',
              maxWidth: '72cqw',
              fontSize: 'max(9.5px, 2.45cqw)',
              lineHeight: 1.3,
              fontWeight: 700,
              letterSpacing: '0.025em',
              color: '#16324A',
            }}
          >
            {eventConfig.wishMotto.split(' · ').map((phrase, idx, arr) => (
              <span key={phrase} className="whitespace-nowrap">
                {phrase}
                {idx < arr.length - 1 && <span className="mx-[0.55cqw] text-[#C7A86A]">·</span>}
              </span>
            ))}
          </p>

          {/* Thông tin buổi tiệc — thẻ kính mờ viền vàng champagne giống ảnh mẫu */}
          <a
            href={eventConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-[1.8cqw] border border-[#D9C08C]/65 bg-white/80 shadow-[0_6px_20px_-10px_rgba(30,114,184,0.16)] transition-colors hover:bg-white"
            style={{
              marginTop: '2.8cqw',
              width: '72cqw',
              padding: '2cqw 2.6cqw',
            }}
          >
            <p
              className="font-display-tech uppercase"
              style={{
                fontSize: 'max(9.5px, 2.4cqw)',
                lineHeight: 1.35,
                fontWeight: 700,
                letterSpacing: '0.03em',
                color: '#1862A8',
              }}
            >
              Tất Niên Govita {year} · {hour} – 22:00
            </p>
            <p style={{ marginTop: '0.7cqw', fontSize: 'max(9.5px, 2.35cqw)', lineHeight: 1.4, color: '#16324A', fontWeight: 600 }}>
              {eventConfig.weekday}, {dayMonth}/{year} · {eventConfig.venueName}
            </p>
            <p
              className="underline-offset-[0.35cqw] group-hover:underline"
              style={{ marginTop: '0.35cqw', fontSize: 'max(9px, 2.15cqw)', lineHeight: 1.4, color: '#344E63' }}
            >
              {eventConfig.venueAddress}
            </p>
          </a>
        </div>

        {/* ===== 20 / 27 trên–dưới phá cách (chữ thuần nghiêng tốc độ + bóng kép + tia sáng champagne) ===== */}
        <div
          className="pointer-events-none absolute z-20 flex select-none flex-col items-start"
          style={{ left: '11.5cqw', bottom: '8.5cqw', transform: 'skewX(-8deg)' }}
          aria-hidden="true"
        >
          {/* Tầng trên: 20 ánh kim vàng champagne – trắng bạc + bóng dư ảnh xanh băng */}
          <div className="relative" style={{ marginLeft: '0.5cqw' }}>
            <span
              className="font-display-tech absolute select-none"
              style={{
                left: '1.1cqw',
                top: '0.9cqw',
                fontSize: '21.5cqw',
                lineHeight: 0.82,
                fontWeight: 900,
                letterSpacing: '-0.055em',
                color: 'rgba(139, 196, 232, 0.32)',
              }}
            >
              20
            </span>
            <span
              className="font-display-tech animate-shimmer relative block"
              style={{
                fontSize: '21.5cqw',
                lineHeight: 0.84,
                fontWeight: 900,
                letterSpacing: '-0.055em',
                paddingRight: '0.06em',
                paddingBottom: '0.04em',
                background:
                  'linear-gradient(110deg, #B89452 0%, #E8D2A0 26%, #FFFFFF 50%, #E8D2A0 74%, #B89452 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: '#C7A86A',
              }}
            >
              20
            </span>
          </div>

          {/* Tia ánh sáng vàng champagne – trắng mảnh xẻ ngang giữa 20 và 27 */}
          <div
            className="relative z-10"
            style={{
              marginTop: '-0.8cqw',
              marginBottom: '-1.3cqw',
              marginLeft: '-1cqw',
              width: '41cqw',
              height: '0.5cqw',
              background:
                'linear-gradient(90deg, transparent 0%, #C7A86A 28%, #FFFFFF 55%, #49B6C9 82%, transparent 100%)',
              boxShadow: '0 0 1.4cqw rgba(217,192,140,0.85)',
              transform: 'rotate(-2.2deg)',
              borderRadius: '999px',
            }}
          />

          {/* Tầng dưới: 27 lệch phải mạnh hơn, đặc xanh lam sâu – xanh ngọc + bóng dư ảnh champagne */}
          <div className="relative" style={{ marginLeft: '7.2cqw' }}>
            <span
              className="font-display-tech absolute select-none"
              style={{
                left: '1.2cqw',
                top: '1cqw',
                fontSize: '25.5cqw',
                lineHeight: 0.8,
                fontWeight: 900,
                letterSpacing: '-0.06em',
                color: 'rgba(217, 192, 140, 0.36)',
              }}
            >
              27
            </span>
            <span
              className="font-display-tech animate-shimmer relative block"
              style={{
                fontSize: '25.5cqw',
                lineHeight: 0.84,
                fontWeight: 900,
                letterSpacing: '-0.06em',
                paddingRight: '0.08em',
                paddingBottom: '0.04em',
                background:
                  'linear-gradient(110deg, #104985 0%, #1F7CC2 26%, #6BD0D6 50%, #1F7CC2 74%, #104985 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: '#1E72B8',
              }}
            >
              27
            </span>
          </div>
        </div>

        {/* Quầng xanh băng – ngọc dịu phía sau con dê pha lê xanh (radial-gradient thuần, không blur GPU) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 rounded-full"
          style={{
            right: '-6cqw',
            bottom: '-4cqw',
            width: '56cqw',
            height: '56cqw',
            background:
              'radial-gradient(closest-side, rgba(139,196,232,0.4) 0%, rgba(107,196,184,0.18) 46%, transparent 74%)',
          }}
        />

        {/* ===== Hình linh dương pha lê xanh ngọc (gỡ drop-shadow nặng GPU khi animate scale trên phone) ===== */}
        <img
          src={eventConfig.goatImage}
          alt=""
          aria-hidden="true"
          draggable={false}
          decoding="async"
          className="pointer-events-none absolute z-30 max-w-none select-none"
          style={{
            right: '-2.2cqw',
            bottom: '-7cqw',
            width: '48cqw',
          }}
        />

        {/* Dải ánh kim vàng champagne – bạc kết nối số 27 với linh dương xanh */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 z-40 h-[34cqw] w-full select-none overflow-hidden rounded-b-[3.2cqw]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 100 34"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient id="bridgeGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#D9C08C" stopOpacity="0" />
                <stop offset="18%" stopColor="#C7A86A" stopOpacity="0.82" />
                <stop offset="46%" stopColor="#FFFFFF" stopOpacity="0.98" />
                <stop offset="76%" stopColor="#D9C08C" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#D9C08C" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="bridgeHalo" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8BC4E8" stopOpacity="0" />
                <stop offset="35%" stopColor="#D9C08C" stopOpacity="0.34" />
                <stop offset="65%" stopColor="#6BC4B8" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#D9C08C" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Quầng sáng mềm thuần SVG stroke (bỏ feGaussianBlur sát thủ GPU mobile) */}
            <path
              d="M26 27.6 C 36 28.0, 44 29.0, 49.2 30.8 C 50.6 31.8, 52 32.4, 54 32.3 C 59 32.1, 63 31.8, 68 31.1 C 72 30.6, 75 30.2, 79 30.1"
              stroke="url(#bridgeHalo)"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d="M26 27.6 C 36 28.0, 44 29.0, 49.2 30.8 C 50.6 31.8, 52 32.4, 54 32.3 C 59 32.1, 63 31.8, 68 31.1 C 72 30.6, 75 30.2, 79 30.1"
              stroke="url(#bridgeHalo)"
              strokeWidth="5.2"
              strokeLinecap="round"
              opacity="0.2"
            />
            {/* Dải sáng chính nối 2027 với linh dương */}
            <path
              d="M26 27.6 C 36 28.0, 44 29.0, 49.2 30.8 C 50.6 31.8, 52 32.4, 54 32.3 C 59 32.1, 63 31.8, 68 31.1 C 72 30.6, 75 30.2, 79 30.1"
              stroke="url(#bridgeGold)"
              strokeWidth="0.65"
              strokeLinecap="round"
            />
            {/* Sợi chỉ ánh kim mảnh song hành */}
            <path
              d="M32 26.8 C 40 27.3, 46.8 28.8, 50.6 30.6 C 52.4 31.9, 54.8 33.1, 59 33.0 C 64 32.8, 68 31.8, 74 30.8"
              stroke="url(#bridgeGold)"
              strokeWidth="0.28"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Bụi vàng champagne & trắng ngọc toả dọc điểm nối */}
            <g fill="#E8D5AB">
              <circle cx="38.6" cy="28.4" r="0.25" opacity="0.82" />
              <circle cx="40.8" cy="28.7" r="0.28" opacity="0.9" />
              <circle cx="44.4" cy="28.6" r="0.22" opacity="0.75" />
              <circle cx="47.4" cy="30.2" r="0.32" opacity="0.95" />
              <circle cx="46.2" cy="31.5" r="0.2" opacity="0.7" />
              <circle cx="50.6" cy="32.4" r="0.26" opacity="0.85" />
              <circle cx="54.8" cy="32.5" r="0.34" opacity="0.95" />
              <circle cx="58.6" cy="31.9" r="0.24" opacity="0.8" />
              <circle cx="62.4" cy="31.3" r="0.28" opacity="0.85" />
              <circle cx="66.8" cy="30.5" r="0.22" opacity="0.7" />
              <circle cx="70.4" cy="29.8" r="0.26" opacity="0.75" />
              <circle cx="60.6" cy="30.2" r="0.2" opacity="0.65" />
            </g>
            <g fill="#8BC4E8">
              <circle cx="47.4" cy="30.2" r="0.65" opacity="0.28" />
              <circle cx="54.8" cy="32.5" r="0.7" opacity="0.3" />
              <circle cx="62.4" cy="31.3" r="0.6" opacity="0.25" />
            </g>
          </svg>

          {/* Sao lấp lánh nhấn điểm giao giữa 2027 và linh dương xanh */}
          <Sparkle style={{ left: '49.4cqw', top: '28.8cqw' }} size="1.9cqw" delay="0.4s" color="#D9C08C" />
          <Sparkle style={{ left: '57.4cqw', top: '29.2cqw' }} size="1.25cqw" delay="1.5s" color="#49B6C9" />
        </div>
      </div>

      {/* Nút thao tác ngoài thiệp */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        <a
          href={eventConfig.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1B67A8] to-[#3B9DC4] px-4 py-2 text-xs font-semibold text-white shadow-sm ring-1 ring-[#D9C08C]/50 transition-all hover:brightness-108"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>Xem bản đồ</span>
          <ExternalLink className="h-3 w-3 opacity-80" />
        </a>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C9AE74]/75 bg-white/88 px-4 py-2 text-xs font-semibold text-[#16324A] transition-all hover:bg-white"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#1B5C8E]" />
          <span>Đóng thiệp</span>
        </button>
      </div>
      <p className="mt-3 text-center text-[11px] font-medium text-[#344E63]/90">
        Trang phục: {eventConfig.dressCodeText}
      </p>
    </div>
  );
}
