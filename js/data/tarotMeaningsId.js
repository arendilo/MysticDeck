// Complete 78-Card Rider-Waite Tarot Meanings in Bahasa Indonesia for MysticDeck
// Keyed by name_short to match js/data/tarotMeanings.js

const TAROT_MEANINGS_ID = {
  // ==================== MAJOR ARCANA (22) ====================
  ar00: {
    upright: {
      summary: "Awal yang baru, kepolosan, energi spontan, dan keberanian mengambil langkah iman.",
      career: "Proyek, peran, atau jalur studi baru mulai terbuka—tetap penasaran dan sambut peluang baru dengan optimis.",
      relationship: "Terbukalah pada awal yang segar atau kejujuran perasaan; biarkan ketulusan menuntunmu tanpa terlalu banyak berpikir.",
      wellbeing: "Lepaskan perfeksionisme dan kecemasan berlebih. Beri diri sendiri izin untuk belajar sambil berjalan."
    },
    reversed: {
      summary: "Keraguan, sikap terburu-buru, atau menahan diri karena takut akan hal yang belum pasti.",
      career: "Pelan-pelan sebelum mengambil keputusan karier yang impulsif. Periksa detail dan siapkan rencana realistis terlebih dahulu.",
      relationship: "Rasa ragu atau takut berkomitmen mungkin menciptakan jarak. Bicarakan jujur tentang apa yang membuatmu merasa aman.",
      wellbeing: "Jangan biarkan takut salah membuatmu diam di tempat. Tenangkan diri dulu sebelum memilih langkah berikutnya."
    }
  },
  ar01: {
    upright: {
      summary: "Manifestasi, kecerdikan, fokus yang kuat, dan mengubah ide menjadi tindakan nyata.",
      career: "Kamu sudah punya kemampuan dan alat untuk berhasil—pusatkan fokus pada satu tujuan jelas dan mulai eksekusi.",
      relationship: "Komunikasi yang jelas dan usaha yang tulus memperdalam ikatan. Sampaikan apa yang benar-benar kamu inginkan.",
      wellbeing: "Kamu punya kuasa atas kebiasaan harianmu. Selaraskan pikiran, energi, dan rutinitasmu."
    },
    reversed: {
      summary: "Energi terpecah, keraguan diri, potensi yang belum maksimal, atau niat yang belum jelas.",
      career: "Kebiasaan menunda atau mengerjakan terlalu banyak hal bisa memecah fokus. Persempit prioritas dan cek celah yang terlewat.",
      relationship: "Sinyal yang campur aduk atau harapan tak terucap bisa memicu salah paham. Perhatikan tindakan sejajar dengan kata-kata.",
      wellbeing: "Bangun kembali rasa kendali diri. Kebiasaan kecil yang konsisten lebih cepat mengembalikan percaya diri daripada rencana berlebihan."
    }
  },
  ar02: {
    upright: {
      summary: "Intuisi, ketenangan batin, kebijaksanaan tersembunyi, dan mempercayai firasat hati.",
      career: "Amati dulu sebelum bertindak—firasatmu soal tim, proyek, atau arah studi layak didengarkan.",
      relationship: "Beri ruang untuk kedalaman emosi dan pengertian yang tenang. Tidak semua hal perlu diburu atau dijelaskan saat ini juga.",
      wellbeing: "Menjauh sejenak dari kebisingan luar. Menulis, meditasi, atau waktu hening memulihkan kejernihan batinmu."
    },
    reversed: {
      summary: "Intuisi terasa tumpul, tanda bahaya yang diabaikan, atau memendam perasaan terlalu lama.",
      career: "Terlalu ragu atau menyembunyikan informasi bisa menghambatmu. Pastikan fakta dan minta masukan yang jelas.",
      relationship: "Rahasia atau asumsi yang tak dibicarakan bisa mengaburkan kepercayaan. Ajak berdialog dengan lembut dan terbuka.",
      wellbeing: "Sadari saat kesibukan terus-menerus menenggelamkan suara hatimu. Pelankan langkah agar bisa mendengar kebutuhan aslimu."
    }
  },
  ar03: {
    upright: {
      summary: "Kelimpahan, energi merawat, kreativitas, dan pertumbuhan yang alami.",
      career: "Proyek kreatif dan kerja kolaboratif sedang berkembang subur. Rawat ide yang bernilai jangka panjang.",
      relationship: "Kehangatan, kasih sayang, dan saling peduli mempererat hubungan. Beri dukungan sekaligus izinkan dirimu menerimanya.",
      wellbeing: "Utamakan kenyamanan, istirahat, dan hal-hal yang menenangkan indra—waktu di alam atau kesenangan sederhana memulihkan energimu."
    },
    reversed: {
      summary: "Kebuntuan kreatif, terlalu banyak memberi, atau mengabaikan diri sendiri demi orang lain.",
      career: "Kamu mungkin merasa lelah kreatif atau kurang inspirasi. Beri jeda sejenak alih-alih memaksakan hasil.",
      relationship: "Periksa keseimbangan antara memberi dan menerima. Batasan sehat menjaga rasa peduli agar tidak berubah menjadi kelelahan.",
      wellbeing: "Jadikan dirimu prioritas lagi. Merawat diri bukan egois—itulah cara memulihkan semangat hidupmu."
    }
  },
  ar04: {
    upright: {
      summary: "Struktur, kepemimpinan tenang, disiplin, dan membangun fondasi yang kokoh.",
      career: "Sistem yang rapi, jadwal jelas, dan keputusan tegas membawa kemajuan kuat dalam pekerjaan maupun studi.",
      relationship: "Konsistensi, sikap dapat diandalkan, dan batasan yang sehat menumbuhkan rasa aman jangka panjang.",
      wellbeing: "Rutinitas harian sederhana dan batas waktu istirahat yang tegas membantumu merasa stabil dan tenang."
    },
    reversed: {
      summary: "Sikap terlalu kaku, perebutan kendali, atau kurangnya struktur yang memicu frustrasi.",
      career: "Mengatur terlalu ketat atau menolak masukan memperlambat kemajuan. Seimbangkan disiplin dengan fleksibilitas saat rencana berubah.",
      relationship: "Adu ego atau kekakuan emosi bisa menimbulkan ketegangan. Lunakkan nada bicara dan tetap terbuka pada kompromi.",
      wellbeing: "Lepaskan tuntutan untuk mengendalikan semua hasil. Sisakan ruang untuk santai dan spontanitas di sela rutinitas."
    }
  },
  ar05: {
    upright: {
      summary: "Tradisi, bimbingan mentor, nilai yang sama, dan pembelajaran terstruktur.",
      career: "Arahan mentor, kursus terarah, atau metode yang sudah terbukti bisa mempercepat perkembanganmu sekarang.",
      relationship: "Kesamaan nilai dan komitmen jangka panjang menjadi sorotan. Bicarakan terbuka soal prinsip dan harapan bersama.",
      wellbeing: "Ritual yang menenangkan, lingkungan suportif, atau kebiasaan baik memberi rasa stabil di pikiran."
    },
    reversed: {
      summary: "Mempertanyakan aturan lama, menempuh jalan sendiri, atau merasa terkekang ekspektasi.",
      career: "Cara lama mungkin terasa membatasi. Coba eksplorasi gaya belajar atau alur kerja alternatif secara matang.",
      relationship: "Ekspektasi keluarga atau lingkungan bisa terasa membebani. Tentukan sendiri makna komitmen yang sehat bagimu.",
      wellbeing: "Lepaskan kata 'harus' yang tidak lagi cocok dengan dirimu sekarang. Hargai kompas batinmu sendiri."
    }
  },
  ar06: {
    upright: {
      summary: "Koneksi bermakna, harmoni, dan memilih sesuatu yang selaras dengan nilai hatimu.",
      career: "Kemitraan atau kolaborasi yang cocok berkembang baik. Pastikan komitmenmu sejalan dengan hal yang sungguh berarti bagimu.",
      relationship: "Saling memahami, kasih sayang tulus, dan tujuan yang sejalan mewarnai hubunganmu.",
      wellbeing: "Cek apakah pilihan harianmu menghargai diri sendiri. Ketenangan tumbuh saat tindakan selaras dengan prinsip hati."
    },
    reversed: {
      summary: "Konflik batin, perbedaan nilai, atau menghindari keputusan penting.",
      career: "Sebuah proyek atau kerja sama terasa kurang sejalan. Berhenti sejenak untuk menegaskan batasan sebelum setuju.",
      relationship: "Salah komunikasi atau ketimpangan rasa perlu diperhatikan. Obrolan jujur membantu memulihkan keadilan.",
      wellbeing: "Perhatikan kapan kamu berkata ya karena terpaksa. Kembalikan kedamaian dengan memilih secara sadar dan menghargai diri."
    }
  },
  ar07: {
    upright: {
      summary: "Tekad kuat, laju positif ke depan, pengendalian diri, dan menembus hambatan dengan fokus.",
      career: "Tetap setia pada targetmu—usaha disiplin dan rasa percaya diri membawamu melewati rintangan saat ini.",
      relationship: "Melangkah dengan niat dan arah yang jelas, sambil menyeimbangkan perasaan dan logika.",
      wellbeing: "Arahkan energi yang gelisah pada aktivitas fisik terarah atau satu target kecil yang bisa dituntaskan."
    },
    reversed: {
      summary: "Arah yang buyar, laju tersendat, atau memaksa maju tanpa keselarasan.",
      career: "Tarik napas dan cek ulang petamu. Menyelaraskan fokus mencegah energi terbuang sia-sia.",
      relationship: "Perbedaan tempo atau tujuan bisa memicu gesekan. Pelankan langkah dan pastikan kalian menuju arah yang sama.",
      wellbeing: "Jangan memaksakan produktivitas saat tenaga habis. Istirahat dan tata ulang fokus sebelum lanjut."
    }
  },
  ar08: {
    upright: {
      summary: "Keberanian tenang, kesabaran, belas kasih, dan ketangguhan batin saat tertekan.",
      career: "Hadapi tugas menantang atau obrolan sulit dengan sikap tenang dan diplomatis, bukan emosi.",
      relationship: "Empati, kesabaran lembut, dan rasa aman yang konsisten memperdalam kepercayaan emosional.",
      wellbeing: "Sambut perasaan berat dengan kebaikan hati alih-alih melawannya. Kelembutan adalah bentuk kekuatan nyata."
    },
    reversed: {
      summary: "Keraguan diri, ketidaksabaran, atau kelelahan emosi yang menguji ketangguhanmu.",
      career: "Kelelahan atau frustrasi bisa menggoyahkan keyakinanmu. Ingat pencapaian sebelumnya dan atur ritme kerjamu.",
      relationship: "Reaksi spontan saat emosi bisa melukai kepercayaan. Beri jeda sejenak sebelum membalas.",
      wellbeing: "Kurangi kritik tajam pada diri sendiri. Istirahat dan welas asih memulihkan keteguhan batinmu."
    }
  },
  ar09: {
    upright: {
      summary: "Introspeksi, kebijaksanaan sunyi, waktu menyendiri, dan mencari kebenaran yang lebih dalam.",
      career: "Riset mandiri, belajar fokus, atau mundur sejenak untuk merenung akan memperjelas langkah kariermu berikutnya.",
      relationship: "Ruang pribadi yang sehat membantu kamu memahami apa yang sebenarnya dibutuhkan dalam hubungan.",
      wellbeing: "Beri diri waktu tenang tanpa gangguan untuk mengisi ulang energi. Jawaban lebih mudah muncul saat kamu melambat."
    },
    reversed: {
      summary: "Menarik diri secara berlebihan, rasa sepi, atau menghindari refleksi lewat distraksi.",
      career: "Bekerja sendirian terus bisa memperlambat kemajuan—ajak bicara teman atau mentor tepercaya untuk sudut pandang baru.",
      relationship: "Terlalu menutup diri membuat orang terdekat merasa dijauhkan. Bagikan kabar singkat tentang perasaanmu.",
      wellbeing: "Bedakan antara menyendiri untuk pulih dan mengurung diri karena kesepian. Koneksi hangat tetap membantu."
    }
  },
  ar10: {
    upright: {
      summary: "Titik balik, perubahan siklus, momentum baru, dan peluang tak terduga.",
      career: "Perubahan keadaan sedang mendukung kemajuan—tetap adaptif dan siap menyambut peluang yang datang tepat waktu.",
      relationship: "Hubungan bisa memasuki babak yang lebih cerah atau dinamis. Sambut pertumbuhan dan perubahan secara alami.",
      wellbeing: "Ingat bahwa setiap musim terus berputar. Hadapi naik-turun suasana hati dengan lapang, bukan takut."
    },
    reversed: {
      summary: "Penundaan sementara, sulit menerima perubahan, atau merasa terjebak pola yang berulang.",
      career: "Hambatan dari luar mungkin memundurkan jadwal. Fokus pada hal yang bisa kamu kendalikan dan sesuaikan dengan sabar.",
      relationship: "Konflik yang terus berulang perlu diputus secara sadar. Coba beri respons berbeda kali ini.",
      wellbeing: "Terima apa yang memang belum bisa dipercepat. Kelenturan pikiran menekan stres selama masa transisi."
    }
  },
  ar11: {
    upright: {
      summary: "Keadilan, tanggung jawab, kejujuran, dan keseimbangan sebab-akibat.",
      career: "Penilaian cermat, integritas, dan usaha yang rapi berujung pada pengakuan atau keputusan yang adil.",
      relationship: "Kejujuran, saling bertanggung jawab, dan usaha yang seimbang menjaga hubungan tetap sehat.",
      wellbeing: "Cari keseimbangan antara kerja, istirahat, dan kejujuran emosi. Keputusan jelas meringankan beban pikiran."
    },
    reversed: {
      summary: "Ketimpangan, rasa tidak adil, menghindari tanggung jawab, atau penilaian yang berat sebelah.",
      career: "Periksa ulang kesepakatan, nilai, atau pembagian tugas agar semuanya benar-benar adil.",
      relationship: "Perhatikan apakah sikap saling menyalahkan menutupi empati. Akui bagianmu sambil menjaga batas yang wajar.",
      wellbeing: "Lepaskan penghakiman diri yang terlalu keras—maupun pembenaran berlebih. Keseimbangan membantumu melangkah lega."
    }
  },
  ar12: {
    upright: {
      summary: "Jeda sejenak, keikhlasan, kesabaran, dan melihat keadaan dari sudut pandang baru.",
      career: "Jeda yang disengaja membuka solusi lebih cerdas. Jangan memaksakan hasil sebelum waktunya tepat.",
      relationship: "Melepas asumsi kaku membantu kamu lebih memahami sudut pandang orang lain.",
      wellbeing: "Nikmati jeda tanpa terus melawannya. Diam sejenak bisa menyegarkan pikiran saat merasa buntu."
    },
    reversed: {
      summary: "Terlalu lama menunda, tidak sabar menunggu, atau menolak melepas cara pandang lama.",
      career: "Ragu-ragu atau terlalu banyak menganalisis memperpanjang kebuntuan. Pilih satu langkah kecil untuk menguji arus.",
      relationship: "Pengorbanan sepihak yang dipendam memicu kekecewaan. Tanyakan apakah kebutuhanmu juga dihargai.",
      wellbeing: "Berhenti menguras tenaga melawan keadaan saat ini. Penerimaan membuka jalan menuju rasa lega."
    }
  },
  ar13: {
    upright: {
      summary: "Transformasi, penutupan bab lama, melepas masa lalu, dan membuka ruang pembaruan.",
      career: "Peran, cara kerja, atau fase lama sedang berakhir agar jalan yang lebih sesuai bisa dimulai.",
      relationship: "Melepaskan pola lama atau luka masa lalu memberi ruang bagi hubungan yang lebih sehat.",
      wellbeing: "Lepaskan kebiasaan atau ekspektasi yang sudah tak relevan. Akhir yang jujur memberi ruang untuk tumbuh lagi."
    },
    reversed: {
      summary: "Menolak perubahan yang perlu, menggenggam hal lama, atau transisi batin yang lambat.",
      career: "Mempertahankan rencana yang tak lagi efektif hanya menunda peluang lebih baik. Ambil satu langkah adaptasi nyata.",
      relationship: "Takut melepas bisa memperpanjang ketegangan. Penutupan yang jujur memberi kedamaian bagi kedua pihak.",
      wellbeing: "Izinkan dirimu berduka atas hal yang sedang berubah. Bergerak pelan tetap berarti maju."
    }
  },
  ar14: {
    upright: {
      summary: "Keseimbangan, secukupnya, kesabaran, dan memadukan berbagai prioritas secara selaras.",
      career: "Ritme stabil dan kolaborasi bijak memberi hasil yang lebih halus dan awet dibanding tergesa-gesa.",
      relationship: "Kompromi tenang, mau mendengar, dan keseimbangan emosi memperkuat keharmonisan jangka panjang.",
      wellbeing: "Jaga keseimbangan tidur, aktivitas, dan stimulasi. Kedamaian hati tumbuh dari hidup yang moderat."
    },
    reversed: {
      summary: "Berlebihan, tergesa-gesa, atau kewalahan karena tuntutan yang saling bertabrakan.",
      career: "Terlalu banyak mengambil tugas atau perfeksionisme mengganggu alur kerja. Pangkas hal yang tak mendesak.",
      relationship: "Reaksi ekstrem bisa memperbesar masalah kecil. Ambil jarak sebentar agar pikiran kembali jernih.",
      wellbeing: "Waspadai pola ekstrem pada energi atau kebiasaanmu. Penyesuaian kecil cepat menstabilkan suasana hati."
    }
  },
  ar15: {
    upright: {
      summary: "Keterikatan yang kurang sehat, merasa terjebak kebiasaan, atau kehilangan kendali diri.",
      career: "Cek apakah kerja berlebihan, tekanan status, atau takut berubah menahanmu dalam rutinitas yang menguras.",
      relationship: "Waspadai pola ketergantungan berlebih, cemburu, atau dinamika intens yang merampas ketenangan.",
      wellbeing: "Kenali kebiasaan atau pikiran negatif yang mencuri kedamaianmu. Menyadarinya adalah langkah pertama menuju bebas."
    },
    reversed: {
      summary: "Melepaskan belenggu, mengambil alih kendali, dan keluar dari pola yang membatasi.",
      career: "Kamu siap keluar dari beban kerja beracun atau keyakinan yang membatasi. Pasang batas profesional yang tegas.",
      relationship: "Mengurai dinamika tak sehat mengembalikan kemandirian dan rasa saling menghargai.",
      wellbeing: "Rayakan setiap langkah kecil menjauh dari kebiasaan yang melelahkan. Kamu lebih bebas dari yang kamu kira."
    }
  },
  ar16: {
    upright: {
      summary: "Perubahan mendadak, kebenaran yang mengejutkan, dan runtuhnya fondasi rapuh.",
      career: "Guncangan tak terduga memaksa penataan ulang—tetap tenang dan bangun kembali di atas dasar yang lebih jujur.",
      relationship: "Ketegangan tersembunyi bisa mencuat tiba-tiba. Meski tak nyaman, kejujuran membersihkan jalan ke depan.",
      wellbeing: "Saat rencana berantakan mendadak, fokus pada dasar paling sederhana: napas, istirahat, dan dukungan terdekat."
    },
    reversed: {
      summary: "Nyaris menghindari krisis, menunda perubahan besar, atau memperbaiki secara perlahan.",
      career: "Berbenahlah saat retakan masih kecil. Penyesuaian dini mencegah hambatan yang lebih besar.",
      relationship: "Menahan kebenaran berat hanya memperpanjang rasa sesak. Sampaikan pelan sebelum tekanan menumpuk.",
      wellbeing: "Kurangi ketakutan akan hal terburuk. Perubahan bisa berlangsung aman dan bertahap saat dihadapi lebih awal."
    }
  },
  ar17: {
    upright: {
      summary: "Harapan, pembaruan, inspirasi, keyakinan tenang, dan pemulihan setelah masa berat.",
      career: "Semangat dan optimisme jangka panjang kembali tumbuh. Teruskan investasi pada hal yang bermakna.",
      relationship: "Keterbukaan, ketulusan, dan kepercayaan yang pulih membawa kehangatan yang menyembuhkan.",
      wellbeing: "Tarik napas dalam dan beri ruang untuk pulih. Hari yang lebih baik sedang terbentuk perlahan."
    },
    reversed: {
      summary: "Merasa putus asa, keyakinan melemah, atau kehabisan inspirasi.",
      career: "Ragu mungkin meredupkan semangatmu—ingat kembali alasan awal mengapa tujuan ini penting bagimu.",
      relationship: "Kekecewaan lama bisa memengaruhi cara pandangmu saat ini. Melangkahlah pelan untuk membangun kepercayaan lagi.",
      wellbeing: "Tak perlu memaksakan positif saat lelah. Kenyamanan kecil perlahan mengembalikan harapan asli."
    }
  },
  ar18: {
    upright: {
      summary: "Ketidakpastian, intuisi yang peka, mimpi kuat, dan melangkah di tengah kabut.",
      career: "Belum semua fakta terlihat jelas—hindari keputusan besar secara tergesa dan cek ulang asumsi penting.",
      relationship: "Emosi terasa kabur atau sensitif. Tanyakan dengan jujur alih-alih menduga hal terburuk.",
      wellbeing: "Bedakan cerita yang lahir dari cemas dan bukti nyata. Menulis membantu mengurai pikiran yang kalut."
    },
    reversed: {
      summary: "Kabut mulai menghilang, kejelasan kembali, menghadapi rasa takut, dan melihat fakta apa adanya.",
      career: "Salah paham mulai terurai. Percayai fakta konkret dan melangkah dengan keyakinan tenang.",
      relationship: "Obrolan jujur mencairkan kebingungan dan kecurigaan yang tak perlu.",
      wellbeing: "Mengakui rasa takut mengurangi kekuatannya. Ketenangan pikiran kembali selangkah demi selangkah."
    }
  },
  ar19: {
    upright: {
      summary: "Sukacita, energi vital, kejelasan, kehangatan, dan keberhasilan yang pantas dirayakan.",
      career: "Momentum kuat, hasil nyata, dan energi positif menyinari pekerjaan maupun studimu.",
      relationship: "Kehangatan, canda ringan, dan kejujuran tulus membawa rasa ringan dalam hubunganmu.",
      wellbeing: "Nikmati hal baik hari ini. Kebahagiaan sederhana, cahaya matahari, dan rasa syukur menguatkan energimu."
    },
    reversed: {
      summary: "Optimisme sedikit mendung, percaya diri naik-turun, atau lupa mensyukuri kemenangan kecil.",
      career: "Kemajuan tetap berjalan meski terasa lebih lambat atau tak mencolok. Apresiasi usahamu sendiri.",
      relationship: "Salah paham kecil bisa meredupkan kehangatan—selesaikan ringan tanpa berlarut-larut.",
      wellbeing: "Kamu tidak harus ceria setiap saat. Kelembutan pada diri membantu semangatmu kembali alami."
    }
  },
  ar20: {
    upright: {
      summary: "Kesadaran baru, refleksi jujur, panggilan hati yang lebih dalam, dan bangkit diperbarui.",
      career: "Titik terang memperjelas arah tujuanmu. Gunakan pelajaran masa lalu untuk babak berikutnya yang lebih berani.",
      relationship: "Memaafkan dan evaluasi jujur membantu memperbarui atau mendefinisikan ulang hubungan penting.",
      wellbeing: "Lepaskan rasa bersalah lama dan hargai betapa kamu telah bertumbuh. Kamu siap membuka lembar baru."
    },
    reversed: {
      summary: "Keraguan diri, menghakimi diri terlalu keras, atau mengabaikan dorongan untuk berkembang.",
      career: "Takut dikritik bisa menahan langkah berikutnya. Percayalah pada pengalaman yang sudah kamu bangun.",
      relationship: "Terus mengulang kesalahan lama menghambat pemulihan. Pilih perbaikan jujur atau pelepasan damai.",
      wellbeing: "Ganti kritik keras pada diri sendiri dengan rasa ingin tahu. Pertumbuhan lebih subur dalam kebaikan."
    }
  },
  ar21: {
    upright: {
      summary: "Penyelesaian utuh, rasa lengkap, kepuasan hati, dan melangkah ke babak yang lebih luas.",
      career: "Sebuah tujuan atau pencapaian besar selesai dengan baik—rayakan dulu sebelum memasang target baru.",
      relationship: "Keharmonisan, rasa syukur, dan kepuasan bersama menyelimuti hubunganmu.",
      wellbeing: "Berhenti sejenak untuk mengapresiasi perjalananmu. Rasa cukup menancapkan kedamaian yang tahan lama."
    },
    reversed: {
      summary: "Urusan belum tuntas, penutupan tertunda, atau berhenti tepat sebelum selesai sempurna.",
      career: "Bereskan detail yang masih menggantung alih-alih meninggalkan proyek yang hampir tuntas.",
      relationship: "Obrolan yang belum selesai menghambat kelegaan penuh. Bahas bagian terakhir dengan lembut.",
      wellbeing: "Jangan terburu-buru melewati perasaan yang belum tuntas. Menutup hal kecil memberi ruang lega di pikiran."
    }
  },

  // ==================== SUIT OF WANDS (14) ====================
  waac: {
    upright: {
      summary: "Percikan inspirasi baru, semangat kreatif, dan potensi yang menggairahkan.",
      career: "Ide, proyek, atau minat studi baru menanti dimulai—ambil langkah pertama mumpung semangat lagi tinggi.",
      relationship: "Antusiasme segar dan kecocokan mencerahkan hubunganmu. Hadirkan spontanitas hangat.",
      wellbeing: "Ikuti hal yang membuatmu benar-benar merasa hidup hari ini. Ekspresi kreatif menyegarkan jiwa."
    },
    reversed: {
      summary: "Hambatan kreatif, motivasi turun, atau ragu memulai ide baru.",
      career: "Matangkan rencana sebelum melangkah. Menunggu sebentar bisa memperkuat hasil akhirmu.",
      relationship: "Energi terasa datar atau kurang sinkron—sampaikan jujur tanpa memaksakan suasana.",
      wellbeing: "Semangat yang meredup sering menandakan lelah. Istirahat dulu agar gairah kembali alami."
    }
  },
  wa02: {
    upright: {
      summary: "Perencanaan masa depan, memperluas wawasan, dan menimbang peluang menarik.",
      career: "Berpikir lebih besar—susun target jangka panjang dan pertimbangkan melangkah keluar dari zona nyaman.",
      relationship: "Rencana bersama atau petualangan baru mempererat koneksi saat dibicarakan terbuka.",
      wellbeing: "Seimbangkan mimpi ke depan dengan langkah nyata hari ini agar ambisi terasa ringan, bukan membebani."
    },
    reversed: {
      summary: "Terlalu bermain aman, takut berubah, atau belum punya arah jelas.",
      career: "Ragu membuat peluang bagus tertahan. Bandingkan untung-rugi dengan jujur lalu pilih satu untuk dicoba.",
      relationship: "Takut terbuka atau takut jarak menahan perkembangan. Perjelas harapan kalian berdua.",
      wellbeing: "Izinkan diri bermimpi lebih luas tanpa memaksa semua jawaban hadir sekarang juga."
    }
  },
  wa03: {
    upright: {
      summary: "Ekspansi, pandangan jauh ke depan, kemajuan mulai terlihat, dan menunggu hasil usaha.",
      career: "Proyek mulai meluas—buka ruang kolaborasi dan perhatikan peluang baru yang berdatangan.",
      relationship: "Kesabaran dan visi ke depan membantu hubungan tumbuh melewati keraguan awal.",
      wellbeing: "Percayai bahwa benih yang sudah kamu tanam sedang tumbuh, meski hasilnya belum terlihat penuh."
    },
    reversed: {
      summary: "Penundaan yang menjengkelkan, kendala rencana, atau perlu menata ulang strategi.",
      career: "Antisipasi pergeseran jadwal atau kendala teknis kecil. Cek ulang detail dan tetap fleksibel.",
      relationship: "Ekspektasi waktu yang tak sejalan memicu tegang. Cek dengan lembut dan tetap realistis.",
      wellbeing: "Lepaskan kebiasaan terus mengecek hasil. Fokuskan ketenanganmu pada hari ini."
    }
  },
  wa04: {
    upright: {
      summary: "Perayaan, rasa stabil, kepulangan hangat, dan pencapaian manis bersama orang terdekat.",
      career: "Rayakan kemajuan terbaru dan hargai rekan atau teman belajar yang selalu mendukung.",
      relationship: "Kehangatan, keselarasan, dan momen bersama membuat hubungan terasa aman dan menyenangkan.",
      wellbeing: "Ciptakan suasana nyaman dan rayakan kemenangan kecil. Rasa memiliki memulihkan energimu."
    },
    reversed: {
      summary: "Stabilitas agak goyah, ketegangan kecil di rumah, atau lupa menghargai pencapaian sendiri.",
      career: "Kurang kompak di tim atau melewatkan perayaan bisa menurunkan semangat. Luangkan waktu mengapresiasi usaha.",
      relationship: "Gesekan kecil di lingkungan dekat butuh kesabaran dan obrolan jelas, bukan dihindari.",
      wellbeing: "Bangun momen nyaman kecil di harimu meski situasi sekitar terasa belum sepenuhnya tenang."
    }
  },
  wa05: {
    upright: {
      summary: "Persaingan sehat, benturan pendapat, gesekan kecil, dan energi yang saling bertarik.",
      career: "Beragam ide mungkin beradu—arahkan diskusi secara membangun tanpa mengambil hati.",
      relationship: "Salah paham ringan atau debat ego perlu disikapi dengan mendengar tenang, bukan ingin menang sendiri.",
      wellbeing: "Sadari kapan keributan luar mengurasmu. Menjauh dari drama tak perlu demi menjaga ketenangan."
    },
    reversed: {
      summary: "Meredakan konflik, menghindari ketegangan, atau mundur dari persaingan melelahkan.",
      career: "Kesepakatan menggantikan gesekan—waktu tepat menyatukan tujuan dan peran tim.",
      relationship: "Emosi mereda membuka pintu kompromi. Selesaikan ganjalan kecil sebelum makin menumpuk.",
      wellbeing: "Lepaskan konflik batin dan ekspektasi yang saling bertentangan. Tak semua hal perlu kamu lawan."
    }
  },
  wa06: {
    upright: {
      summary: "Pengakuan, percaya diri, kemenangan terlihat, dan dukungan yang pantas diterima.",
      career: "Usahamu menonjol—terima apresiasi dengan lapang dan bagikan kredit pada orang yang ikut membantu.",
      relationship: "Saling mengagumi dan mendukung membawa energi positif dalam ikatanmu.",
      wellbeing: "Akui sejauh mana kamu sudah melangkah. Bangga yang sehat menumbuhkan kepercayaan diri stabil."
    },
    reversed: {
      summary: "Pengakuan tertunda, ragu pada diri, atau menggantungkan nilai diri pada pujian.",
      career: "Jangan berkecil hati saat umpan balik terasa sepi. Nilai kemajuanmu dengan standar sehatmu sendiri.",
      relationship: "Periksa apakah ego atau rasa haus validasi sedang memengaruhi cara kamu berhubungan.",
      wellbeing: "Apresiasi dirimu dari dalam alih-alih menunggu pengakuan luar untuk merasa cukup."
    }
  },
  wa07: {
    upright: {
      summary: "Mempertahankan pendirian, keteguhan, dan menjaga hasil yang sudah dibangun.",
      career: "Persaingan atau tuntutan ekstra mungkin mengujimu—pegang teguh prinsip dan prioritasmu.",
      relationship: "Jaga batasan sehat dengan tenang tanpa mengubah setiap perbedaan jadi tembok tinggi.",
      wellbeing: "Atur staminamu. Kamu tidak harus membela diri atas setiap opini kecil orang lain."
    },
    reversed: {
      summary: "Merasa kewalahan, lelah terus bertahan, atau waktunya melonggar dengan bijak.",
      career: "Pilih hal yang benar-benar layak diperjuangkan dan delegasikan beban yang tak esensial.",
      relationship: "Menurunkan sikap defensif berlebih membuka ruang dialog yang lebih aman.",
      wellbeing: "Istirahat saat terasa terkuras. Mundur selangkah sering lebih bijak daripada memaksa."
    }
  },
  wa08: {
    upright: {
      summary: "Gerak cepat, komunikasi lancar, progres kilat, dan momentum yang selaras.",
      career: "Siap-siap menerima kabar cepat, kemajuan pesat, atau peluang mendadak—tetap rapi dan sigap.",
      relationship: "Pesan jujur dan antusiasme hangat membawa kejelasan cepat dan kedekatan.",
      wellbeing: "Nikmati alur yang cepat sambil tetap memberi jeda napas agar semangat tak berubah jadi stres."
    },
    reversed: {
      summary: "Penundaan, pesan simpang siur, ritme melambat, atau bertindak terlalu cepat.",
      career: "Periksa ulang pesan, tenggat, dan detail teknis untuk mencegah salah langkah.",
      relationship: "Pelankan asumsi—pastikan maksud sebenarnya sebelum langsung bereaksi.",
      wellbeing: "Rasa kesal berkurang saat kamu menerima tempo yang lebih pelan hari ini."
    }
  },
  wa09: {
    upright: {
      summary: "Ketangguhan, kegigihan, batas hati-hati, dan bertahan menjelang garis akhir.",
      career: "Mungkin terasa lelah, namun kamu lebih dekat ke selesai dari dugaan—lindungi sisa fokusmu.",
      relationship: "Luka lalu mungkin membuatmu waspada. Jaga batasan sehat sambil tetap terbuka pada orang tepercaya.",
      wellbeing: "Akui rasa lelahmu dan beri porsi pemulihan di samping kegigihan."
    },
    reversed: {
      summary: "Kelelahan, keras kepala menanggung semua sendiri, atau butuh istirahat nyata.",
      career: "Menolak bantuan memperlambat pemulihan. Bagi beban atau sesuaikan tenggat yang tak realistis.",
      relationship: "Membiarkan pertahanan lama melunak perlahan membuka ruang rasa aman yang tulus.",
      wellbeing: "Istirahat bukan menyerah—justru cara memulihkan tenaga agar bisa bertahan panjang."
    }
  },
  wa10: {
    upright: {
      summary: "Beban berat, komitmen berlebih, dan menanggung lebih dari porsimu.",
      career: "Daftar tugas mungkin penuh sesak—prioritaskan yang inti dan berhenti menambah beban baru.",
      relationship: "Tanggung jawab tak terucap bisa menekan kehangatan. Minta dukungan dan bagi peran.",
      wellbeing: "Sadari ketegangan tubuh akibat menanggung semuanya sendirian. Lepaskan satu beban hari ini."
    },
    reversed: {
      summary: "Melepas tekanan, mendelegasikan tugas, atau sadar tidak bisa terus memaksa seperti ini.",
      career: "Sederhanakan proses, hentikan komitmen kurang penting, dan minta bantuan dengan jelas.",
      relationship: "Kerja sama mengembalikan kenyamanan saat kamu jujur sedang kewalahan.",
      wellbeing: "Meringankan beban langsung membawa lega. Kamu tak harus kelelahan dulu untuk boleh istirahat."
    }
  },
  wapa: {
    upright: {
      summary: "Rasa ingin tahu penuh semangat, eksplorasi ringan, dan kabar menggembirakan.",
      career: "Topik, ide kreatif, atau peluang belajar baru memancing antusiasmemu—jelajahi dengan terbuka.",
      relationship: "Energi ceria, obrolan ringan, atau rasa ingin tahu bersama menghidupkan koneksi.",
      wellbeing: "Luangkan waktu untuk hobi atau hal seru murni demi bersenang-senang hari ini."
    },
    reversed: {
      summary: "Gelisah mudah teralihkan, ide setengah jalan, atau ragu mencoba hal baru.",
      career: "Fokuskan ide yang berhamburan ke satu eksperimen kecil sebelum berpindah ke ide lain.",
      relationship: "Sinyal naik-turun membingungkan orang lain. Bersikaplah konsisten pada niatmu.",
      wellbeing: "Rehat sebentar dari stimulasi berlebih agar bisa menemukan lagi hal yang benar-benar membuatmu bersemangat."
    }
  },
  wakn: {
    upright: {
      summary: "Gairah berani, tindakan sigap, jiwa petualang, dan momentum penuh semangat.",
      career: "Maju mantap pada ide berani sambil menyiapkan daftar cek kecil agar tuntas sampai akhir.",
      relationship: "Karisma, ketulusan bersemangat, dan kejutan spontan menghadirkan percikan hangat.",
      wellbeing: "Gerakkan tubuh dan nikmati energi aktif, lalu jangan lupa mendinginkan diri dan istirahat."
    },
    reversed: {
      summary: "Impulsif, tidak sabar, semangat terpecah, atau membara sebentar lalu padam.",
      career: "Pelankan langkah sebelum mengambil risiko besar—cek detail dan selesaikan yang sudah dimulai.",
      relationship: "Ritme tak menentu atau emosi cepat naik menggoyahkan rasa aman. Konsistensi sangat membantu.",
      wellbeing: "Tenangkan rasa gelisah berlebih dengan napas dalam atau rutinitas stabil."
    }
  },
  waqu: {
    upright: {
      summary: "Percaya diri hangat, kemandirian memikat, kreativitas, dan kepemimpinan berani.",
      career: "Tampil percaya diri dan percaya pada suara kreatifmu—antusiasmemu alami menginspirasi sekitar.",
      relationship: "Keaslian diri, kehangatan, dan harga diri kuat menarik hubungan yang seimbang dan ceria.",
      wellbeing: "Percayai dirimu dan jaga lingkungan yang mendukung energi alami ini tetap bersinar."
    },
    reversed: {
      summary: "Percaya diri goyah, lelah terus tampil prima, atau membandingkan diri dengan orang lain.",
      career: "Kurangi tekanan perfeksionisme dan fokus pada hal yang sungguh menghidupkan semangatmu.",
      relationship: "Rasa cemburu atau kurang yakin diri mereda saat kamu terhubung lagi dengan nilaimu sendiri.",
      wellbeing: "Kamu tak wajib selalu cerah untuk semua orang hari ini—istirahat mengembalikan kehangatan asli."
    }
  },
  waki: {
    upright: {
      summary: "Kepemimpinan visioner, strategi berani, inspirasi stabil, dan keyakinan matang.",
      career: "Arahkan proyek dengan gambaran besar yang jelas sambil memberi ruang tim ikut berkembang.",
      relationship: "Sikap hangat, melindungi, dan bersemangat memperkuat kepercayaan dan tujuan bersama.",
      wellbeing: "Salurkan energimu secara terarah pada hal-hal yang bermakna jangka panjang."
    },
    reversed: {
      summary: "Terlalu memaksa, ekspektasi tak realistis, atau mengabaikan ritme orang lain.",
      career: "Dengarkan masukan praktis sebelum mendorong perubahan besar.",
      relationship: "Kendurkan keinginan mengatur hasil—beri ruang bagi sudut pandang pasangan atau orang dekat.",
      wellbeing: "Visi besar tetap butuh langkah santai; pelankan ritme agar tak kehabisan tenaga."
    }
  },

  // ==================== SUIT OF CUPS (14) ====================
  cuac: {
    upright: {
      summary: "Pembaruan emosi, awal penuh ketulusan, belas kasih, dan kreativitas yang mengalir.",
      career: "Pekerjaan yang melibatkan hati, empati, atau kreativitas terasa sangat memuaskan sekarang.",
      relationship: "Pintu perasaan terbuka lebar atau babak kasih sayang baru yang tulus dan hangat.",
      wellbeing: "Biarkan dirimu menerima kebaikan dan rasakan syukur mengalir pelan hari ini."
    },
    reversed: {
      summary: "Emosi terkuras, hati tertutup, atau memendam rasa yang perlu diluapkan.",
      career: "Jika aktivitas terasa hampa, hadirkan kembali sedikit makna dan perhatian untuk dirimu sendiri.",
      relationship: "Rasa ragu atau luka lama menghambat kedekatan. Melangkahlah perlahan sesuai kenyamananmu.",
      wellbeing: "Isi ulang gelas emosimu dulu—istirahat tenang dan kejujuran rasa membantu memulihkan keseimbangan."
    }
  },
  cu02: {
    upright: {
      summary: "Koneksi timbal balik, keharmonisan, kerja sama, dan rasa saling menghargai.",
      career: "Kolaborasi seimbang atau rekan yang suportif membuat target jauh lebih mudah tercapai.",
      relationship: "Saling menghormati, kecocokan emosi, dan kasih sayang tulus bersinar kuat.",
      wellbeing: "Sayangi dirimu juga—harmoni dengan orang lain tumbuh dari kebaikan pada diri sendiri."
    },
    reversed: {
      summary: "Merasa tak terhubung, memberi-menerima kurang seimbang, atau gesekan dalam kemitraan.",
      career: "Perjelas ekspektasi dengan rekan agar pembagian usaha terasa adil.",
      relationship: "Salah komunikasi atau jarak emosi butuh dialog terbuka tanpa saling menyalahkan.",
      wellbeing: "Perhatikan kapan kamu mengorbankan kebutuhanmu sendiri hanya demi menjaga suasana damai."
    }
  },
  cu03: {
    upright: {
      summary: "Persahabatan, lingkungan hangat, perayaan bersama, dan dukungan emosional.",
      career: "Semangat tim, relasi, atau merayakan progres bersama mengangkat suasana hati semua pihak.",
      relationship: "Waktu berkualitas bersama sahabat dan lingkaran suportif menyegarkan hatimu.",
      wellbeing: "Nikmati tawa dan lingkungan aman—kamu tidak harus menjalani semuanya sendirian."
    },
    reversed: {
      summary: "Lelah bersosialisasi, gosip, merasa tersisih, atau berlebihan dalam bersenang-senang.",
      career: "Waspadai obrolan kurang penting atau gangguan yang menggeser fokus dari kerja utama.",
      relationship: "Jaga batas privasi dan rawat hubungan yang benar-benar tulus mendukungmu.",
      wellbeing: "Ambil waktu sendiri yang tenang kalau agenda sosial mulai menguras bateraimu."
    }
  },
  cu04: {
    upright: {
      summary: "Merenung, jenuh, menarik diri sejenak, atau melewatkan peluang di dekat mata.",
      career: "Rasa bosan atau lelah bisa membuatmu tak sadar ada opsi bagus di depanmu—lihat dengan mata segar.",
      relationship: "Cek apakah fokus pada kekecewaan lama menghalangimu merasakan kehangatan saat ini.",
      wellbeing: "Hargai kebutuhan untuk diam dan mengolah rasa tanpa berlarut dalam mati rasa."
    },
    reversed: {
      summary: "Minat kembali tumbuh, mulai terbuka lagi, dan keluar dari kebekuan emosi.",
      career: "Rasa ingin tahu muncul kembali—coba sambut tantangan atau sudut pandang baru yang ringan.",
      relationship: "Kesediaan untuk terlibat lagi memberi napas segar pada hubungan yang sempat sunyi.",
      wellbeing: "Perubahan kecil di rutinitas perlahan mengangkat rasa jenuh dan membawamu kembali hadir."
    }
  },
  cu05: {
    upright: {
      summary: "Rasa kecewa, penyesalan, terlalu fokus pada kehilangan padahal hal baik masih tersisa.",
      career: "Akui kegagalan dengan jujur, lalu lihat keterampilan dan peluang yang masih ada di tanganmu.",
      relationship: "Biarkan rasa sedih mengalir tanpa membiarkannya menutupi kasih yang masih bertahan.",
      wellbeing: "Beri diri ruang berduka—pemulihan dimulai saat kamu pelan-pelan menoleh pada apa yang masih tersisa."
    },
    reversed: {
      summary: "Penerimaan, memaafkan, bergerak maju, dan menemukan damai setelah kecewa.",
      career: "Pelajaran dari pengalaman kurang manis kini menguatkan langkah berikutnya.",
      relationship: "Melepaskan sesal lama membuka ruang pemulihan dan koneksi yang lebih sehat.",
      wellbeing: "Memaafkan diri meringankan beban hati dan mengembalikan optimisme perlahan."
    }
  },
  cu06: {
    upright: {
      summary: "Nostalgia, kenangan hangat, kebaikan sederhana, dan rasa nyaman yang akrab.",
      career: "Terhubung kembali dengan minat lama, mentor, atau cara kerja yang menyenangkan memicu semangat baru.",
      relationship: "Kelembutan, kenangan bersama, atau perhatian kecil memperdalam kehangatan hati.",
      wellbeing: "Kunjungi kembali hal sederhana yang dulu membuatmu merasa aman dan ringan."
    },
    reversed: {
      summary: "Terlalu terpaku pada masa lalu, mengidealkan kenangan, atau mulai tumbuh melampaui kebiasaan lama.",
      career: "Jangan hanya bergantung pada cara lama—hargai pelajaran lalu sambil menyesuaikan diri ke depan.",
      relationship: "Sadari jika nostalgia menahanmu pada pola yang tak lagi cocok sekarang.",
      wellbeing: "Simpan kenangan baik tanpa lupa merawat momen saat ini."
    }
  },
  cu07: {
    upright: {
      summary: "Banyak pilihan, imajinasi luas, berandai-andai, dan memilah angan dari kenyataan.",
      career: "Terlalu banyak opsi bisa memecah tenaga—bandingkan fakta praktis sebelum berkomitmen.",
      relationship: "Hati-hati menyukai bayangan ideal dibanding sikap nyata yang konsisten ditunjukkan.",
      wellbeing: "Tenangkan pikiran yang bercabang dengan menuliskan prioritas secara jelas di kertas."
    },
    reversed: {
      summary: "Mendapat kejelasan, menyaring pilihan, dan tersadar dari angan yang kabur.",
      career: "Singkirkan gangguan dan fokus mantap pada satu arah yang realistis dan bernilai.",
      relationship: "Melihat orang apa adanya membantumu memilih ketulusan nyata dibanding janji samar.",
      wellbeing: "Keputusan jelas membawa kelegaan—kepastian lebih tenang daripada menebak-nebak."
    }
  },
  cu08: {
    upright: {
      summary: "Melangkah pergi dari hal yang tak lagi memuaskan demi mencari makna yang lebih dalam.",
      career: "Meninggalkan peran atau kebiasaan lama memang berat, namun menjaga pertumbuhan jangka panjangmu.",
      relationship: "Sadari saat sesuatu terasa hampa dan butuh kejujuran atau ruang refleksi.",
      wellbeing: "Percayai intuisimu saat merasa sudah waktunya bergerak menuju ketenangan yang lebih sehat."
    },
    reversed: {
      summary: "Ragu melangkah pergi, takut memulai ulang, atau bertahan sekadar karena terbiasa.",
      career: "Tanyakan jujur apakah bertahan mendukung perkembanganmu atau hanya terasa lebih aman daripada berubah.",
      relationship: "Berlama-lama di tengah ketidakpastian menguras energi kedua pihak—cari kejelasan arah.",
      wellbeing: "Lepaskan rasa bersalah karena bertumbuh; perubahan membuka ruang bagi hal yang lebih menyehatkan."
    }
  },
  cu09: {
    upright: {
      summary: "Kepuasan hati, rasa syukur, harapan tercapai, dan menikmati kenyamanan.",
      career: "Hargai hasil nyata dan ketenangan yang datang dari kerja kerasmu sendiri.",
      relationship: "Kehangatan, keceriaan, dan rasa cukup memperkaya ikatanmu.",
      wellbeing: "Berhenti sejenak menikmati hal yang sudah baik hari ini—rasa syukur memperbesar ketenangan."
    },
    reversed: {
      summary: "Kepuasan di permukaan saja, kebutuhan batin belum terpenuhi, atau mengejar validasi luar.",
      career: "Cek apakah pencapaian saat ini masih selaras dengan hal yang benar-benar membuatmu puas.",
      relationship: "Utarakan kebutuhan emosional yang jujur, bukan sekadar menjaga suasana terlihat rapi.",
      wellbeing: "Rasa cukup sejati tumbuh dari merawat batin, bukan daftar pencapaian tanpa akhir."
    }
  },
  cu10: {
    upright: {
      summary: "Harmoni tahan lama, kebahagiaan batin, ikatan penuh cinta, dan rasa pulang yang damai.",
      career: "Lingkungan kerja yang saling menghormati dan seimbang terasa sangat menenangkan.",
      relationship: "Keharmonisan, tujuan sejalan, dan syukur tulus mewarnai orang-orang terdekatmu.",
      wellbeing: "Nikmati rasa damai, aman, dan syukur atas orang-orang yang terasa seperti rumah."
    },
    reversed: {
      summary: "Ekspektasi tak tercapai, ketegangan di rumah, atau merasa kurang selaras dengan sekitar.",
      career: "Atur ulang jam kerja agar ambisi tidak menggeser keharmonisan hidup pribadi.",
      relationship: "Lepaskan tuntutan kesempurnaan—kebaikan tulus membangun kembali kedekatan nyata.",
      wellbeing: "Definisikan bahagia dengan versimu sendiri, bukan patokan orang lain."
    }
  },
  cupa: {
    upright: {
      summary: "Rasa ingin tahu lembut, inspirasi kreatif, pesan manis, dan kepekaan hati terbuka.",
      career: "Ide kreatif segar atau intuisi baru mengajakmu bereksperimen dengan ringan.",
      relationship: "Kejujuran manis, pesan penuh perhatian, atau rasa suka yang tumbuh melembutkan harimu.",
      wellbeing: "Amati perasaanmu dengan lembut tanpa menghakimi—kepekaan adalah karunia tenang."
    },
    reversed: {
      summary: "Emosi mudah penuh, suasana hati naik-turun, atau memendam sisi kreatif.",
      career: "Jangan terlalu memasukkan kritik membangun ke hati—pisahkan karya dari nilai dirimu.",
      relationship: "Sampaikan perasaan dengan jelas alih-alih diam atau memberi kode samar.",
      wellbeing: "Tenangkan rasa yang intens dengan menulis jurnal, musik, atau napas perlahan."
    }
  },
  cukn: {
    upright: {
      summary: "Romantisme tulus, ajakan hangat, kelembutan, dan mengikuti kata hati.",
      career: "Komunikasi kreatif dan empatik membuat kerja sama berjalan mulus.",
      relationship: "Kasih sayang tulus, perhatian lembut, dan keterbukaan mempererat hubungan.",
      wellbeing: "Hargai ritme emosimu sambil tetap menjejakkan kaki dengan realistis."
    },
    reversed: {
      summary: "Ekspektasi terlalu tinggi, suasana hati berubah cepat, atau menjauh dari kenyataan.",
      career: "Pasangkan ide kreatif dengan tenggat jelas agar tetap bisa diwujudkan.",
      relationship: "Waspadai khayalan yang menutupi tanda nyata—lihat konsistensi tindakan dibanding kata manis.",
      wellbeing: "Seimbangkan lamunan dengan perawatan diri yang sederhana dan nyata hari ini."
    }
  },
  cuqu: {
    upright: {
      summary: "Empati mendalam, kebijaksanaan emosi, intuisi tenang, dan kehadiran yang meneduhkan.",
      career: "Kemampuan mendengar dengan empati dan kecerdasan emosi meningkatkan kualitas kerjamu.",
      relationship: "Pengertian hangat dan dukungan emosional yang aman memperkuat rasa percaya.",
      wellbeing: "Jaga batas emosimu agar peduli pada orang lain tak pernah mengosongkan dirimu."
    },
    reversed: {
      summary: "Ikut menyerap suasana hati sekitar, kelelahan emosi, atau melupakan batas diri.",
      career: "Berhenti sejenak sebelum mencoba menyelesaikan semua masalah orang—fokus pada tugas intimu.",
      relationship: "Memberi dengan tulus tidak harus mengorbankan ketenangan batinmu sendiri.",
      wellbeing: "Segarkan diri lewat waktu tenang dan rutinitas sederhana untuk melepas stres serapan."
    }
  },
  cuki: {
    upright: {
      summary: "Kematangan emosi, diplomasi tenang, welas asih stabil, dan kepala dingin.",
      career: "Tetap tenang di tengah situasi menekan—pertimbangan matang membangun kepercayaan.",
      relationship: "Kehadiran emosi stabil dan empati bijak menjaga hubungan tetap sehat.",
      wellbeing: "Rasakan emosimu secara utuh tanpa membiarkan gelombangnya menghanyutkan ketenanganmu."
    },
    reversed: {
      summary: "Perasaan terpendam, menghindar dari emosi, atau penuh beban di balik sikap tenang.",
      career: "Cek tingkat stresmu dengan jujur sebelum ketenangan luar berubah jadi tegang.",
      relationship: "Terbuka soal perasaan asli membangun kedekatan lebih dalam dibanding selalu tampak dingin.",
      wellbeing: "Beri emosi yang tersimpan jalan keluar sehat alih-alih terus menekannya ke dalam."
    }
  },

  // ==================== SUIT OF SWORDS (14) ====================
  swac: {
    upright: {
      summary: "Kejelasan pikiran tajam, kebenaran, terobosan ide, dan momentum mental baru.",
      career: "Ide jernih atau kesadaran penting menembus kebingungan—melangkahlah dengan logika dan rapi.",
      relationship: "Komunikasi langsung dan jujur merapikan salah paham serta menguatkan kepercayaan.",
      wellbeing: "Bersihkan pikiran yang penuh dengan menyebut jelas apa yang paling penting sekarang."
    },
    reversed: {
      summary: "Pikiran berkabut, salah komunikasi, terlalu banyak berpikir, atau bicara terlalu tajam.",
      career: "Tunda komitmen besar sampai fakta dicek ulang dan arahan benar-benar jelas.",
      relationship: "Lunakkan pilihan kata—kejujuran jauh lebih mudah diterima bila disertai empati.",
      wellbeing: "Istirahatkan pikiran lelah; kejernihan kembali setelah menjauh sejenak dari layar dan bising."
    }
  },
  sw02: {
    upright: {
      summary: "Jalan buntu, pilihan sulit, sikap netral bertahan, dan menunda keputusan.",
      career: "Timbang untung-rugi objektif, lalu cari satu fakta yang kurang agar bisa menentukan pilihan.",
      relationship: "Menghindari obrolan penting hanya menjaga damai sesaat—kejujuran lembut membantu melangkah.",
      wellbeing: "Sadari saat menghindar diam-diam menambah tegang. Beri ruang tenang untuk memutuskan."
    },
    reversed: {
      summary: "Tekanan memilih, kelebihan informasi, atau akhirnya melihat melampaui penyangkalan.",
      career: "Berhenti memutar dilema yang sama—persempit kriteria lalu ambil satu langkah tegas.",
      relationship: "Fakta mungkin terasa tak nyaman di awal, namun mengakhiri ketidakpastian yang melelahkan.",
      wellbeing: "Kurangi banjir informasi agar intuisi dan logikamu kembali selaras."
    }
  },
  sw03: {
    upright: {
      summary: "Patah hati, kebenaran menyakitkan, kekecewaan, dan pelepasan emosi.",
      career: "Tarik napas setelah kritik pedas atau kegagalan—pisahkan masukan keras dari nilai dirimu.",
      relationship: "Rasa sedih atau terluka layak diperlakukan lembut dan diberi ruang, bukan ditepis.",
      wellbeing: "Izinkan dirimu bersedih dengan jujur tanpa malu; air mata dan penerimaan meringankan dada."
    },
    reversed: {
      summary: "Pemulihan emosi, melepas luka lama, dan kesedihan yang mulai melunak.",
      career: "Bangkit dengan bijak membawa pelajaran tanpa menyimpan rasa pahit.",
      relationship: "Pemaafan dan kepastian jujur membantu menyambung kembali retakan yang tersisa.",
      wellbeing: "Perhatikan tanda lega kecil—kamu pelan-pelan melewati bagian terberat dari rasa sakit."
    }
  },
  sw04: {
    upright: {
      summary: "Istirahat, pemulihan, jeda hening, dan mengisi ulang pikiran yang lelah.",
      career: "Istirahat sungguhan meningkatkan kejernihan dan mencegah kesalahan akibat kelelahan.",
      relationship: "Ruang bernapas yang tenang membantu kedua pihak merenung tanpa reaksi panas.",
      wellbeing: "Utamakan tidur, diam, dan waktu santai hari ini—istirahat adalah bagian penting dari progres."
    },
    reversed: {
      summary: "Gelisah sulit diam, memaksa terus walau lelah, atau mulai kembali aktif pelan-pelan.",
      career: "Kembali ke ritme sibuk secara bertahap, jangan langsung berlari kencang.",
      relationship: "Waspadai mudah tersinggung hanya karena kurang tidur; jeda dulu sebelum berdebat.",
      wellbeing: "Dengarkan tubuh saat meminta melambat sebelum stres memaksamu berhenti."
    }
  },
  sw05: {
    upright: {
      summary: "Kemenangan hampa, konflik tajam, ketegangan, dan memilih damai dibanding ego.",
      career: "Memenangkan debat dengan mengorbankan kepercayaan merugikan—cari solusi yang bisa dijalankan.",
      relationship: "Hentikan perdebatan gengsi; menjaga koneksi jauh lebih penting daripada menang kata.",
      wellbeing: "Tinggalkan pertarungan mental yang menguras tenaga demi melindungi kedamaianmu."
    },
    reversed: {
      summary: "Memperbaiki keadaan, melepas dendam, dan keluar dari adu kuasa.",
      career: "Fokus pada perbaikan dan kompromi praktis agar semua pihak bisa lanjut dengan bersih.",
      relationship: "Meminta maaf tulus atau memasang batas tegas meredakan gesekan berkepanjangan.",
      wellbeing: "Berhenti memutar ulang argumen lama di kepala—damai dimulai dari melepaskan."
    }
  },
  sw06: {
    upright: {
      summary: "Transisi, berpindah menuju air lebih tenang, pemulihan pelan, dan langkah maju.",
      career: "Tinggalkan rutinitas kacau dan beralih perlahan ke sistem atau peran yang lebih sehat.",
      relationship: "Maju bersama melewati badai terakhir dengan sabar dan menjauh dari konflik.",
      wellbeing: "Pemulihan memang tidak instan, tetapi setiap langkah membawamu makin dekat ke tenang."
    },
    reversed: {
      summary: "Beban emosi belum selesai, berat pindah fase, atau masih tertahan di situasi keruh.",
      career: "Selesaikan masalah berulang secara jujur agar tak terbawa ke fase berikutnya.",
      relationship: "Bicarakan ketegangan yang belum tuntas alih-alih menyimpannya diam-diam.",
      wellbeing: "Bersabarlah saat proses sembuh terasa lambat; kemajuan jarang berjalan lurus."
    }
  },
  sw07: {
    upright: {
      summary: "Strategi cerdik, kehati-hatian, jalan pintas, atau menghindari konfrontasi langsung.",
      career: "Bekerjalah cerdas dan jaga rencana sensitif—pastikan caramu tetap jujur dan beretika.",
      relationship: "Setengah kebenaran atau menghindar mengikis rasa percaya; kejujuran langsung jauh lebih aman.",
      wellbeing: "Berhenti menyembunyikan kebenaran sulit dari dirimu sendiri—kejelasan membawa lega."
    },
    reversed: {
      summary: "Kebenaran terungkap, mengakui dengan jujur, atau melepas kepura-puraan melelahkan.",
      career: "Sederhanakan taktik yang rumit dan sampaikan ekspektasi secara terbuka.",
      relationship: "Keterbukaan memulihkan kepercayaan saat rahasia atau sikap defensif akhirnya dilepas.",
      wellbeing: "Lepaskan tekanan tampil sempurna—hadir apa adanya jauh lebih ringan."
    }
  },
  sw08: {
    upright: {
      summary: "Merasa terjebak, pikiran membatasi, keraguan diri, dan jalan keluar yang belum terlihat.",
      career: "Takut gagal membuat pilihan tampak lebih sempit—coba uji satu kemungkinan kecil dulu.",
      relationship: "Cek apakah rasa tak berdaya atau diam menahanmu menyampaikan kebutuhan jelas.",
      wellbeing: "Pisahkan fakta dari cerita cemas; kamu punya lebih banyak ruang bergerak dari dugaan rasa takut."
    },
    reversed: {
      summary: "Kebebasan berpikir, melepas keyakinan membatasi, dan keluar dari jebakan pikiran.",
      career: "Sudut pandang segar membuka solusi praktis yang sebelumnya luput terlihat.",
      relationship: "Bicara jujur mengembalikan rasa percaya diri dan kemandirian sehat.",
      wellbeing: "Perhatikan tiap pilihan kecil yang mengingatkan bahwa kamu mampu dan merdeka."
    }
  },
  sw09: {
    upright: {
      summary: "Cemas, overthinking larut malam, lingkaran khawatir, dan stres pikiran berat.",
      career: "Membayangkan skenario terburuk memperbesar beban—pecah tugas jadi langkah kecil yang nyata.",
      relationship: "Ceritakan ketakutanmu terbuka alih-alih memendam dugaan buruk sendirian.",
      wellbeing: "Tenangkan sistem saraf dengan napas pelan dan kasih diri; banyak khawatir terasa lebih ringan esok pagi."
    },
    reversed: {
      summary: "Kecemasan mereda, mencari dukungan, dan keluar dari pusaran khawatir.",
      career: "Rencana praktis dan masukan jujur meredakan ketakutan soal performa.",
      relationship: "Mengizinkan seseorang menemanimu cepat mengurangi rasa sepi.",
      wellbeing: "Syukuri kelegaan kecil—menghadapi takut dengan tenang mengecilkan kendalinya atas istirahatmu."
    }
  },
  sw10: {
    upright: {
      summary: "Akhir yang terasa menyakitkan, titik reset, dan awal fajar setelah masa terendah.",
      career: "Fase atau proyek yang menguras telah selesai penuh—terima penutupan agar bisa membangun ulang.",
      relationship: "Akui akhir yang sudah jelas tanpa terus memeluk rasa sakit yang telah memuncak.",
      wellbeing: "Berlaku ekstra lembut pada dirimu hari ini; setelah siklus berakhir, cahaya perlahan kembali."
    },
    reversed: {
      summary: "Pemulihan bertahap, bertahan hidup, bangkit lagi, dan menolak terus terpuruk.",
      career: "Kembali melangkah pelan sambil membawa kebijaksanaan yang didapat dari masa sulit.",
      relationship: "Pemulihan perlahan mengembalikan harga diri dan kesiapan terbuka lagi.",
      wellbeing: "Akui ketangguhanmu—bagian tersulit sebenarnya sudah di belakangmu."
    }
  },
  swpa: {
    upright: {
      summary: "Rasa ingin tahu tajam, pengamatan jeli, haus belajar, dan pertanyaan kritis.",
      career: "Ajukan pertanyaan cerdas, riset mendalam, dan asah keterampilan analisis baru.",
      relationship: "Obrolan jujur penuh rasa ingin tahu mencegah tebak-tebakan dan memperdalam pengertian.",
      wellbeing: "Arahkan pikiran sibuk pada membaca, menulis jurnal, atau belajar hal menarik."
    },
    reversed: {
      summary: "Gosip tak perlu, sikap defensif tajam, atau terburu-buru menyimpulkan.",
      career: "Pastikan detail dan fakta sebelum meneruskan informasi atau merespons kritik.",
      relationship: "Jeda sebentar sebelum berasumsi soal nada dari pesan singkat.",
      wellbeing: "Kurangi menggulir layar tanpa henti agar pikiran yang berlari cepat bisa tenang."
    }
  },
  swkn: {
    upright: {
      summary: "Langkah tegas cepat, ambisi tajam, fokus berani, dan tindakan langsung.",
      career: "Bergerak cepat pada rencana yang matang sambil tetap mengecek ketepatan di perjalanan.",
      relationship: "Kejujuran memang baik—sampaikan pikiran tegas dengan nada hangat agar mudah diterima.",
      wellbeing: "Seimbangkan kecepatan pikiran dengan jeda singkat agar tak mudah meledak saat stres."
    },
    reversed: {
      summary: "Tergesa-gesa membabi buta, tidak sabar, lelah mental, atau berdebat sebelum mendengar.",
      career: "Pelankan langkah untuk mengecek ulang tulisan, prioritas, dan keselarasan tim.",
      relationship: "Tahan dorongan bicara saat panas; timing tepat mencegah luka yang tak perlu.",
      wellbeing: "Redam energi berlebih lewat jalan santai atau napas teratur."
    }
  },
  swqu: {
    upright: {
      summary: "Batasan tegas, kebijaksanaan mandiri, pengamatan tajam, dan kejujuran berkelas.",
      career: "Pola pikir objektif, komunikasi lugas, dan penilaian adil sangat mendukungmu kini.",
      relationship: "Standar jujur dipadukan rasa hormat hangat menarik hubungan yang sehat dan asli.",
      wellbeing: "Lindungi kejernihan pikiran dengan menolak drama tak perlu secara sopan."
    },
    reversed: {
      summary: "Terlihat dingin, kritik terlalu tajam, atau menutup hati di balik sikap sinis.",
      career: "Seimbangkan standar tinggi dengan dorongan hangat agar masukan tetap membangun.",
      relationship: "Lunakkan tembok pelindung perlahan di depan orang yang terbukti bisa dipercaya.",
      wellbeing: "Sadari saat ucapan keras pada diri sendiri sebenarnya menutupi rasa lelah—balas dengan lembut."
    }
  },
  swki: {
    upright: {
      summary: "Wibawa intelektual, logika adil, kejujuran tegas, dan strategi jernih.",
      career: "Ambil keputusan berdasarkan bukti, struktur jelas, dan keadilan tanpa berat sebelah.",
      relationship: "Kejujuran stabil dan dialog tenang membantu menyelesaikan persoalan rumit secara terhormat.",
      wellbeing: "Tarik diri sebentar ke sudut pandang objektif saat emosi terasa kusut."
    },
    reversed: {
      summary: "Terlalu kaku berpikir, menjaga jarak rasa, atau memakai logika untuk menghindari emosi.",
      career: "Pertimbangkan sisi kemanusiaan di samping data dan aturan.",
      relationship: "Dengarkan perasaan di balik fakta alih-alih memperdebatkan semuanya secara teknis.",
      wellbeing: "Beri perasaanmu ruang hormat yang sama besar dengan pikiran tajammu."
    }
  },

  // ==================== SUIT OF PENTACLES (14) ====================
  peac: {
    upright: {
      summary: "Peluang nyata baru, kelimpahan, pertumbuhan stabil, dan potensi yang membumi.",
      career: "Pekerjaan, proyek, atau kesempatan belajar yang menjanjikan bisa memberi hasil nyata jangka panjang.",
      relationship: "Curahkan perhatian stabil dan kehadiran yang konsisten agar hubungan tumbuh aman.",
      wellbeing: "Kebiasaan sehat kecil yang dimulai hari ini membangun ketahanan kuat ke depan."
    },
    reversed: {
      summary: "Waktu kurang pas, sumber daya terpecah, atau menunda fondasi yang rapi.",
      career: "Atur anggaran, jadwal, dan detail matang sebelum mengikat uang atau waktu.",
      relationship: "Cek apakah kurangnya usaha konsisten memperlambat pertumbuhan rasa aman.",
      wellbeing: "Kembali ke hal dasar—tidur cukup, minum air, dan mengatur pengeluaran menekan stres pelan."
    }
  },
  pe02: {
    upright: {
      summary: "Keseimbangan lentur, mengatur banyak prioritas, dan tetap fleksibel menghadapi perubahan.",
      career: "Atur tenggat yang bersaing lewat prioritas jelas dan blok waktu realistis.",
      relationship: "Tetap luwes menyeimbangkan rutinitas pribadi dan waktu bersama orang tersayang.",
      wellbeing: "Sederhanakan jadwal bila memungkinkan agar keseimbangan terasa ringan, bukan panik."
    },
    reversed: {
      summary: "Kewalahan mengatur banyak hal, tugas tercecer, atau ritme kurang terukur.",
      career: "Lepas kewajiban berdampak kecil sebelum lelah mengganggu pekerjaan paling penting.",
      relationship: "Komunikasikan jujur saat kesibukan mengurangi tenaga untuk hadir penuh.",
      wellbeing: "Fokus satu tugas dalam satu waktu untuk meredam ketegangan yang tercerai-berai."
    }
  },
  pe03: {
    upright: {
      summary: "Kerja tim, keterampilan rapi, belajar bersama, dan membangun dengan konsisten.",
      career: "Kolaborasi erat dan terbuka pada masukan mengangkat mutu hasil kerjamu.",
      relationship: "Membangun sesuatu bermakna bersama memperdalam rasa saling hormat dan percaya.",
      wellbeing: "Andalkan dukungan orang sekitar—bertumbuh terasa lebih ringan bersama tim yang baik."
    },
    reversed: {
      summary: "Kerja tim kurang selaras, pembagian usaha timpang, atau memaksa kerja sendiri.",
      career: "Perjelas peran, tenggat, dan ekspektasi sejak awal agar tak perlu kerja dua kali.",
      relationship: "Pastikan kedua pihak sama-sama merasa terlibat dan dihargai.",
      wellbeing: "Lepas kebiasaan menanggung segalanya sendiri; terima bantuan nyata saat ditawarkan."
    }
  },
  pe04: {
    upright: {
      summary: "Rasa aman, disiplin menabung, stabilitas, dan menjaga hal berharga.",
      career: "Pengaturan anggaran cerdas dan sikap disiplin memperkuat keamanan jangka panjang.",
      relationship: "Kestabilan memberi rasa nyaman—sisakan tetap ruang untuk kemurahan hati dan percaya.",
      wellbeing: "Rutinitas stabil menenangkan; hanya saja jangan menggenggam terlalu keras hingga terasa kaku."
    },
    reversed: {
      summary: "Pengeluaran berlebih, takut kehilangan, atau belajar melonggarkan kendali ketat.",
      career: "Tinjau pengeluaran dan kebiasaan lama yang mungkin diam-diam menghambat pertumbuhan baru.",
      relationship: "Berbagi terbuka melunakkan sikap tertutup dan takut kecewa.",
      wellbeing: "Lepaskan rasa serba kurang—seimbangkan kehati-hatian dengan kebaikan yang wajar."
    }
  },
  pe05: {
    upright: {
      summary: "Masa sulit, merasa terpinggirkan, cemas finansial, dan lupa melihat bantuan yang tersedia.",
      career: "Keterbatasan atau kendala terasa berat—hubungi jaringan dukungan daripada berjuang sendirian.",
      relationship: "Minta kehangatan dan kepastian langsung daripada menduga tak ada yang peduli.",
      wellbeing: "Utamakan kebutuhan pokok yang menenangkan dan ingat bahwa masa sulit pasti berlalu."
    },
    reversed: {
      summary: "Pemulihan pelan, mulai menerima bantuan, dan beban materi maupun batin mulai ringan.",
      career: "Solusi praktis dan pemulihan kecil perlahan mengembalikan keyakinan.",
      relationship: "Membuka pintu pada orang dekat meringankan sepi dan menguatkan langkah bersama.",
      wellbeing: "Perhatikan jalan keluar yang mulai terbuka dan terima bantuan dengan lapang."
    }
  },
  pe06: {
    upright: {
      summary: "Kemurahan hati, pertukaran adil, saling membantu, dan keseimbangan memberi-menerima.",
      career: "Mentoring, imbalan adil, atau kerja sama suportif menciptakan kemajuan saling menguntungkan.",
      relationship: "Timbal balik sehat—baik memberi perhatian maupun menerima dukungan—menjaga harmoni.",
      wellbeing: "Berbagi dengan seimbang tanpa menguras habis cadangan tenagamu sendiri."
    },
    reversed: {
      summary: "Pertukaran tak seimbang, memberi dengan pamrih, atau memberi sampai terasa dongkol.",
      career: "Pastikan beban kerja, apresiasi, atau bayaran sesuai dengan kontribusi nyatamu.",
      relationship: "Bahas ketimpangan dengan halus agar dukungan tetap setara dan saling menghormati.",
      wellbeing: "Izinkan dirimu menerima perhatian selapang saat kamu memberikannya."
    }
  },
  pe07: {
    upright: {
      summary: "Kesabaran, investasi jangka panjang, evaluasi tenang, dan percaya pada proses bertumbuh.",
      career: "Berhenti sejenak mengevaluasi apa yang efektif sebelum menambah usaha—hasil baik masih bertumbuh.",
      relationship: "Perhatian kecil yang konsisten lebih berarti dibanding langkah besar yang terburu-buru.",
      wellbeing: "Ukur kemajuan secara lembut dalam hitungan bulan, bukan memaksa hasil instan semalam."
    },
    reversed: {
      summary: "Tidak sabar, usaha terasa kurang efisien, atau perlu mengarahkan ulang tenaga.",
      career: "Perbaiki kebiasaan yang hasilnya kecil dan pusatkan fokus pada hal yang benar-benar berkembang.",
      relationship: "Renungkan jujur apakah usaha bersama masih terasa seimbang ke depan.",
      wellbeing: "Lepaskan kesal akibat hasil lambat; tata ulang dengan tenang daripada berhenti mendadak."
    }
  },
  pe08: {
    upright: {
      summary: "Ketekunan, mengasah keahlian, latihan fokus, dan bangga pada hasil rapi.",
      career: "Latihan tekun dan perhatian pada detail membangun keahlian bernilai tinggi.",
      relationship: "Usaha yang tulus dan konsisten membuktikan rasa peduli lebih kuat dari sekadar janji.",
      wellbeing: "Temukan ketenangan dalam rutinitas sadar dan rayakan peningkatan sedikit demi sedikit."
    },
    reversed: {
      summary: "Perfeksionisme, bosan, kelelahan kerja, atau mengambil jalan pintas karena tak sabar.",
      career: "Jeda dari pekerjaan sibuk yang menurunkan mutu—kembali pada kualitas daripada sekadar cepat.",
      relationship: "Jangan biarkan kerja lembur menggeser kehadiran penuh bersama orang terdekat.",
      wellbeing: "Progres lebih penting dari sempurna; istirahat sebelum disiplin berubah jadi kelelahan."
    }
  },
  pe09: {
    upright: {
      summary: "Kelimpahan, kemandirian, percaya diri, dan menikmati buah usaha stabil.",
      career: "Keyakinan dan kompetensi yang dibangun keras memberi kebebasan nyaman dalam kerja atau studi.",
      relationship: "Harga diri kuat dan kemandirian sehat memperkaya rasa saling menghargai.",
      wellbeing: "Hadiahkan waktu tenang dan nyaman pada dirimu hari ini—kamu sudah bekerja keras dan pantas menikmatinya."
    },
    reversed: {
      summary: "Kerja berlebihan, mengejar tampilan luar saja, atau finansial terasa kurang stabil.",
      career: "Cek kebiasaan belanja dan hindari mengaitkan seluruh nilai diri pada status luar.",
      relationship: "Tetap terbuka pada kedekatan tulus daripada menjaga kemandirian terlalu kaku.",
      wellbeing: "Pelankan langkah dan bumikan diri; kelimpahan sejati bermula dari rasa cukup di dalam."
    }
  },
  pe10: {
    upright: {
      summary: "Stabilitas jangka panjang, warisan baik, keamanan kuat, dan kemakmuran bersama.",
      career: "Bangun sistem, keahlian, atau tabungan yang menopangmu jauh ke masa depan.",
      relationship: "Kesetiaan, ikatan keluarga atau pasangan yang kokoh, dan kepercayaan jangka panjang berdiri kuat.",
      wellbeing: "Sandarkan diri pada rasa stabil dan syukur atas fondasi yang sudah menopangmu."
    },
    reversed: {
      summary: "Fokus jangka pendek, tekanan finansial, atau gesekan seputar harapan keluarga.",
      career: "Periksa ulang komitmen jangka panjang dan lindungi dana cadanganmu.",
      relationship: "Hadapi tradisi atau ekspektasi keluarga dengan terbuka tanpa kehilangan jati dirimu.",
      wellbeing: "Ingat bahwa rasa aman sejati mencakup ketenangan hati di samping kenyamanan materi."
    }
  },
  pepa: {
    upright: {
      summary: "Rasa ingin tahu membumi, belajar hal praktis, tujuan baru, dan ambisi stabil.",
      career: "Waktu tepat mempelajari keterampilan praktis, menyusun jadwal belajar, atau memulai proyek sampingan.",
      relationship: "Konsistensi, ketulusan, dan sikap hadir menumbuhkan kepercayaan yang menjanjikan.",
      wellbeing: "Ambil satu langkah nyata yang realistis menuju kebiasaan baik di keseharianmu."
    },
    reversed: {
      summary: "Kebiasaan menunda, kurang tuntas, atau rencana belum terarah.",
      career: "Pecah tujuan besar menjadi langkah kecil agar momentum kembali hidup.",
      relationship: "Imbangi niat baik dengan tindakan konsisten, bukan membiarkan rencana samar.",
      wellbeing: "Sabar dalam membangun kebiasaan—hari yang terlewat cukup dimulai ulang dengan sederhana."
    }
  },
  pekn: {
    upright: {
      summary: "Dapat diandalkan, usaha rapi, kesabaran, dan tindak lanjut konsisten.",
      career: "Pengerjaan teliti dan stabil mengalahkan jalan pintas—bangun bata demi bata.",
      relationship: "Kesetiaan, kesabaran, dan kestabilan menciptakan rasa aman emosional jangka panjang.",
      wellbeing: "Tidur teratur, makanan bergizi, dan rutinitas tenang menjaga kestabilan energimu."
    },
    reversed: {
      summary: "Stagnasi, rutinitas terlalu kaku, atau terlalu hati-hati hingga sulit bergerak.",
      career: "Segarkan cara kerja yang mulai usang sambil tetap mempertahankan sisi andalmu.",
      relationship: "Sisipkan spontanitas kecil agar hubungan yang stabil tak terasa monoton.",
      wellbeing: "Sadari saat perfeksionisme atau malas bergerak menahanmu mencoba perubahan sehat kecil."
    }
  },
  pequ: {
    upright: {
      summary: "Perhatian praktis, kestabilan hangat, cekatan, dan kelimpahan membumi.",
      career: "Pengaturan rapi dan kepekaan praktis membuat proyek berjalan lancar.",
      relationship: "Tindakan perhatian nyata dan kehangatan tulus membuat orang terdekat merasa dihargai.",
      wellbeing: "Rawat tubuh, ruang tinggal, dan keuanganmu dengan penuh ketenangan dan kasih."
    },
    reversed: {
      summary: "Kelelahan mengurus hal praktis, melupakan diri sendiri, atau kerja-hidup tak seimbang.",
      career: "Bagikan tugas rutin agar kamu tak menanggung semua beban praktis orang lain.",
      relationship: "Dukung sekitar dengan hangat tanpa mengorbankan kenyamanan dan istirahatmu.",
      wellbeing: "Perlakukan dirimu dengan perhatian yang sama setianya seperti saat merawat orang lain."
    }
  },
  peki: {
    upright: {
      summary: "Kematangan finansial dan karya, kepemimpinan tenang, bijak, dan rasa aman mantap.",
      career: "Strategi sabar dan keahlian nyata membangun kesuksesan jangka panjang yang disegani.",
      relationship: "Komitmen tulus, kesetiaan, dan kehadiran mantap menumbuhkan hubungan aman.",
      wellbeing: "Nikmati keyakinan tenang yang lahir dari mempercayai usaha konsisten jangka panjang."
    },
    reversed: {
      summary: "Keras kepala mengontrol, gila kerja, atau menilai segalanya hanya lewat angka.",
      career: "Tetap terbuka pada cara lebih cerdas dan jangan korbankan kesehatan demi produktivitas.",
      relationship: "Seimbangkan memberi dukungan materi dengan kehadiran emosi yang hangat.",
      wellbeing: "Ingat bahwa istirahat dan sukacita adalah bagian dari kekayaan sejati, bukan gangguannya."
    }
  }
};

if (typeof window !== "undefined") {
  window.ArcanaTarotMeaningsID = TAROT_MEANINGS_ID;
}
