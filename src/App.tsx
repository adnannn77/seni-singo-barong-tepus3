import KesenianLanding, { type CnlTalkRequest } from "@/components/ui/kesenian-landing"

// Foto dari folder Assets (disalin ke public/images/)
const PLACEHOLDER_IMAGES = {
  hero: "/images/hero.png",
  canvas: "/images/canvas.png",
  call: "/images/call.png",
  cta: "/images/cta.jpeg",
}

// Kontak & tautan media sosial resmi Paguyuban Seni Singo Barong Tepus III
const WHATSAPP_ADMIN_1 = "6282325558239"
const WHATSAPP_ADMIN_2 = "6285228331407"
const BOOKING_ADMINS = [
  { label: "Admin 1 · 0823-2555-8239", phone: WHATSAPP_ADMIN_1 },
  { label: "Admin 2 (Suradal) · 0852-2833-1407", phone: WHATSAPP_ADMIN_2 },
]
const SOSIAL_MEDIA = {
  tiktok: "https://www.tiktok.com/@sb_tepus3",
  instagram: "https://www.instagram.com/singobarong_tepus3",
  youtube: "https://www.youtube.com/@SingoBarongTepus3",
}

export default function App() {
  const handleBooking = (data: CnlTalkRequest) => {
    const teks = [
      "Halo Pengurus Singo Barong Tepus III,",
      `Saya *${data.name}* (${data.company}) ingin menanyakan jadwal pentas:`,
      `- Pilihan Kesenian: ${data.volume}`,
      `- Kontak Pemesan: ${data.email}`,
      data.message ? `- Catatan: ${data.message}` : "",
    ]
      .filter(Boolean)
      .join("\n")

    const targetWa = data.admin || WHATSAPP_ADMIN_1
    const waUrl = `https://wa.me/${targetWa}?text=${encodeURIComponent(teks)}`
    window.location.href = waUrl
  }

  return (
    <KesenianLanding
      brand="Singo Barong"
      logo={
        <img
          src="/images/logo.jpeg"
          alt="Logo Singo Barong Tepus III"
          style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
        />
      }
      palette="ember"
      nav={[
        { label: "Beranda", href: "#top" },
        { label: "Kesenian", href: "#product" },
        { label: "Galeri", href: "#gallery" },
        { label: "Konsultasi", href: "#demo" },
        { label: "Kontak", href: "#talk" },
        { label: "Tentang", href: "#company" },
      ]}
      login={null}
      action={{ label: "Undang Pentas" }}
      announcement={{
        label: "Padukuhan Tepus III · Kalurahan Tepus, Gunungkidul",
        href: "https://www.google.com/maps/search/?api=1&query=Padukuhan+Tepus+III,+Tepus,+Gunungkidul",
      }}
      title={"Singo Barong\nTepus III."}
      subtitle="Paguyuban Seni Jathilan & Reog Ponorogo dari Padukuhan Tepus III, Gunungkidul. Melayani pementasan untuk hajatan, rasulan, dan acara budaya."
      motto="Haywo Kendat Ing Pangudi Lamun Hanggayuh Dadi"
      primaryAction={{ label: "Lihat Detail & Booking" }}
      liveCalls={null}
      images={PLACEHOLDER_IMAGES}
      scenarios={[
        {
          label: "Jathilan",
          alert: "Membutuhkan hiburan rakyat yang enerjik dan akrab untuk hajatan atau bersih desa?",
          reply: "Seni tari kuda lumping khas Gunungkidul dengan iringan gamelan kendang, saron, dan kenong yang menghentak.",
          replyLink: { label: "Lihat detail Jathilan", href: "#product" },
          voice: "Berapa penari dan durasi pentasnya?",
        },
        {
          label: "Reog Ponorogo",
          alert: "Ingin menghadirkan atraksi Dadak Merak yang megah dan memukau tamu undangan?",
          reply: "Menampilkan Barongan Dadak Merak, Bujang Ganong, Jathil, dan Warok lengkap dengan iringan musik reog.",
          replyLink: { label: "Lihat detail Reog", href: "#product" },
          voice: "Bisa tampil di halaman rumah atau lapangan?",
        },
        {
          label: "Paket Gabungan",
          alert: "Acara rasulan atau festival desa butuh pertunjukan seharian penuh?",
          reply: "Kombinasi Jathilan dan Reog Ponorogo dalam satu rangkaian acara, dikoordinasikan langsung oleh Karang Taruna Tepus III.",
          replyLink: { label: "Hubungi kami", href: "#talk" },
          voice: "Langsung atur jadwal lewat WhatsApp ya!",
        },
      ]}
      logosLabel="Melayani berbagai jenis acara masyarakat & instansi"
      logos={[
        { name: "Rasulan Padukuhan", style: "serif", color: "#7a2e1d" },
        { name: "Hajatan Nikah", style: "script", color: "#b4471f" },
        { name: "Khitanan", style: "round", color: "#0f7c6e" },
        { name: "FESTIVAL BUDAYA", style: "mono", color: "#5b3a8c" },
        { name: "Karang Taruna", style: "badge", color: "#d9480f" },
        { name: "Acara Instansi", style: "heavy", color: "#151515" },
      ]}
      canvas={{
        kicker: "Profil Kesenian",
        heading: "Mengenal Jathilan dan\nReog Padukuhan Tepus III",
        title: "Detail Kesenian",
        text: "Dua kesenian rakyat yang terus dijaga dan dipentaskan oleh warga serta pemuda Karang Taruna Padukuhan Tepus III.",
        steps: [
          {
            title: "Jathilan Tepus III",
            panel: "create",
            image: "/images/jathilan-1.png",
            text: "Tarian prajurit berkuda kepang dengan beberapa babak (tari pembuka, babak utama, hingga atraksi) yang diiringi seperangkat gamelan lengkap.",
            highlights: [
              { label: "Pertunjukan", value: "Tari Kuda Lumping" },
              { label: "Iringan", value: "Gamelan Live" },
              { label: "Durasi", value: "± 1 - 2 Jam / Sesi" },
              { label: "Cocok Untuk", value: "Hajatan & Rasulan" },
            ],
            note: "Menampilkan kekompakan penari dan dinamika musik kendang, saron, kenong, serta gong.",
          },
          {
            title: "Reog Ponorogo",
            panel: "policies",
            image: "/images/aksi-reog.jpeg",
            text: "Atraksi megah Dadak Merak (Singa Barong), kelincahan Bujang Ganong, serta formasi Jathil & Warok yang siap memeriahkan acara skala kecil maupun besar.",
            highlights: [
              { label: "Tokoh Utama", value: "Dadak Merak & Ganong" },
              { label: "Formasi", value: "Jathil, Warok & Barong" },
              { label: "Area Pentas", value: "Halaman / Lapangan" },
              { label: "Iringan", value: "Slompret & Kendang Reog" },
            ],
            note: "Properti Barongan Dadak Merak terawat dan dapat tampil fleksibel menyesuaikan luas lokasi.",
          },
          {
            title: "Gamelan & Properti",
            panel: "simulate",
            image: "/images/piranti-reog.jpeg",
            text: "Seluruh pertunjukan diiringi langsung oleh pengrawit lokal Padukuhan Tepus III dengan seperangkat alat musik tradisi dan kostum lengkap.",
            highlights: [
              { label: "Musik", value: "100% Live Pengrawit" },
              { label: "Tim Aktif", value: "35+ Penari & Kru" },
              { label: "Tata Suara", value: "Menyesuaikan Lokasi" },
              { label: "Pengelola", value: "Karang Taruna Tepus III" },
            ],
            note: "Kostum, kuda lumping, dan perangkat gamelan disiapkan langsung oleh paguyuban.",
          },
          {
            title: "Paket & Cara Mengundang",
            panel: "deploy",
            image: "/images/fotbar-3.jpeg",
            text: "Bisa mengundang Jathilan saja, Reog Ponorogo saja, atau paket gabungan keduanya untuk acara seharian penuh.",
            highlights: [
              { label: "Pilihan", value: "Satuan / Gabungan" },
              { label: "Jangkauan", value: "Lokal & Luar Daerah" },
              { label: "Persiapan", value: "Survei Arena H-3" },
              { label: "Kontak Bisnis", value: "WhatsApp Pengurus" },
            ],
            note: "Hubungi pengurus Karang Taruna melalui tombol Undang Pentas untuk cek tanggal dan diskusi teknis.",
          },
        ],
        policies: [
          {
            id: "barongan",
            title: "Barongan & Dadak Merak Lengkap",
            text: "Properti utama Reog Ponorogo dalam kondisi terawat dan siap pentas.",
            on: true,
          },
          {
            id: "gamelan",
            title: "Seperangkat Gamelan & Pengrawit",
            text: "Kendang, saron, kenong, gong, serta slompret Reog dimainkan langsung (live).",
            on: true,
          },
          {
            id: "sound",
            title: "Koordinasi Tata Suara (Sound System)",
            text: "Dapat menyesuaikan dengan sound tuan rumah atau dibantu pengadaan.",
            on: true,
          },
          {
            id: "panggung",
            title: "Fleksibel Halaman atau Lapangan",
            text: "Formasi penari dapat menyesuaikan luas area lokasi acara.",
            on: true,
          },
        ],
        personas: ["Hajatan Nikah", "Khitanan", "Rasulan Desa", "Festival Budaya", "Acara Instansi"],
        intents: [
          "Jathilan 1 Sesi",
          "Reog Ponorogo",
          "Paket Gabungan",
          "Cek Tanggal Kosong",
          "Survei Arena Pentas",
          "Iringan Gamelan Live",
        ],
        channels: [
          {
            id: "whatsapp",
            label: "WhatsApp Bisnis",
            detail: "+62 812-3456-7890 (Ketua Karang Taruna)",
            icon: "whats",
            on: true,
          },
          {
            id: "tiktok",
            label: "TikTok Resmi",
            detail: "15,7 rb pengikut · Cuplikan pentas & latihan",
            icon: "globe",
            on: true,
          },
          {
            id: "instagram",
            label: "Instagram",
            detail: "700+ pengikut · Galeri foto & info jadwal",
            icon: "globe",
            on: true,
          },
          {
            id: "youtube",
            label: "YouTube Channel",
            detail: "Dokumentasi lengkap pertunjukan",
            icon: "globe",
            on: false,
          },
        ],
        samples: [
          { name: "profil-jathilan-tepus3.pdf", size: 248000 },
          { name: "kebutuhan-arena-reog.md", size: 18400 },
          { name: "rundown-paket-hajatan.xlsx", size: 96200 },
        ],
      }}
      call={{
        kicker: "Konsultasi Booking",
        title: "Mudah diajak bicara.\nJelas sejak awal.",
        text: "Contoh percakapan dengan calon pengundang sebelum hari pentas. Untuk konsultasi jadwal, hubungi Admin 1 (0823-2555-8239) atau Admin 2 · Suradal (0852-2833-1407).",
        data: {
          caller: "Pak Hendra (Tuan Rumah)",
          topic: "Konsultasi Booking Hajatan",
          memory: [
            "Admin 1: 0823-2555-8239",
            "Admin 2 (Suradal): 0852-2833-1407",
            "Lokasi: Tepus III, Tepus, Gunungkidul",
          ],
          outcome: "Jadwal dikunci · Jathilan & Reog siap tampil",
          lines: [
            {
              who: "caller",
              mood: -0.45,
              text: "Assalamualaikum Mas, saya ada rencana hajatan bulan depan di Tepus. Apakah Jathilan dan Reog-nya bisa diundang?",
            },
            {
              who: "agent",
              mood: 0.1,
              memory: "Cek kalender · Tanggal tersedia",
              text: "Waalaikumsalam Pak Hendra. Tanggal tersebut masih kosong. Bapak ingin mengundang Jathilan saja, Reog Ponorogo, atau paket keduanya?",
            },
            {
              who: "caller",
              mood: 0.25,
              text: "Kalau halaman rumah sekitar 8x10 meter cukup tidak ya untuk Reog?",
            },
            {
              who: "agent",
              mood: 0.55,
              memory: "Arena 8×10m · Memadai untuk Reog & Jathilan",
              text: "Sangat cukup, Pak. Tim kami juga bisa survei lokasi H-3 untuk memastikan posisi gamelan dan area gerak penari.",
            },
            {
              who: "caller",
              mood: 0.9,
              text: "Wah mantap kalau begitu. Langsung saya kunci jadwalnya ya Mas.",
            },
          ],
        },
      }}
      stats={{
        kicker: "Jejak Digital & Paguyuban",
        title: "Dikenal luas, digerakkan bersama.",
        items: [
          { value: 15.7, decimals: 1, suffix: " rb", label: "Pengikut di TikTok", note: "266,1 rb+ likes · @sb_tepus3" },
          { value: 242, suffix: " rb+", label: "Tayangan di YouTube", note: "167 video · @SingoBarongTepus3" },
          { value: 712, label: "Pengikut di Instagram", note: "@singobarong_tepus3" },
          { value: 100, suffix: "%", label: "Iringan gamelan langsung (live)", note: "Jathilan & Reog Ponorogo" },
        ],
      }}
      gallery={{
        kicker: "Dokumentasi",
        title: "Galeri Singo Barong",
        text: "Potret kesenian, para pemain serta pengrawit, dan perlengkapan pentas Singo Barong Tepus III.",
        items: [
          {
            category: "Pentas Kesenian",
            title: "Atraksi Reog Ponorogo",
            caption: "Penampilan Singo Barong Dadak Merak di hadapan penonton.",
            image: "/images/aksi-reog.jpeg",
          },
          {
            category: "Pentas Kesenian",
            title: "Babak Tari Jathilan",
            caption: "Formasi penari kuda lumping bersama iringan musik tradisi.",
            image: "/images/jathilan-1.png",
          },
          {
            category: "Pentas Kesenian",
            title: "Aksi Penari Jathilan",
            caption: "Gerak tari Jathilan dengan kostum dan properti lengkap.",
            image: "/images/jathilan-2.png",
          },
          {
            category: "Pentas Kesenian",
            title: "Penari Pentas Malam",
            caption: "Potret penari Jathilan saat pementasan malam hari.",
            image: "/images/pemain.jpeg",
          },
          {
            category: "Pemain & Pengrawit",
            title: "Foto Bersama Penari Putri",
            caption: "Kebersamaan para penari Jathilan Singo Barong Tepus III.",
            image: "/images/fotbar-1.jpeg",
          },
          {
            category: "Pemain & Pengrawit",
            title: "Foto Bersama Penari Putra",
            caption: "Personel penari putra dalam balutan busana adat pentas.",
            image: "/images/fotbar-2.jpeg",
          },
          {
            category: "Pemain & Pengrawit",
            title: "Tim Penari Lengkap",
            caption: "Kekompakan penari putra dan putri sebelum tampil di panggung.",
            image: "/images/fotbar-3.jpeg",
          },
          {
            category: "Pemain & Pengrawit",
            title: "Iringan Musik Live",
            caption: "Pengrawit memainkan musik pengiring Reog dan Jathilan secara langsung.",
            image: "/images/musik-live.png",
          },
          {
            category: "Pemain & Pengrawit",
            title: "Potret Tim Pengrawit",
            caption: "Para pengrawit penabuh gamelan pengiring kesenian Tepus III.",
            image: "/images/musik-potret.png",
          },
          {
            category: "Pemain & Pengrawit",
            title: "Pengrawit Gamelan (1)",
            caption: "Aksi pengrawit menjaga tempo dan dinamika pertunjukan.",
            image: "/images/musik-1.png",
          },
          {
            category: "Pemain & Pengrawit",
            title: "Pengrawit Gamelan (2)",
            caption: "Kolaborasi penabuh alat musik tradisional saat pentas.",
            image: "/images/musik-2.png",
          },
          {
            category: "Pemain & Pengrawit",
            title: "Pengrawit Gamelan (3)",
            caption: "Suasana tim musik di balik layar pementasan Singo Barong.",
            image: "/images/musik-3.png",
          },
          {
            category: "Alat & Properti",
            title: "Piranti & Panggung Reog",
            caption: "Dadak Merak, Barongan, kendang, dan perlengkapan panggung Reog Ponorogo.",
            image: "/images/piranti-reog.jpeg",
          },
          {
            category: "Alat & Properti",
            title: "Alat Musik Jathilan",
            caption: "Seperangkat alat musik tradisional pengiring tari Jathilan.",
            image: "/images/piranti-jathilan.png",
          },
        ],
      }}
      quotes={null}
      cta={{
        kicker: "Kontak Bisnis & Booking",
        title: "Siap memeriahkan\nacara Anda.",
        text: "Klik tombol di bawah untuk mengisi detail acara dan terhubung langsung ke WhatsApp Admin Singo Barong Tepus III.",
        action: "Booking via WhatsApp",
      }}
      footer={{
        tagline:
          "Paguyuban Seni Singo Barong Tepus III (Jathilan & Reog Ponorogo). Tepus III, Tepus, Tepus, Kabupaten Gunungkidul.",
        note: "Haywo Kendat Ing Pangudi Lamun Hanggayuh Dadi",
        columns: [
          {
            title: "Kesenian",
            links: [
              { label: "Jathilan", href: "#product" },
              { label: "Reog Ponorogo", href: "#product" },
              { label: "Konsultasi Booking", href: "#demo" },
            ],
          },
          {
            title: "Media Sosial",
            links: [
              { label: "TikTok (@sb_tepus3)", href: SOSIAL_MEDIA.tiktok },
              { label: "Instagram (@singobarong_tepus3)", href: SOSIAL_MEDIA.instagram },
              { label: "YouTube (@SingoBarongTepus3)", href: SOSIAL_MEDIA.youtube },
            ],
          },
        ],
        credit: {
          text: "KKN-T Kelompok 39 - UDB Surakarta",
          logo: "/images/logo-kkn.jpeg",
          href: "https://www.instagram.com/tepusantara?jplx=MWJlYmJlaXB1ZTBxdA==",
        },
        author: {
          text: "Dikembangkan oleh Ahmadi Adnan",
          href: "https://ahmadi-adnan-portfolio.vercel.app/",
        },
      }}
      volumes={["Jathilan", "Reog Ponorogo", "Paket Gabungan", "Konsultasi Dulu"]}
      admins={BOOKING_ADMINS}
      onTalk={handleBooking}
    />
  )
}
