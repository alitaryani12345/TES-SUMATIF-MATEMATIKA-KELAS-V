import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas V) Mata Pelajaran Matematika
 * Lingkup Materi: Bilangan Cacah Sampai 1.000.000
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal Kurikulum Merdeka - Bilangan Cacah Sampai 1.000.000
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat membaca bilangan cacah sampai 1.000.000 dengan tepat.',
    indikatorSoal:
      'Disajikan data jumlah pengunjung perpustakaan daerah dalam lambang bilangan enam angka, peserta didik dapat menentukan cara membaca bilangan tersebut dengan benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menulis lambang bilangan cacah sampai 1.000.000 berdasarkan nama bilangannya.',
    indikatorSoal:
      'Disajikan nama bilangan jumlah penduduk suatu kabupaten hingga ratusan ribu, peserta didik dapat menuliskan lambang bilangannya secara tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan nilai tempat setiap angka pada bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan gambar papan nilai tempat bilangan cacah enam angka dengan satu angka yang disorot, peserta didik dapat menentukan nama nilai tempat angka tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan nilai angka dan menghitung selisih nilai dua angka pada bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan sebuah bilangan cacah enam angka, peserta didik dapat menghitung selisih antara nilai dua angka yang berada pada nilai tempat berbeda.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menguraikan (mendekomposisi) bilangan cacah sampai 1.000.000 berdasarkan nilai angkanya.',
    indikatorSoal:
      'Disajikan sebuah bilangan cacah enam angka yang memuat angka nol di tengah, peserta didik dapat menentukan bentuk dekomposisi penjumlahan yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun (mengomposisi) bilangan cacah terbesar hingga 1.000.000 dari kartu angka yang tersedia.',
    indikatorSoal:
      'Disajikan gambar enam kartu angka acak, peserta didik dapat mengomposisi bilangan cacah terbesar yang dapat dibentuk tanpa pengulangan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat membandingkan dan mengurutkan bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan gambar stadion olahraga dan data jumlah penonton di empat tribun berbeda, peserta didik dapat mengurutkan tribun dari penonton terbanyak ke paling sedikit.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan operasi hitung penjumlahan bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan data jumlah produksi roti selama dua bulan dalam ratusan ribu, peserta didik dapat menghitung total produksi keseluruhan dengan teknik menyimpan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan operasi hitung pengurangan bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan jumlah dana bantuan sosial awal dan dana yang telah disalurkan, peserta didik dapat menghitung sisa dana dengan teknik meminjam.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan operasi penjumlahan dan pengurangan hingga 1.000.000 dalam transaksi belanja.',
    indikatorSoal:
      'Disajikan gambar etalase toko alat tulis beserta daftar harga barang yang dibeli dan uang pembayaran, peserta didik dapat menentukan uang kembalian.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan operasi perkalian bilangan cacah hingga 1.000.000.',
    indikatorSoal:
      'Disajikan banyak kotak barang dan harga satuan tiap kotak, peserta didik dapat menghitung total harga pembelian hingga ratusan ribu.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan perkalian bilangan cacah hingga 1.000.000 pada konteks hasil panen.',
    indikatorSoal:
      'Disajikan gambar panen jeruk dalam peti kayu beserta jumlah peti dan isi per peti, peserta didik dapat menentukan jumlah seluruh buah jeruk.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan operasi pembagian bilangan cacah hingga 1.000.000.',
    indikatorSoal:
      'Disajikan jumlah total brosur dalam ratusan ribu lembar dan kapasitas tiap kardus, peserta didik dapat menghitung banyak kardus yang dibutuhkan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan operasi pembagian bilangan cacah hingga 1.000.000 dalam pengadaan barang.',
    indikatorSoal:
      'Disajikan gambar perpustakaan sekolah beserta total dana bantuan dan banyak paket buku yang dibeli, peserta didik dapat menentukan harga 1 paket buku.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menghitung hasil operasi hitung campuran penjumlahan dan perkalian hingga 1.000.000.',
    indikatorSoal:
      'Disajikan ekspresi operasi hitung campuran penjumlahan dan perkalian bilangan cacah ratusan ribu, peserta didik dapat menentukan hasil akhirnya sesuai aturan prioritas.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis dan memecahkan masalah sehari-hari menggunakan operasi pengurangan dan pembagian hingga 1.000.000.',
    indikatorSoal:
      'Disajikan persediaan awal pakan ternak, porsi yang sudah dipakai, dan jumlah kandang penerima sisa pakan, peserta didik dapat menentukan bagian tiap kandang.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menggabungkan konsep komposisi nilai tempat dengan operasi penjumlahan hingga 1.000.000.',
    indikatorSoal:
      'Disajikan petunjuk nilai tempat keenam digit suatu bilangan cacah, peserta didik dapat menyusun bilangan tersebut lalu menjumlahkannya dengan bilangan lain.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat membandingkan data pada tabel bilangan cacah hingga 1.000.000 dan menentukan selisihnya.',
    indikatorSoal:
      'Disajikan gambar tabel jumlah pengunjung pameran pendidikan selama 4 bulan, peserta didik dapat menghitung selisih pengunjung terbanyak dan paling sedikit.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi kebenaran cara membaca, nilai tempat, dan dekomposisi bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan sebuah bilangan cacah enam angka beserta tiga pernyataan terkait cara baca, nilai tempat, dan dekomposisinya, peserta didik dapat memilih semua pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis perkalian dan penjumlahan bilangan cacah hingga 1.000.000 dalam pengelolaan stok barang.',
    indikatorSoal:
      'Disajikan gambar gudang koperasi beserta data jumlah karung beras dan kardus gula, peserta didik dapat mengevaluasi kebenaran berat masing-masing dan total gabungan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan operasi hitung perkalian, pengurangan, dan pembagian hingga 1.000.000 dalam perencanaan anggaran.',
    indikatorSoal:
      'Disajikan anggaran kegiatan sekolah dan rincian pembelian piala, peserta didik dapat memilih semua pernyataan yang benar mengenai total biaya, sisa dana, dan hasil pembagian konsumsi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi cara membaca, nilai angka, dan nilai tempat bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan nominal hadiah pada papan pengumuman dalam ratusan ribu, peserta didik dapat menentukan Benar atau Salah pada tiga pernyataan terkait cara baca dan nilai tempat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat mengomposisi nilai pecahan uang dan menentukan kekurangannya hingga 1.000.000.',
    indikatorSoal:
      'Disajikan gambar celengan dan uang tabungan beserta rincian lembar uang dan harga sepeda, peserta didik dapat menentukan Benar atau Salah untuk 3 pernyataan komposisi dan sisa kekurangan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat membandingkan, mencari selisih, dan menjumlahkan dua bilangan cacah sampai 1.000.000.',
    indikatorSoal:
      'Disajikan dua bilangan cacah enam angka (P dan Q), peserta didik dapat menentukan Benar atau Salah pada pernyataan perbandingan, selisih, dan penjumlahan keduanya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menyelesaikan masalah penjumlahan dan pengurangan kas kelas hingga 1.000.000.',
    indikatorSoal:
      'Disajikan saldo awal, pemasukan iuran, dan pengeluaran kas kelas, peserta didik dapat menentukan Benar atau Salah pada tiga pernyataan terkait saldo akhir dan target saldo.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis hasil perkalian bilangan cacah hingga 1.000.000 dalam konteks percetakan.',
    indikatorSoal:
      'Disajikan jumlah rim kertas, isi lembar per rim, dan berat per rim, peserta didik dapat menilai Benar atau Salah dari tiga pernyataan hasil perkalian.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pembagian bertingkat bilangan cacah hingga 1.000.000.',
    indikatorSoal:
      'Disajikan bantuan bibit ikan sebanyak 720.000 ekor untuk sejumlah kelompok tani dan kolam, peserta didik dapat menentukan Benar atau Salah pada hasil pembagian per kelompok dan per kolam.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat memecahkan masalah operasi hitung campuran hingga 1.000.000 dalam kegiatan bakti sosial.',
    indikatorSoal:
      'Disajikan dana bakti sosial dan alokasi pembelian paket alat tulis serta santunan siswa, peserta didik dapat menilai Benar atau Salah pada tiga pernyataan perhitungan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat mengomposisi bilangan dari uraian nilai tempat lalu menghitung jumlah dan selisihnya hingga 1.000.000.',
    indikatorSoal:
      'Disajikan uraian nilai tempat dua bilangan (A dan B), peserta didik dapat menentukan Benar atau Salah mengenai lambang bilangan, hasil penjumlahan, dan selisih keduanya.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi rencana anggaran dan sisa dana menggunakan operasi hitung campuran hingga 1.000.000.',
    indikatorSoal:
      'Disajikan anggaran penataan taman kelas beserta tiga pos pengeluaran berbeda, peserta didik dapat menentukan Benar atau Salah untuk subtotal, total pengeluaran, dan sisa anggaran.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu menerapkan konsep materi ${q.topic} dalam menyelesaikan permasalahan matematika.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('bilangan') || t.includes('pecahan') || t.includes('fpb') || t.includes('kpk') || t.includes('pangkat')) {
    return 'Bilangan';
  }
  if (t.includes('lingkaran') || t.includes('bangun datar') || t.includes('kubus') || t.includes('geometri') || t.includes('layang')) {
    return 'Geometri';
  }
  if (t.includes('debit') || t.includes('volume') || t.includes('kecepatan') || t.includes('jarak')) {
    return 'Pengukuran';
  }
  if (t.includes('skala') || t.includes('perbandingan') || t.includes('diskon') || t.includes('bruto') || t.includes('aritmatika')) {
    return 'Aljabar';
  }
  if (t.includes('statistika') || t.includes('diagram') || t.includes('mean') || t.includes('modus') || t.includes('median')) {
    return 'Analisis Data dan Peluang';
  }
  return 'Bilangan';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
