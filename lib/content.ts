// Semua konten homepage. Fakta (nama varian, isi, kota) bersumber dari
// Instagram @officialdonat_bahagia per Desember 2026.
import type { TuckPileFooterProps } from "@/components/ui/tuck-pile-footer";

const img = (name: string) => `/images/dobah/${name}.jpg`;

export const instagram = "https://www.instagram.com/officialdonat_bahagia/";
const post = (path: string) => `https://www.instagram.com/${path}/`;

export const nav = [
  { label: "Tentang", href: "#tentang" },
  { label: "Menu", href: "#menu" },
  { label: "Meja Dobah", href: "#meja" },
  { label: "Cerita", href: "#cerita" },
];
export const storeHref = "https://www.google.com/maps/search/?api=1&query=Donat+Bahagia";

// Setiap slide hero punya foto, keterangan, dan judulnya sendiri.
// focus = bagian foto (dari kiri) yang diutamakan saat terpotong di layar mobile.
export const heroSlides = [
  { image: img("hero-banella"), eyebrow: "Donat khas Indonesia, 70 varian rasa", title: "Semua Wajib Bahagia", focus: "46%" },
  { image: img("hero-chocomint"), eyebrow: "Chocomint Frost dari Couverture Series", title: "Sejuk di Setiap Gigitan", focus: "78%" },
];

export const about = {
  title: "Tentang Dobah",
  text: "Setiap donat dibuat dari hati oleh para pengrajin bahagia. Kami meracik rasa yang akrab di lidah Indonesia, manis maupun gurih, lalu menyajikannya segar untuk menemani momen kecil yang ingin kamu ingat.",
};

// label dan meta muncul saat kartu galeri disorot kursor.
export const galleryRows = [
  [
    { image: img("tray"), label: "Couverture Series", meta: "Disajikan segar" },
    { image: img("icing"), label: "Chocomint Frost", meta: "Dihias dengan tangan" },
    { image: img("gallery-brew"), label: "Choco Mint Brew", meta: "Choco Mint Series" },
    { image: img("podium"), label: "Empat rasa couverture", meta: "Couverture Series" },
  ],
  [
    { image: img("storefront"), label: "Selamat berbahagia", meta: "Toko Dobah" },
    { image: img("matcha-kogane"), label: "Matcha Kogane", meta: "Couverture Series" },
    { image: img("baker"), label: "Para pengrajin bahagia", meta: "Dapur Dobah" },
    { image: img("plate"), label: "Teman jeda sore", meta: "Meja Dobah" },
  ],
];

export const dishes = [
  {
    title: "Matcha Kogane",
    image: img("matcha-kogane"),
    description: "Matcha cream dengan karakter teh yang khas dan tidak terlalu manis, dipadukan dengan cokelat pekat dan balutan couverture.",
  },
  {
    title: "Banella",
    image: img("banella"),
    description: "Banana cream lembut dan pisang karamel di dalam adonan cokelat, dibalut white chocolate couverture yang renyah saat digigit.",
  },
  {
    title: "Passionelle",
    image: img("passionelle-plate"),
    description: "Almond cream yang gurih bertemu asam segar passion fruit. Varian paling cerah di seri ini.",
  },
  {
    title: "Chocomint Frost",
    image: img("chocomint-frost"),
    description: "Choco mint cream yang sejuk di setiap gigitan, untuk kamu yang selalu ada di pihak chocomint.",
  },
];

export const table = {
  title: "Satu meja, tujuh rasa",
  tagline: "Sentuh angka untuk mengenal isinya",
  description: "Couverture Series dan Choco Mint Series dibuat untuk saling melengkapi. Pilih satu donat, lalu temukan minuman pasangannya.",
  image: img("table"),
};

