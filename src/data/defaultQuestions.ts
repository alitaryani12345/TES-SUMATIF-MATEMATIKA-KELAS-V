import { Question } from '../types';
import imgTokoBuku from '../assets/images/soal_toko_buku_1796189685227.jpg';
import imgPanenJeruk from '../assets/images/soal_panen_jeruk_1796189684831.jpg';
import imgPerpustakaan from '../assets/images/soal_perpustakaan_sd_1796189685752.jpg';
import imgStadion from '../assets/images/soal_stadion_olahraga_1796189686290.jpg';
import imgKoperasiBeras from '../assets/images/soal_koperasi_beras_1796189686380.jpg';
import imgMenabung from '../assets/images/soal_menabung_celengan_1796189686576.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // PILIHAN GANDA (18 SOAL: ID 1 - 18)
  // Lingkup Materi: Bilangan Cacah Sampai 1.000.000
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'Membaca Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Pada papan informasi digital perpustakaan daerah tercatat jumlah total pengunjung selama satu tahun adalah 604.580 orang. Cara membaca bilangan 604.580 yang benar adalah...',
    options: [
      { id: 'A', text: 'enam ratus empat ribu lima ratus delapan puluh' },
      { id: 'B', text: 'enam ratus empat puluh ribu lima ratus delapan puluh' },
      { id: 'C', text: 'enam ratus empat ribu lima ratus delapan' },
      { id: 'D', text: 'enam puluh empat ribu lima ratus delapan puluh' },
    ],
    correctAnswer: 'A',
    explanation:
      'Bilangan 604.580 terdiri atas kelompok ribuan 604 (enam ratus empat ribu) dan kelompok satuan 580 (lima ratus delapan puluh).\nJadi, 604.580 dibaca "enam ratus empat ribu lima ratus delapan puluh".',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Menulis Lambang Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Sebuah kabupaten di Bali memiliki jumlah penduduk sebanyak delapan ratus tujuh puluh ribu empat ratus sembilan jiwa. Penulisan lambang bilangan yang tepat untuk jumlah penduduk tersebut adalah...',
    options: [
      { id: 'A', text: '807.409' },
      { id: 'B', text: '870.049' },
      { id: 'C', text: '870.409' },
      { id: 'D', text: '870.490' },
    ],
    correctAnswer: 'C',
    explanation:
      '"Delapan ratus tujuh puluh ribu" bernilai 870.000, sedangkan "empat ratus sembilan" bernilai 409.\nJika digabungkan, lambang bilangannya menjadi 870.409.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Nilai Tempat Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    diagramType: 'place_value',
    imageCaption: 'Gambar 1. Papan nilai tempat bilangan cacah enam angka',
    text: 'Perhatikan gambar papan nilai tempat bilangan 749.265 di atas! Angka 4 yang dilingkari pada bilangan tersebut menempati nilai tempat...',
    options: [
      { id: 'A', text: 'ratus ribuan' },
      { id: 'B', text: 'puluh ribuan' },
      { id: 'C', text: 'ribuan' },
      { id: 'D', text: 'ratusan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Susunan nilai tempat pada bilangan 749.265 dari kiri ke kanan:\n• 7 = ratus ribuan\n• 4 = puluh ribuan\n• 9 = ribuan\n• 2 = ratusan\n• 6 = puluhan\n• 5 = satuan\nJadi, angka 4 menempati nilai tempat puluh ribuan.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Nilai Angka Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Diketahui bilangan cacah 583.429. Selisih antara nilai angka 8 dan nilai angka 4 pada bilangan tersebut adalah...',
    options: [
      { id: 'A', text: '79.600' },
      { id: 'B', text: '79.960' },
      { id: 'C', text: '76.000' },
      { id: 'D', text: '80.400' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pada bilangan 583.429:\n• Angka 8 menempati nilai tempat puluh ribuan, sehingga nilai angkanya = 80.000.\n• Angka 4 menempati nilai tempat ratusan, sehingga nilai angkanya = 400.\nSelisih = 80.000 - 400 = 79.600.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Dekomposisi Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Bentuk dekomposisi (uraian nilai) yang benar dari bilangan 935.074 adalah...',
    options: [
      { id: 'A', text: '900.000 + 30.000 + 5.000 + 700 + 4' },
      { id: 'B', text: '900.000 + 30.000 + 5.000 + 70 + 4' },
      { id: 'C', text: '900.000 + 3.000 + 500 + 70 + 4' },
      { id: 'D', text: '90.000 + 30.000 + 5.000 + 70 + 4' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dekomposisi 935.074 menurut nilai angkanya:\n900.000 + 30.000 + 5.000 + 0 + 70 + 4 = 900.000 + 30.000 + 5.000 + 70 + 4.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Komposisi Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    diagramType: 'number_cards',
    imageCaption: 'Gambar 2. Enam kartu angka untuk menyusun bilangan cacah',
    text: 'Perhatikan enam kartu angka pada gambar di atas! Bilangan cacah TERBESAR yang dapat disusun dari keenam kartu angka tersebut tanpa pengulangan angka adalah...',
    options: [
      { id: 'A', text: '985.401' },
      { id: 'B', text: '985.410' },
      { id: 'C', text: '984.510' },
      { id: 'D', text: '958.410' },
    ],
    correctAnswer: 'B',
    explanation:
      'Untuk menyusun bilangan cacah terbesar dari kartu angka 4, 0, 8, 5, 1, dan 9, urutkan seluruh angka dari yang paling besar ke yang paling kecil:\n9, 8, 5, 4, 1, 0 → 985.410.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Mengurutkan Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgStadion,
    imageAlt: 'Ilustrasi empat tribun warna-warni di stadion olahraga',
    imageCaption: 'Gambar 3. Empat tribun penonton di Stadion Olahraga',
    text: 'Perhatikan gambar stadion olahraga di atas! Pada sebuah kejuaraan olahraga, total penonton yang tercatat di empat tribun selama satu musim adalah:\n• Tribun Biru: 348.750 orang\n• Tribun Merah: 384.200 orang\n• Tribun Kuning: 348.570 orang\n• Tribun Hijau: 382.900 orang\nUrutan tribun dari yang memiliki jumlah penonton PALING BANYAK ke PALING SEDIKIT adalah...',
    options: [
      { id: 'A', text: 'Merah, Hijau, Biru, Kuning' },
      { id: 'B', text: 'Merah, Hijau, Kuning, Biru' },
      { id: 'C', text: 'Hijau, Merah, Biru, Kuning' },
      { id: 'D', text: 'Biru, Kuning, Hijau, Merah' },
    ],
    correctAnswer: 'A',
    explanation:
      'Bandingkan keempat bilangan dari nilai tempat terbesar:\n384.200 (Merah) > 382.900 (Hijau) > 348.750 (Biru) > 348.570 (Kuning).\nJadi, urutan dari paling banyak ke paling sedikit adalah Merah, Hijau, Biru, Kuning.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Penjumlahan Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Pada bulan Januari, sebuah pabrik roti memproduksi 348.650 bungkus roti. Pada bulan Februari, produksinya mencapai 425.780 bungkus roti. Jumlah seluruh roti yang diproduksi selama dua bulan tersebut adalah...',
    options: [
      { id: 'A', text: '764.330 bungkus' },
      { id: 'B', text: '774.330 bungkus' },
      { id: 'C', text: '774.430 bungkus' },
      { id: 'D', text: '784.430 bungkus' },
    ],
    correctAnswer: 'C',
    explanation:
      'Jumlah produksi dua bulan = 348.650 + 425.780:\n• Satuan: 0 + 0 = 0\n• Puluhan: 5 + 8 = 13 (tulis 3, simpan 1)\n• Ratusan: 1 + 6 + 7 = 14 (tulis 4, simpan 1)\n• Ribuan: 1 + 8 + 5 = 14 (tulis 4, simpan 1)\n• Puluh ribuan: 1 + 4 + 2 = 7\n• Ratus ribuan: 3 + 4 = 7\nHasilnya adalah 774.430 bungkus.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Pengurangan Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Sebuah yayasan sosial memiliki persediaan dana bantuan sebesar Rp850.000,00. Sebanyak Rp467.250,00 telah disalurkan untuk membeli paket sembako. Sisa dana bantuan yang masih dimiliki yayasan tersebut adalah...',
    options: [
      { id: 'A', text: 'Rp382.750,00' },
      { id: 'B', text: 'Rp383.750,00' },
      { id: 'C', text: 'Rp392.750,00' },
      { id: 'D', text: 'Rp482.750,00' },
    ],
    correctAnswer: 'A',
    explanation:
      'Sisa dana = Rp850.000,00 - Rp467.250,00 = Rp382.750,00.\nPembuktian: 382.750 + 467.250 = 850.000.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Penjumlahan & Pengurangan Kontekstual',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgTokoBuku,
    imageAlt: 'Ilustrasi etalase perlengkapan sekolah di toko alat tulis',
    imageCaption: 'Gambar 4. Etalase tas, buku tulis, dan kotak pensil di Toko Alat Tulis',
    text: 'Perhatikan gambar etalase Toko Alat Tulis di atas! Ibu membeli 1 tas sekolah seharga Rp235.000,00, 1 paket buku tulis seharga Rp118.500,00, dan 1 kotak pensil seharga Rp46.500,00. Jika Ibu membayar dengan uang sebesar Rp500.000,00, berapakah uang kembalian yang diterima Ibu?',
    options: [
      { id: 'A', text: 'Rp90.000,00' },
      { id: 'B', text: 'Rp100.000,00' },
      { id: 'C', text: 'Rp110.000,00' },
      { id: 'D', text: 'Rp120.000,00' },
    ],
    correctAnswer: 'B',
    explanation:
      'Total harga belanjaan = Rp235.000 + Rp118.500 + Rp46.500 = Rp400.000,00.\nUang kembalian = Rp500.000,00 - Rp400.000,00 = Rp100.000,00.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Perkalian Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Seorang pedagang alat gambar membeli 45 kotak pensil warna. Jika harga 1 kotak pensil warna adalah Rp18.500,00, berapakah total uang yang harus dibayar pedagang tersebut?',
    options: [
      { id: 'A', text: 'Rp782.500,00' },
      { id: 'B', text: 'Rp822.500,00' },
      { id: 'C', text: 'Rp832.500,00' },
      { id: 'D', text: 'Rp842.500,00' },
    ],
    correctAnswer: 'C',
    explanation:
      'Total pembayaran = 45 × Rp18.500,00.\n• 40 × 18.500 = 740.000\n• 5 × 18.500 = 92.500\nTotal = 740.000 + 92.500 = Rp832.500,00.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Perkalian Bilangan Cacah Kontekstual',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgPanenJeruk,
    imageAlt: 'Ilustrasi panen buah jeruk ke dalam peti kayu',
    imageCaption: 'Gambar 5. Hasil panen jeruk dikemas dalam peti kayu',
    text: 'Perhatikan gambar panen buah jeruk di atas! Selama masa panen raya, sebuah koperasi perkebunan mengumpulkan 2.450 peti kayu buah jeruk. Jika setiap peti berisi 160 buah jeruk, berapa banyak buah jeruk seluruhnya yang terkumpul?',
    options: [
      { id: 'A', text: '382.000 buah' },
      { id: 'B', text: '392.000 buah' },
      { id: 'C', text: '402.000 buah' },
      { id: 'D', text: '412.000 buah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Jumlah seluruh jeruk = 2.450 × 160:\n• 2.450 × 100 = 245.000\n• 2.450 × 60 = 147.000\nTotal = 245.000 + 147.000 = 392.000 buah jeruk.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Pembagian Bilangan Cacah',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Sebuah percetakan menghasilkan 546.000 lembar brosur penyuluhan kesehatan. Brosur tersebut akan dikemas ke dalam kardus, dengan setiap kardus berisi 750 lembar brosur. Berapa banyak kardus yang dibutuhkan untuk mengemas seluruh brosur tersebut?',
    options: [
      { id: 'A', text: '718 kardus' },
      { id: 'B', text: '724 kardus' },
      { id: 'C', text: '728 kardus' },
      { id: 'D', text: '738 kardus' },
    ],
    correctAnswer: 'C',
    explanation:
      'Banyak kardus = 546.000 ÷ 750 = 54.600 ÷ 75 = 728 kardus.\nPembuktian: 728 × 750 = 546.000.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Pembagian Bilangan Cacah Kontekstual',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgPerpustakaan,
    imageAlt: 'Ilustrasi siswa dan kotak donasi buku di perpustakaan sekolah',
    imageCaption: 'Gambar 6. Kegiatan penerimaan buku bacaan di perpustakaan SD',
    text: 'Perhatikan gambar kegiatan di perpustakaan SD Negeri 1 Yehkuning di atas! Perpustakaan sekolah menerima bantuan dana pengadaan buku sebesar Rp960.000,00. Dana tersebut digunakan untuk membeli 24 paket buku bacaan dengan harga yang sama untuk tiap paketnya. Berapakah harga 1 paket buku bacaan tersebut?',
    options: [
      { id: 'A', text: 'Rp35.000,00' },
      { id: 'B', text: 'Rp40.000,00' },
      { id: 'C', text: 'Rp42.000,00' },
      { id: 'D', text: 'Rp45.000,00' },
    ],
    correctAnswer: 'B',
    explanation:
      'Harga 1 paket buku = Rp960.000,00 ÷ 24 = Rp40.000,00.\nPembuktian: 24 × 40.000 = 960.000.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Operasi Hitung Campuran',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Hasil dari operasi hitung campuran 125.000 + 18 × 15.000 adalah...',
    options: [
      { id: 'A', text: '375.000' },
      { id: 'B', text: '385.000' },
      { id: 'C', text: '395.000' },
      { id: 'D', text: '405.000' },
    ],
    correctAnswer: 'C',
    explanation:
      'Sesuai aturan prioritas operasi hitung, perkalian dikerjakan lebih dahulu daripada penjumlahan:\n• 18 × 15.000 = 270.000\n• 125.000 + 270.000 = 395.000.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Operasi Hitung Campuran (Masalah Cerita)',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Seorang peternak ayam memiliki persediaan 480.000 gram pakan ternak. Sebanyak 120.000 gram diberikan untuk ayam pedaging, dan sisanya dibagikan sama rata ke dalam 15 kandang ayam petelur. Banyak pakan yang diterima setiap kandang ayam petelur adalah...',
    options: [
      { id: 'A', text: '22.000 gram' },
      { id: 'B', text: '24.000 gram' },
      { id: 'C', text: '26.000 gram' },
      { id: 'D', text: '32.000 gram' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sisa pakan = 480.000 - 120.000 = 360.000 gram.\nPakan tiap kandang = 360.000 ÷ 15 = 24.000 gram.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Komposisi & Penjumlahan Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Sebuah bilangan cacah enam angka disusun dengan petunjuk berikut:\n• Angka 6 menempati nilai tempat ratusan ribu\n• Angka 0 menempati nilai tempat puluhan ribu\n• Angka 9 menempati nilai tempat ribuan\n• Angka 4 menempati nilai tempat ratusan\n• Angka 7 menempati nilai tempat puluhan\n• Angka 2 menempati nilai tempat satuan\nJika bilangan tersebut ditambah dengan 150.528, maka hasil penjumlahannya adalah...',
    options: [
      { id: 'A', text: '759.000' },
      { id: 'B', text: '760.000' },
      { id: 'C', text: '760.900' },
      { id: 'D', text: '850.000' },
    ],
    correctAnswer: 'B',
    explanation:
      'Komposisi bilangan dari nilai tempat tersebut adalah 609.472.\nHasil penjumlahan = 609.472 + 150.528 = 760.000.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Pengurangan dari Tabel Data Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    diagramType: 'table_produksi',
    imageCaption: 'Gambar 7. Tabel jumlah pengunjung pameran pendidikan selama 4 bulan',
    text: 'Perhatikan tabel data jumlah pengunjung pameran pendidikan selama 4 bulan pada gambar di atas! Selisih antara jumlah pengunjung terbanyak dan paling sedikit adalah...',
    options: [
      { id: 'A', text: '43.150 orang' },
      { id: 'B', text: '52.150 orang' },
      { id: 'C', text: '53.150 orang' },
      { id: 'D', text: '54.250 orang' },
    ],
    correctAnswer: 'C',
    explanation:
      'Dari tabel:\n• Jumlah pengunjung terbanyak = bulan Maret (242.800 orang)\n• Jumlah pengunjung paling sedikit = bulan Februari (189.650 orang)\nSelisih = 242.800 - 189.650 = 53.150 orang.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS (3 SOAL: ID 19 - 21)
  // Ketentuan: Kemungkinan lebih dari 1 pilihan jawaban benar, setiap soal memiliki 3 pilihan jawaban
  // =========================================================================
  {
    id: 19,
    type: 'pgk',
    topic: 'Membaca, Nilai Tempat, & Dekomposisi',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Diketahui bilangan cacah 842.065. Manakah dari pernyataan-pernyataan berikut yang BENAR mengenai bilangan tersebut? (Pilihan jawaban benar bisa lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Bilangan tersebut dibaca "delapan ratus empat puluh dua ribu enam puluh lima"',
      },
      {
        id: 'B',
        text: 'Angka 4 menempati nilai tempat puluh ribuan dengan nilai angka 40.000',
      },
      {
        id: 'C',
        text: 'Bentuk dekomposisinya adalah 800.000 + 40.000 + 2.000 + 600 + 5',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A BENAR: 842.065 dibaca delapan ratus empat puluh dua ribu enam puluh lima.\n• Opsi B BENAR: Angka 4 berada di posisi kelima dari kanan (puluh ribuan), sehingga bernilai 40.000.\n• Opsi C SALAH: Angka 6 menempati puluhan (60), bukan ratusan (600). Dekomposisi yang benar adalah 800.000 + 40.000 + 2.000 + 60 + 5.',
  },
  {
    id: 20,
    type: 'pgk',
    topic: 'Perkalian & Penjumlahan (Gudang Koperasi)',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    imageUrl: imgKoperasiBeras,
    imageAlt: 'Ilustrasi karung beras dan kardus gula di gudang koperasi',
    imageCaption: 'Gambar 8. Persediaan karung beras dan kardus sembako di gudang koperasi',
    text: 'Perhatikan gambar gudang koperasi di atas! Gudang koperasi menyimpan 16 karung beras masing-masing seberat 25.000 gram dan 20 kardus gula masing-masing seberat 15.000 gram. Manakah dari pernyataan-pernyataan berikut yang bernilai BENAR? (Pilihan jawaban benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Total berat seluruh beras di gudang adalah 400.000 gram' },
      { id: 'B', text: 'Total berat seluruh gula di gudang adalah 300.000 gram' },
      { id: 'C', text: 'Total berat gabungan seluruh beras dan gula adalah 700.000 gram' },
    ],
    correctAnswer: ['A', 'B', 'C'],
    explanation:
      '• Total berat beras = 16 × 25.000 gram = 400.000 gram (Opsi A BENAR).\n• Total berat gula = 20 × 15.000 gram = 300.000 gram (Opsi B BENAR).\n• Total berat gabungan = 400.000 + 300.000 = 700.000 gram (Opsi C BENAR).\nKetiga pilihan bernilai benar.',
  },
  {
    id: 21,
    type: 'pgk',
    topic: 'Operasi Hitung Campuran & Pembagian',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Panitia HUT Kemerdekaan di sekolah memiliki dana kegiatan sebesar Rp900.000,00. Dana tersebut digunakan untuk membeli 15 buah piala dengan harga Rp35.000,00 per buah, dan sisanya digunakan untuk membeli konsumsi lomba. Manakah dari pernyataan-pernyataan berikut yang bernilai BENAR? (Pilihan jawaban benar bisa lebih dari satu)',
    options: [
      { id: 'A', text: 'Total biaya pembelian 15 buah piala adalah Rp525.000,00' },
      { id: 'B', text: 'Sisa dana yang tersedia untuk konsumsi lomba adalah Rp425.000,00' },
      { id: 'C', text: 'Jika sisa dana konsumsi dibagi rata untuk 25 kotak nasi, harga tiap kotak nasi adalah Rp15.000,00' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      '• Biaya 15 piala = 15 × Rp35.000 = Rp525.000,00 (Opsi A BENAR).\n• Sisa dana konsumsi = Rp900.000 - Rp525.000 = Rp375.000,00 (Opsi B SALAH karena tertulis Rp425.000,00).\n• Harga tiap kotak nasi = Rp375.000 ÷ 25 = Rp15.000,00 (Opsi C BENAR).',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL: ID 22 - 30)
  // Ketentuan: Setiap soal memiliki 3 deskripsi pernyataan Benar / Salah
  // =========================================================================
  {
    id: 22,
    type: 'pgk_kategori',
    topic: 'Membaca & Nilai Tempat Bilangan',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Pada sebuah papan pengumuman lomba desa wisata tertera jumlah dana hadiah sebesar Rp758.040,00. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Bilangan 758.040 dibaca "tujuh ratus lima puluh delapan ribu empat puluh".',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Angka 5 pada bilangan 758.040 memiliki nilai angka 50.000.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Angka 4 pada bilangan 758.040 menempati nilai tempat ratusan.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. 758.040 dibaca tujuh ratus lima puluh delapan ribu empat puluh (BENAR).\n2. Angka 5 berada di nilai tempat puluh ribuan sehingga nilainya 50.000 (BENAR).\n3. Angka 4 menempati nilai tempat puluhan, bukan ratusan (SALAH).',
  },
  {
    id: 23,
    type: 'pgk_kategori',
    topic: 'Komposisi Bilangan & Pengurangan (Celengan)',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    imageUrl: imgMenabung,
    imageAlt: 'Ilustrasi celengan, tumpukan uang kertas, dan buku catatan tabungan di meja',
    imageCaption: 'Gambar 9. Celengan dan uang tabungan di meja belajar',
    text: 'Perhatikan gambar celengan dan uang tabungan di atas! Made ingin membeli sepeda baru seharga Rp875.000,00. Saat membuka celengannya, Made menemukan 6 lembar uang ratusan ribu, 4 lembar uang lima puluh ribuan, dan 3 lembar uang sepuluh ribuan. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Komposisi jumlah seluruh uang tabungan Made dari celengan adalah Rp830.000,00.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Uang tabungan Made sudah cukup untuk langsung membeli sepeda tersebut.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Made masih perlu menambah tabungan sebesar Rp45.000,00 lagi agar dapat membeli sepeda.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Total tabungan = (6 × 100.000) + (4 × 50.000) + (3 × 10.000) = 600.000 + 200.000 + 30.000 = Rp830.000,00 (BENAR).\n2. Karena Rp830.000 < Rp875.000, uangnya belum cukup (SALAH).\n3. Kekurangan dana = Rp875.000 - Rp830.000 = Rp45.000,00 (BENAR).',
  },
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Membandingkan, Selisih, & Penjumlahan',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Diketahui dua buah bilangan cacah, yaitu bilangan P = 462.915 dan bilangan Q = 469.215. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Bilangan P lebih besar daripada bilangan Q (P > Q).',
        correctAnswer: false,
      },
      {
        id: 's2',
        text: 'Selisih antara nilai bilangan Q dan bilangan P adalah 6.300.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jika kedua bilangan dijumlahkan (P + Q), hasilnya adalah 932.130.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Pada nilai tempat ribuan, 2 < 9 sehingga 462.915 < 469.215 atau P < Q (SALAH).\n2. Selisih = 469.215 - 462.915 = 6.300 (BENAR).\n3. Jumlah = 462.915 + 469.215 = 932.130 (BENAR).',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Penjumlahan & Pengurangan Kas Kelas',
    elemen: 'Bilangan',
    levelKognitif: 'L1',
    difficulty: 'Mudah',
    text: 'Saldo awal kas Kelas V SD Negeri 1 Yehkuning pada awal semester adalah Rp345.500,00. Selama satu bulan, siswa mengumpulkan iuran kas tambahan sebesar Rp284.500,00. Kemudian, uang kas digunakan sebesar Rp175.000,00 untuk membeli perlengkapan kebersihan kelas. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Jumlah uang kas kelas sebelum digunakan membeli perlengkapan kebersihan adalah Rp630.000,00.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Sisa saldo akhir uang kas Kelas V setelah pengeluaran adalah Rp455.000,00.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jika kelas ingin memiliki saldo akhir Rp500.000,00, diperlukan tambahan dana Rp55.000,00 lagi.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Saldo sebelum pengeluaran = 345.500 + 284.500 = Rp630.000,00 (BENAR).\n2. Saldo akhir = 630.000 - 175.000 = Rp455.000,00 (BENAR).\n3. Tambahan untuk mencapai Rp500.000 = 500.000 - 455.000 = Rp45.000,00 (SALAH, tertulis Rp55.000).',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'Perkalian Bilangan Cacah hingga 1.000.000',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Sebuah percetakan membeli 250 rim kertas brosur. Setiap 1 rim berisi 500 lembar kertas dan memiliki berat 2.400 gram. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Jumlah seluruh kertas dalam 250 rim adalah 125.000 lembar.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Total berat 250 rim kertas tersebut adalah 600.000 gram.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jika percetakan membeli 6 kali lipat dari 250 rim, jumlah kertas seluruhnya adalah 850.000 lembar.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Jumlah kertas = 250 × 500 = 125.000 lembar (BENAR).\n2. Total berat = 250 × 2.400 = 600.000 gram (BENAR).\n3. 6 × 125.000 = 750.000 lembar, bukan 850.000 lembar (SALAH).',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Pembagian Bilangan Cacah hingga 1.000.000',
    elemen: 'Bilangan',
    levelKognitif: 'L2',
    difficulty: 'Sedang',
    text: 'Pemerintah daerah menyalurkan bantuan bibit ikan lele sebanyak 720.000 ekor kepada 48 kelompok tani perikanan secara sama rata. Setiap kelompok tani kemudian membagi bibit tersebut ke dalam 15 kolam budidaya dengan isi sama banyak. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Setiap kelompok tani menerima sebanyak 15.000 ekor bibit ikan lele.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Jumlah seluruh kolam budidaya milik ke-48 kelompok tani tersebut adalah 720 kolam.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Setiap kolam budidaya diisi sebanyak 1.200 ekor bibit ikan lele.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Bibit per kelompok = 720.000 ÷ 48 = 15.000 ekor (BENAR).\n2. Total kolam seluruh kelompok = 48 × 15 = 720 kolam (BENAR).\n3. Bibit per kolam = 15.000 ÷ 15 = 1.000 ekor, bukan 1.200 ekor (SALAH).',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Operasi Hitung Campuran (Bakti Sosial)',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Pada kegiatan bakti sosial, SD Negeri 1 Yehkuning berhasil mengumpulkan dana sebesar Rp950.000,00. Dana tersebut digunakan untuk membeli 14 paket alat tulis seharga Rp25.000,00 per paket, dan sisanya dibagikan sama rata kepada 12 siswa yang membutuhkan. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Total biaya untuk membeli 14 paket alat tulis adalah Rp350.000,00.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Sisa dana yang akan dibagikan kepada 12 siswa adalah Rp600.000,00.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Setiap siswa yang membutuhkan menerima uang santunan sebesar Rp50.000,00.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Biaya alat tulis = 14 × Rp25.000 = Rp350.000,00 (BENAR).\n2. Sisa dana = Rp950.000 - Rp350.000 = Rp600.000,00 (BENAR).\n3. Santunan tiap siswa = Rp600.000 ÷ 12 = Rp50.000,00 (BENAR).',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Komposisi/Dekomposisi & Operasi Hitung',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Perhatikan dua buah bilangan berikut:\n• Bilangan A tersusun dari: 5 ratusan ribu + 3 puluhan ribu + 8 ribuan + 4 ratusan + 2 puluhan + 0 satuan\n• Bilangan B tersusun dari: 2 ratusan ribu + 6 puluhan ribu + 1 ribuan + 5 ratusan + 8 puluhan + 0 satuan\nTentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Lambang bilangan A adalah 538.420 dan bilangan B adalah 261.580.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Hasil penjumlahan bilangan A dan bilangan B (A + B) adalah 800.000.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Selisih antara bilangan A dan bilangan B (A - B) adalah 276.840.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Komposisi bilangan A = 538.420 dan bilangan B = 261.580 (BENAR).\n2. A + B = 538.420 + 261.580 = 800.000 (BENAR).\n3. A - B = 538.420 - 261.580 = 276.840 (BENAR).',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Aplikasi Operasi Hitung hingga 1.000.000',
    elemen: 'Bilangan',
    levelKognitif: 'L3',
    difficulty: 'Sukar',
    text: 'Sekolah menganggarkan dana Rp980.000,00 untuk menata taman kelas. Pengeluaran yang dilakukan meliputi: membeli 12 pot bunga seharga Rp25.000,00 per pot, membeli 8 sak tanah subur seharga Rp35.000,00 per sak, dan membeli bibit tanaman hias seharga Rp240.000,00. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Total biaya pembelian 12 pot bunga dan 8 sak tanah subur adalah Rp580.000,00.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Total seluruh pengeluaran penataan taman adalah Rp840.000,00.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Sisa anggaran sekolah yang belum terpakai adalah sebesar Rp160.000,00.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Biaya pot + tanah = (12 × 25.000) + (8 × 35.000) = 300.000 + 280.000 = Rp580.000,00 (BENAR).\n2. Total pengeluaran = 580.000 + 240.000 = Rp820.000,00, bukan Rp840.000,00 (SALAH).\n3. Sisa anggaran = 980.000 - 820.000 = Rp160.000,00 (BENAR).',
  },
];
