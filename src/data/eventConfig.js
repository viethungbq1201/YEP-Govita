/**
 * ============================================================================
 * CẤU HÌNH THƯ MỜI TẤT NIÊN — GOVITA YEAR END PARTY 2026 (ĐINH MÙI 2027)
 * ============================================================================
 * Thiết kế đỏ – vàng theo mẫu thiệp gốc, nội dung là thư mời dự tiệc YEP.
 */

export const eventConfig = {
  // 1. Thông tin thương hiệu & tiêu đề
  brandName: 'Govita',
  logoUrl: '/logo.png',
  goatImage: '/goat-ram-2027-pastel.png',
  envelopeGoatHoldImage: '/goat-blue-envelope.png',
  envelopeGoatReleaseImage: '/goat-blue-release.png',
  eventTitle: 'GOVITA YEAR END PARTY 2026',

  // 2. Nội dung thư mời Tất Niên
  letterTitle: 'Thư Mời',
  letterSubtitle: 'Year End Party 2026 · Tất Niên',
  letterYear: '2027',
  greetingPrefix: 'Kính gửi',
  invitationText:
    'Trân trọng kính mời Quý vị đến dự tiệc Tất Niên Govita — Year End Party 2026, cùng nhìn lại một năm đáng nhớ và đón chào Xuân Đinh Mùi 2027.',
  wishIntro: 'Xuân Đinh Mùi 2027, kính chúc Quý vị và gia đình',
  wishMotto: 'An Khang · Thịnh Vượng · Vạn Sự Như Ý',

  // 3. Thời gian tổ chức
  timeDisplay: '18:00 – 22:00 | Tối Thứ Hai, 18/01/2027 (11/12 âm lịch)',
  weekday: 'Thứ Hai',
  timeParts: {
    hour: '18:00',
    dayMonth: '18.01',
    year: '2027',
  },
  timeNote: 'Đón khách & Chụp hình lưu niệm từ 17:30',

  // 4. Địa điểm & Bản đồ Google Maps
  venueName: 'Nhà hàng Aquaria',
  venueAddress: '29 Lê Đức Thọ, Phường Từ Liêm, Hà Nội',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nh%C3%A0+h%C3%A0ng+Aquaria+29+L%C3%AA+%C4%90%E1%BB%A9c+Th%E1%BB%8D+T%E1%BB%AB+Li%C3%AAm+H%C3%A0+N%E1%BB%99i',

  // 5. Quy định trang phục (Dress Code)
  dressCodeText: 'Thanh lịch / Pastel Blue, White & Silver',

  // 6. Lời chào mặc định khi mở thiệp không có tham số khách mời
  defaultRecipient: {
    name: 'Quý Khách Quý & Đại Gia Đình Govita',
    title: 'Cùng toàn thể Ban Lãnh Đạo, Đối Tác & Thành Viên Govita',
  },

  // 7. Mẫu khách mời VIP dùng để test nhanh
  sampleVip: {
    honorific: 'Anh',
    fullName: 'Nguyễn Trí Anh',
    title: 'Tổng Giám đốc Tập đoàn MEDLATEC',
  },

  // 8. Thông tin liên hệ hỗ trợ đón tiếp
  receptionSupport: 'Hỗ trợ đón tiếp (BTC): Ms. [Tên] – 09xx.xxx.xxx',
};

/**
 * Danh sách Slug ngắn tùy chỉnh (/g/<slug>) cho các khách mời trọng điểm.
 */
export const GUEST_PRESETS = {
  medlatec: {
    name: 'Anh Nguyễn Trí Anh',
    title: 'Tổng Giám đốc Tập đoàn MEDLATEC',
    type: 'vip',
  },
  govita: {
    name: 'Đại Gia Đình Govita',
    title: 'Toàn thể Thành viên & Ban Lãnh đạo',
    type: 'internal',
  },
};