// x, y = posisi titik dalam persen terhadap foto meja
const spots = [
  { x: 22, y: 70, name: "Chocomint Frost", kind: "Donat", detail: "Choco mint cream", image: img("chocomint-frost") },
  { x: 43, y: 66, name: "Matcha Kogane", kind: "Donat", detail: "Matcha cream", image: img("matcha-kogane") },
  { x: 61, y: 43, name: "Banella", kind: "Donat", detail: "Banana cream, pisang karamel", image: img("banella") },
  { x: 77, y: 36, name: "Passionelle", kind: "Donat", detail: "Almond cream, passion fruit", image: img("passionelle-plate") },
  { x: 23, y: 33, name: "Berry Mint Crush", kind: "Minuman", detail: "Stroberi, green mint, choco mint foam", image: img("drink-berry") },
  { x: 43, y: 28, name: "Mint Choco Crack", kind: "Minuman", detail: "Mint, nanas, lapisan cokelat", image: img("drink-crack") },
  { x: 60, y: 15, name: "Choco Mint Brew", kind: "Minuman", detail: "Cold brew, blueberry, karamel", image: img("drink-brew") },
];
export const plates = spots.map((s, i) => ({ ...s, number: String(i + 1).padStart(2, "0") }));
export type Plate = (typeof plates)[number];

export const moment = {
  title: "Teman untuk setiap momen",
  description: "Kumpul bersama sahabat, waktu berkualitas dengan keluarga, atau jeda sebentar untuk diri sendiri. Selalu ada donat yang pas untuk menemaninya.",
  image: img("moment"),
};

export const journals = [
  { title: "Couverture Series resmi hadir", text: "Empat donat cokelat berbalut white chocolate couverture, tersedia di semua toko sejak 5 Desember 2026.", image: img("story-podium"), tag: "Menu baru", href: post("p/DgW1-PDoaBO") },
  { title: "Tempat kencan pertama yang hangat", text: "Tempat yang manis, sambutan yang ramah, dan pilihan rasa yang banyak. Sisanya tinggal obrolan kalian.", image: img("story-date"), tag: "Cerita", href: post("reel/Dg9fG6PP4KG") },
  { title: "Senyum dari para pengrajin", text: "Kebahagiaan kami sederhana: melihat kamu pulang dengan hati yang lebih ringan daripada saat datang.", image: img("story-crew"), tag: "Dapur", href: post("reel/DhNSOyiTS_5") },
  { title: "Choco Mint Series, tiga cara menikmati mint", text: "Dari cold brew sampai lapisan cokelat yang bisa dipecahkan di dinding gelas.", image: img("story-mint"), tag: "Menu baru", href: post("reel/DgL70OYCaOz") },
  { title: "Kursi favoritmu masih di sini", text: "Untuk sahabat yang sering mampir, tim kami sudah hafal pesanan, nama, sampai tempat duduknya.", image: img("story-plate"), tag: "Cerita", href: post("reel/DhHs3FqvUkH") },
];

export const footer: Omit<TuckPileFooterProps, "logo"> = {
  headline: ["Selalu ada kursi", "untuk cerita manismu."],
  intro:
    "Dobah lahir dari tangan para pengrajin yang percaya bahwa hal kecil layak dikerjakan dengan sepenuh hati. Dari adonan pertama hingga balutan couverture terakhir, setiap donat kami siapkan untuk momen yang ingin kamu simpan lebih lama.",
  photos: [
    { src: img("footer-crack"), alt: "Mint Choco Crack dalam gelas berlogo Dobah" },
    { src: img("footer-brew"), alt: "Choco Mint Brew dengan daun mint" },
    { src: img("footer-sahabat"), alt: "Seorang sahabat Dobah menikmati donat" },
    { src: img("footer-banella"), alt: "Donat Banella di atas piring keramik" },
  ],
  note: ["Untuk sahabat Dobah,", "terima kasih sudah", "singgah. Ada yang", "manis di baliknya."],
  sticker: { href: instagram, label: "Sapa Dobah di Instagram" },
  tagline: ["Dibuat dari hati.", "Dinikmati perlahan.", "Semua wajib bahagia."],
  columns: [
    { title: "Jelajahi", links: nav },
    { title: "Koleksi", links: [{ label: "Couverture Series", href: "#menu" }, { label: "Choco Mint Series", href: "#meja" }] },
    { title: "Temui Dobah", links: [{ label: "Instagram", href: instagram }, { label: "Temukan toko", href: storeHref }] },
  ],
  legal: ["© 2026 Donat Bahagia", "Donat khas Indonesia"],
};
