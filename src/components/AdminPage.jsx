import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Link2,
  UserCheck,
  Users,
} from 'lucide-react';
import { eventConfig } from '../data/eventConfig';
import { buildCompactInviteUrl } from '../utils/inviteLink';
import EnvelopeStage from './EnvelopeStage';
import GovitaLogo from './GovitaLogo';

const HONORIFIC_OPTIONS = ['Anh', 'Chị', 'Ông', 'Bà', 'Quý Đối tác', 'Quý Khách'];

/**
 * Trang Quản Lý & Tạo Link Thiệp tại đường dẫn /admin (hoặc /quan-ly)
 */
export default function AdminPage({ onNavigateHome }) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Guest Link Builder form state
  const [honorific, setHonorific] = useState('Anh');
  const [fullName, setFullName] = useState('');
  const [title, setTitle] = useState('');
  const [cardType, setCardType] = useState('vip'); // 'vip' | 'internal'

  // Live preview recipient
  const previewRecipient = useMemo(() => {
    if (cardType === 'internal') {
      return {
        name: eventConfig.defaultRecipient.name,
        title: eventConfig.defaultRecipient.title,
      };
    }

    const combinedName = fullName.trim()
      ? [honorific.trim(), fullName.trim()].filter(Boolean).join(' ')
      : '';
    return {
      name: combinedName || eventConfig.defaultRecipient.name,
      title: combinedName ? title.trim() : eventConfig.defaultRecipient.title,
    };
  }, [honorific, fullName, title, cardType]);

  const generatedUrl = useMemo(() => {
    const combinedName =
      cardType === 'vip' && fullName.trim()
        ? [honorific.trim(), fullName.trim()].filter(Boolean).join(' ')
        : '';

    return buildCompactInviteUrl({
      origin: window.location.origin,
      name: combinedName,
      title: cardType === 'vip' ? title.trim() : '',
      type: cardType,
    });
  }, [honorific, fullName, title, cardType]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = generatedUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F9FC] text-[#16324A]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-[#1E72B8]/12 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <GovitaLogo variant="light" className="h-7 sm:h-8" />
            <div className="hidden h-5 w-px bg-[#1E72B8]/15 sm:block" />
            <div className="hidden sm:block">
              <h1 className="text-sm font-bold text-[#16324A]">Quản Lý &amp; Tạo Link Thiệp Mời</h1>
              <p className="text-[11px] text-[#344E63]/75">
                {eventConfig.eventTitle} · Thư Mời Tất Niên 2027
              </p>
            </div>
          </div>

          <a
            href="/"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1E72B8]/18 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1B5C8E] shadow-2xs transition-colors hover:bg-[#EAF5FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Trang thiệp mặc định</span>
          </a>
        </div>
      </header>

      {/* Main Two-Column Workspace */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:py-8">
        {/* Left Column: Link Builder */}
        <section className="lg:col-span-5">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#1E72B8]/12">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B5C8E]">
              <Link2 className="h-4 w-4" />
              <span>Tạo link gọn cho khách mời</span>
            </div>

            <div className="space-y-4">
              {/* Card Type Toggle */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#16324A]/85">Loại thiệp</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCardType('vip')}
                    className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      cardType === 'vip'
                        ? 'border-[#1E72B8] bg-gradient-to-r from-[#1E72B8]/10 to-[#6BC4B8]/18 text-[#16324A] ring-1 ring-[#1E72B8]/35'
                        : 'border-[#16324A]/12 bg-white text-[#344E63]/80 hover:border-[#8BC4E8]'
                    }`}
                  >
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>Đối tác (VIP)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardType('internal')}
                    className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                      cardType === 'internal'
                        ? 'border-[#1E72B8] bg-gradient-to-r from-[#1E72B8]/10 to-[#6BC4B8]/18 text-[#16324A] ring-1 ring-[#1E72B8]/35'
                        : 'border-[#16324A]/12 bg-white text-[#344E63]/80 hover:border-[#8BC4E8]'
                    }`}
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>Nội bộ</span>
                  </button>
                </div>
              </div>

              {cardType === 'vip' && (
                <>
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="col-span-1">
                      <label className="mb-1 block text-xs font-semibold text-[#16324A]/85">Danh xưng</label>
                      <div className="relative">
                        <select
                          value={honorific}
                          onChange={(e) => setHonorific(e.target.value)}
                          className="w-full cursor-pointer appearance-none rounded-xl border border-[#16324A]/15 bg-white py-2 pl-3 pr-8 text-sm text-[#16324A] transition-colors focus:border-[#1E72B8] focus:outline-none focus:ring-2 focus:ring-[#1E72B8]/20"
                        >
                          <option value="">(Trống)</option>
                          {HONORIFIC_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#344E63]/65" />
                      </div>
                    </div>
                    <div className="col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#16324A]/85">Họ và tên</label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="VD: Nguyễn Trí Anh"
                        className="w-full rounded-xl border border-[#16324A]/15 bg-white px-3 py-2 text-sm text-[#16324A] placeholder:text-[#344E63]/40 focus:border-[#1E72B8] focus:outline-none focus:ring-2 focus:ring-[#1E72B8]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#16324A]/85">Chức vụ &amp; Đơn vị</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="VD: Tổng Giám đốc Tập đoàn MEDLATEC"
                      className="w-full rounded-xl border border-[#16324A]/15 bg-white px-3 py-2 text-sm text-[#16324A] placeholder:text-[#344E63]/40 focus:border-[#1E72B8] focus:outline-none focus:ring-2 focus:ring-[#1E72B8]/20"
                    />
                  </div>
                </>
              )}

              {/* Live URL Preview */}
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#16324A]/85">Đường dẫn</label>
                <div className="break-all rounded-xl border border-[#1E72B8]/15 bg-[#F4F9FC] p-2.5 font-mono text-xs text-[#16324A]/85">
                  {generatedUrl}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#1B67A8] to-[#3B9DC4] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:brightness-108"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Đã Copy Link!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Link Gửi Khách</span>
                    </>
                  )}
                </button>

                <a
                  href={generatedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1E72B8]/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#1B5C8E] transition-colors hover:bg-[#EAF5FA]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Mở tab mới</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Live Interactive Preview */}
        <section className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-[#D9C08C]/45 bg-gradient-to-br from-[#FDF5EC] via-[#EAF5FA] to-[#CBE8EE] p-4 shadow-sm transition-colors duration-500 sm:p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-[#16324A] ring-1 ring-[#D9C08C]/55">
                <span className="h-2 w-2 rounded-full bg-[#2F94C9]" />
                <span>Xem trước trực tiếp — Thư Mời Tất Niên 2027</span>
              </span>

              <button
                type="button"
                onClick={() => setPreviewOpen((v) => !v)}
                className="cursor-pointer rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#1B5C8E] ring-1 ring-[#D9C08C]/55 hover:bg-white"
              >
                {previewOpen ? 'Đóng thiệp' : 'Mở thử thiệp'}
              </button>
            </div>

            <div className="flex min-h-[460px] items-center justify-center">
              <EnvelopeStage
                isOpen={previewOpen}
                onOpen={() => setPreviewOpen(true)}
                onClose={() => setPreviewOpen(false)}
                recipient={previewRecipient}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
