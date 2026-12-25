// Data peta. Koordinat [u,v] diukur dari gambar peta TMII (lebar 2576 px, 1 px kira-kira 1 m bila kawasan 150 ha).
const SITE='https://tamanmini.com/taman_jelajah_indonesia/';
const CATS={
 anjungan:{n:'Anjungan',c:'#b3202a',i:'rumah'},
 wahana:{n:'Wahana dan fasilitas',c:'#22336f',i:'topeng'},
 museum:{n:'Museum',c:'#8e3f97',i:'museum'},
 taman:{n:'Taman',c:'#178a52',i:'taman'},
 ibadah:{n:'Tempat ibadah',c:'#a1761c',i:'ibadah'}
};
// Jam: "hari buka-tutup", hari 1=Senin ... 7=Minggu, "6-4" berarti Sabtu sampai Kamis. L = berlaku juga saat libur nasional.
const AJ={h:'1-7 08:00-16:00',t:['Gratis']};
const aj=(id,n,u,v,m,slug,rumah,seni,ibu,x)=>({id,n,cat:'anjungan',p:[u,v],m,r:20,h:AJ.h,t:AJ.t,url:SITE+'anjungan/anjungan-'+slug+'/',
 d:'Anjungan Provinsi '+(x&&x.prov||n)+'. Rumah adat dibangun oleh pemerintah provinsinya sendiri, dan di beberapa anjungan ada makanan khas daerah yang sulit ditemui di tempat lain.',
 u:[['Rumah adat',rumah],['Kesenian khas',seni],['Ibu kota',ibu]],...x});
const PLACES=[
 aj('jambi','Jambi',695,416,'jambi','jambi','Kajang Leko, rumah panggung kayu','Tari Sekapur Sirih','Jambi'),
 aj('riau','Riau',783,416,'riau','riau','Selaso Jatuh Kembar','Tari Zapin','Pekanbaru'),
 aj('bengkulu','Bengkulu',680,473,'bengkulu','bengkulu','Bubungan Lima','Tari Andun','Bengkulu'),
 aj('sumsel','Sumatera Selatan',748,473,'limas','sumatera-selatan','Rumah Limas, lantainya bertingkat','Tari Gending Sriwijaya','Palembang'),
 aj('sumbar','Sumatera Barat',868,428,'gadang','sumatera-barat','Rumah Gadang dengan atap gonjong','Tari Piring','Padang'),
 aj('sumut','Sumatera Utara',941,422,'bolon','sumatera-utara','Rumah Bolon, Batak Toba','Tari Tor-Tor','Medan'),
 aj('aceh','Aceh',1010,418,'aceh','nanggroe-aceh-darussalam','Rumoh Aceh (Krong Bade)','Tari Saman, Ratoh Jaroe','Banda Aceh'),
 aj('kalbar','Kalimantan Barat',1080,420,'kalbar','kalimantan-barat','Rumah Panjang','Tari Monong','Pontianak'),
 aj('kalsel','Kalimantan Selatan',1148,412,'banjar','kalimantan-selatan','Bubungan Tinggi, rumah Banjar','Tari Baksa Kembang','Banjarbaru'),
 aj('kaltim','Kalimantan Timur',1203,437,'lamin','kalimantan-timur','Rumah Lamin','Tari Hudoq','Samarinda'),
 aj('kalteng','Kalimantan Tengah',1284,398,'betang','kalimantan-tengah','Rumah Betang','Tari Manasai','Palangka Raya'),
 aj('maluku','Maluku',1342,430,'baileo','maluku','Baileo, balai pertemuan adat','Tari Cakalele','Ambon'),
 aj('sulteng','Sulawesi Tengah',1408,389,'sulteng','sulawesi-tengah','Souraja dan Tambi','Tari Pamonte','Palu'),
 aj('sulut','Sulawesi Utara',1424,436,'sulut','sulawesi-utara','Walewangko, rumah Minahasa','Tari Maengket','Manado'),
 aj('papua','Papua',1507,560,'papua','papua','Kariwari dan honai','Tari Yospan','Jayapura'),
 aj('sulbar','Sulawesi Barat',1262,276,'boyang','sulawesi-barat','Boyang, rumah Mandar','Tari Patuddu','Mamuju'),
 aj('gorontalo','Gorontalo',1404,250,'gorontalo','gorontalo','Dulohupa','Tari Saronde','Gorontalo'),
 aj('kepri','Kepulauan Riau',1350,319,'kepri','kepulauan-riau','Belah Bubung','Teater Makyong','Tanjungpinang'),
 aj('malut','Maluku Utara',1455,308,'sasadu','maluku-utara','Sasadu, balai adat Halmahera','Tari Soya-Soya','Sofifi'),
 aj('banten','Banten',1537,298,'banten','banten','Sulah Nyanda, rumah Baduy','Rampak Bedug','Serang'),
 aj('babel','Bangka Belitung',1609,326,'babel','bangka-belitung','Rumah panggung Melayu dan Rumah Rakit','Tari Campak','Pangkalpinang'),
 aj('dki','DKI Jakarta',770,655,'kebaya','dki-jakarta','Rumah Kebaya, Betawi','Ondel-ondel, Tari Topeng','Jakarta'),
 aj('jabar','Jawa Barat',874,634,'pendopo','jawa-barat','Arsitektur Sunda dan Cirebon','Tari Jaipong','Bandung'),
 aj('lampung','Lampung',796,601,'sesat','lampung','Nuwo Sesat','Tari Melinting','Bandar Lampung'),
 aj('diy','DI Yogyakarta',1012,676,'jogja','diy','Bangsal Kencono, joglo keraton','Tari Serimpi','Yogyakarta'),
 aj('jateng','Jawa Tengah',949,722,'joglo','jawa-tengah','Joglo','Tari Gambyong','Semarang'),
 aj('jatim','Jawa Timur',1052,718,'candi','jawa-timur','Joglo Situbondo','Reog Ponorogo','Surabaya'),
 aj('bali','Bali',1112,692,'bali','bali','Gapura Candi Bentar','Tari Kecak','Denpasar'),
 aj('ntb','Nusa Tenggara Barat',1174,712,'lumbung','nusa-tenggara-barat','Dalam Loka, dan lumbung Sasak','Peresean','Mataram'),
 aj('ntt','Nusa Tenggara Timur',1242,718,'sumba','nusa-tenggara-timur','Musalaki','Tari Caci','Kupang'),
 aj('sulsel','Sulawesi Selatan',1320,708,'tongkonan','sulawesi-selatan','Tongkonan, rumah Toraja','Tari Pakarena','Makassar'),
 aj('sultra','Sulawesi Tenggara',1390,698,'malige','sulawesi-tenggara','Istana Malige, Buton','Tari Lulo','Kendari'),
 aj('papbar','Papua Barat',1284,324,'arfak','papua-barat','Mod Aki Aksa, rumah kaki seribu','Tari Tumbu Tanah','Manokwari'),

 {id:'keong',n:'Teater IMAX Keong Emas',cat:'wahana',p:[525,862],m:'keong',r:34,url:SITE+'wahana-rekreasi/keong-emas/',jam:'Setiap hari. Jam tayang bisa berubah, cek sebelum datang.',t:['Reguler Rp50.000','VIP / Balkon Rp75.000','VVIP Rp100.000'],d:'Teater layar raksasa berbentuk cangkang keong emas.',u:[['Dibuka','1984']]},
 {id:'plazakeong',n:'Plaza Keong Emas',cat:'wahana',p:[391,842],m:'plazakeong',r:14,d:'Plaza dengan kolam dan saung di seberang Teater Keong Emas, dekat Pintu 3.'},
 {id:'legenda',n:'Taman Legenda Keong Emas',cat:'wahana',p:[664,842],nav:[664,792],m:'bianglala',r:26,d:'Taman bermain dengan bianglala besar, di timur Teater Keong Emas. Gerbangnya di sisi utara, di seberang rumah ibadah. Jam dan tiketnya tidak tercantum di halaman tiket TMII.'},
 {id:'skyworld',n:'Sky World',cat:'wahana',p:[812,334],m:'skyworld',r:20,h:'6-4 09:00-17:00',t:['Rp90.000'],d:'Skyworld Indonesia, wahana bertema antariksa dengan roket dan astronaut raksasa. Tutup hari Jumat.'},
 {id:'foodcourt',n:'Food Court',cat:'wahana',p:[880,338],m:'foodcourt',r:22,url:SITE+'fnb/',h:'1-5 08:00-18:30; 6-7L 07:00-20:00',t:['Masuk gratis, bayar makanan'],d:'Pasar Nusantara di area Sky World, pusat jajanan dalam satu atap.'},
 {id:'candibentar',n:'Panggung Candi Bentar',cat:'wahana',p:[492,487],m:'bentar',r:14,d:'Panggung pertunjukan berlatar gapura candi bentar, di sebelah barat Museum Indonesia.'},
 {id:'kori',n:'Plaza Kori',cat:'wahana',p:[614,460],m:'kori',r:12,d:'Plaza dengan gapura kori bergaya Bali, di sebelah timur Museum Indonesia.'},
 {id:'utomo',n:'Sasono Utomo',cat:'wahana',p:[492,588],m:'utomo',r:17,url:SITE+'venue/',d:'Pendopo besar beratap biru di sumbu utama kawasan. Tersedia sebagai venue sewa.'},
 {id:'langen',n:'Sasono Langen Budoyo',cat:'wahana',p:[532,600],m:'langen',r:12,url:SITE+'venue/',d:'Gedung pertunjukan di samping Sasono Utomo. Tersedia sebagai venue sewa.'},
 {id:'adiguna',n:'Sasono Adiguna',cat:'wahana',p:[563,581],m:'langen',r:12,url:SITE+'venue/',d:'Gedung pertemuan di belakang Sasono Langen Budoyo. Tersedia sebagai venue sewa.'},
 {id:'cag',n:'Contemporary Art Gallery',cat:'wahana',p:[604,588],m:'galeri',r:20,h:'1-7 08:00-17:00',t:['Rp25.000'],d:'Galeri seni kontemporer dua lantai berangka krem dengan kaca warna emas. Ada pameran, melukis kanvas mini, tote bag, dan kelas pop-up 3D.'},
 {id:'kriya',n:'Sasana Kriya',cat:'wahana',p:[553,680],m:'kriya',r:24,url:SITE+'venue/',d:'Gedung acara dengan rusuk atap melengkung, di sebelah Stasiun Kereta Gantung A. Tersedia sebagai venue sewa.'},
 {id:'tram',n:'Trem Station',cat:'wahana',p:[684,566],m:'tram',r:15,h:'1-7 08:00-18:00',t:['Jam di atas untuk resto Nusantarium'],d:'Stasiun layang trem mover: relnya masuk menembus gedung putih di atas tiang. Ada resto Nusantarium. Jalurnya mengelilingi kawasan. Trem di peta ini hanya animasi, jadi tanyakan ke petugas apakah sedang melayani penumpang.'},
 {id:'airku',n:'Teater Tanah Airku',cat:'wahana',p:[738,547],m:'airku',r:24,d:'Gedung teater dengan atap lipat yang menjulang ke depan dan gunungan besar di mukanya, dekat Halte H1.'},
 {id:'community',n:'Community Center',cat:'wahana',p:[1262,503],m:'community',r:12,h:'1-7 07:00-19:00',t:['Jam di atas untuk kafe Tentang Kopi'],d:'Bangunan putih di atas tiang di tepi timur danau. Ada kafe Tentang Kopi.'},
 {id:'panggung',n:'Panggung Budaya',cat:'wahana',p:[1300,562],m:'panggung',r:26,h:'1-7 08:00-20:00',t:['Jam di atas untuk area kuliner'],d:'Panggung terbuka di tepi timur danau dengan area kuliner di sekitarnya.'},
 {id:'istana',n:'Istana Anak-Anak',cat:'wahana',p:[1424,519],m:'istana',r:32,jam:'Sedang tutup menurut situs TMII.',tutup:1,t:['Area luar gratis untuk foto dan piknik'],d:'Istana Anak Anak Indonesia, istana dongeng di selatan Halte H7, menghadap ke barat. Bagian dalam ditutup.'},
 {id:'promenade',n:'Plaza Promenade',cat:'wahana',p:[1138,615],m:'promenade',r:4,d:'Plaza hijau di tepi selatan danau, dekat Halte H4. Tempat enak untuk melihat air mancur.'},
 {id:'caping',n:'Caping Gunung',cat:'wahana',p:[1222,630],m:'caping',r:20,d:'Gedung acara bundar beratap merah berbentuk caping, di sisi selatan danau.'},
 {id:'dat',n:'Dunia Air Tawar',cat:'wahana',p:[934,906],nav:[958,906],arah:Math.PI/2,m:'arwana',r:20,url:SITE+'dunia-air-tawar-dan-serangga/',h:'1-7 09:00-17:00',t:['Senin–Jumat Rp60.000','Sabtu, Minggu, libur Rp70.000'],d:'Sekitar 6.000 satwa dari 126 spesies, termasuk arwana, ikan gergaji, dan buntal. Menurut situs TMII, taman biota air tawar terbesar di Asia.',ex:['Resto Bakau: Senin–Jumat 09.00–17.00, akhir pekan 08.00–18.00']},
 {id:'hotel',n:'Hotel Desa Wisata',cat:'wahana',p:[1500,940],m:'hotel',r:24,d:'Penginapan di dalam kawasan, di sisi selatan dekat kolam.'},
 {id:'sta',n:'Stasiun Kereta Gantung A',cat:'wahana',p:[487,702],m:'stasiun',o:{L:'A'},r:15,url:SITE+'wahana-rekreasi/kereta-gantung/',h:'1-5 09:00-16:30; 6-7L 09:00-17:30',t:['Senin–Jumat Rp50.000 per orang','Sabtu, Minggu, libur Rp60.000 per orang'],d:'Stasiun dekat Teater Keong Emas. Kereta gantung TMII punya tiga stasiun dan 81 kabin.',ex:['Kopi dibawahtangga: setiap hari 07.00–20.00']},
 {id:'stb',n:'Stasiun Kereta Gantung B',cat:'wahana',p:[1612,512],m:'stasiun',o:{L:'B'},r:15,url:SITE+'wahana-rekreasi/kereta-gantung/',h:'1-5 09:00-16:30; 6-7L 09:00-17:30',t:['Senin–Jumat Rp50.000 per orang','Sabtu, Minggu, libur Rp60.000 per orang'],d:'Stasiun paling timur, dekat Taman Burung dan Science Center. Kereta gantung TMII punya tiga stasiun dan 81 kabin.'},
 {id:'stc',n:'Stasiun Kereta Gantung C',cat:'wahana',p:[392,366],m:'stasiun',o:{L:'C'},r:15,url:SITE+'wahana-rekreasi/kereta-gantung/',h:'1-5 09:00-16:30; 6-7L 09:00-17:30',t:['Senin–Jumat Rp50.000 per orang','Sabtu, Minggu, libur Rp60.000 per orang'],d:'Stasiun dekat Gedung Parkir. Kereta gantung TMII punya tiga stasiun dan 81 kabin.'},

 {id:'bayt',n:'Bayt Al-Quran & Museum Istiqlal',cat:'museum',p:[205,716],m:'bayt',r:40,url:SITE+'museum/bayt-al-quran-dan-museum-istiqlal/',h:'6-4 09:00-15:00',t:['WNI Rp5.000','WNA Rp10.000'],d:'Museum mushaf Al-Quran dan seni Islam Nusantara, di selatan Pintu 1. Tutup hari Jumat.'},
 {id:'mindo',n:'Museum Indonesia',cat:'museum',p:[554,484],m:'mindo',r:34,h:'1-7 08:00-17:00',t:['Rp10.000'],d:'Museum budaya Nusantara dalam bangunan bergaya Bali beratap merah, dengan jembatan naga di atas kolam menuju pintu masuk.',u:[['Dibuka','1980']]},
 {id:'penerangan',n:'Museum Penerangan',cat:'museum',p:[735,332],m:'bintang',r:20,url:SITE+'museum/museum-penerangan/',h:'1-7 09:00-15:00',t:['Gratis'],d:'Museum komunikasi dan media dalam gedung berbentuk bintang. Di gambar peta tertulis Monumen Penerangan.'},
 {id:'damkar',n:'Museum Pemadam Kebakaran',cat:'museum',p:[1188,332],m:'damkar',r:18,h:'3-6 09:00-15:00',red:1,t:['Gratis'],d:'Museum pemadam kebakaran di pinggir pertigaan jalan utara, seberang Anjungan Kalimantan Timur. Tutup saat tanggal merah dan cuti bersama.'},
 {id:'asmat',n:'Museum Asmat',cat:'museum',p:[785,892],m:'asmat',r:24,d:'Tiga bangunan beratap kerucut khas Papua untuk seni ukir Asmat. Jam bukanya tidak tercantum di halaman tiket TMII.'},
 {id:'pusaka',n:'Museum Pusaka',cat:'museum',p:[1048,838],nav:[1026,838],arah:-Math.PI/2,m:'pusaka',r:18,url:SITE+'museum/museum-pusaka/',h:'1-7 08:00-17:00',t:['Gratis'],d:'Museum keris dan senjata tradisional, dengan keris raksasa di puncak atapnya.'},
 {id:'batik',n:'Museum Batik',cat:'museum',p:[1060,900],nav:[1040,900],arah:-Math.PI/2,m:'batik',r:20,h:'2-7 09:00-15:00',red:1,t:['Gratis'],d:'Museum batik di sisi selatan kawasan. Tutup hari Senin, tanggal merah, dan cuti bersama.'},
 {id:'prajurit',n:'Museum Keprajuritan',cat:'museum',p:[1163,826],m:'benteng',r:34,url:SITE+'museum/museum-keprajuritan-indonesia/',h:'1-7 09:00-16:00',t:['Rp5.000'],d:'Museum perjuangan prajurit Nusantara dalam bangunan berbentuk benteng.',u:[['Dibuka','1987']]},
 {id:'serangga',n:'Museum Serangga',cat:'museum',p:[1112,914],m:'kumbang',r:16,url:SITE+'museum/museum-serangga-dan-taman-kupu/',h:'1-7 09:00-17:00',t:['Senin–Jumat Rp25.000','Sabtu, Minggu, libur Rp30.000'],d:'Dunia Serangga dan Taman Kupu, bagian dari Jagat Satwa Nusantara.'},
 {id:'transport',n:'Museum Transportasi',cat:'museum',p:[1340,818],m:'transport',r:36,url:SITE+'museum/museum-transportasi/',h:'2-7 08:00-16:00',t:['Rp10.000'],d:'Museum angkutan darat, laut, dan udara. Pesawatnya kelihatan dari jalan selatan. Tutup hari Senin.'},
 {id:'komodo',n:'Museum Komodo',cat:'museum',p:[1489,806],nav:[1489,744],arah:Math.PI,m:'komodo',r:22,url:SITE+'museum-fauna-indonesia/',h:'1-7 09:00-17:00',t:['Senin–Jumat Rp50.000','Sabtu, Minggu, libur Rp60.000'],d:'Museum reptil hidup dengan gedung berbentuk komodo. Ada komodo, piton, iguana, kura-kura, dan buaya. Lahan 10.120 m², gedung 1.500 m², diresmikan 20 April 1978.',ex:['Plaza Padar: anak-anak bisa memegang piton didampingi petugas','Resto Bajo: Senin–Jumat 09.00–17.00, akhir pekan 08.00–18.00']},
 {id:'prangko',n:'Museum Perangko',cat:'museum',p:[1592,806],nav:[1592,768],arah:Math.PI,m:'prangko',r:30,url:SITE+'museum/museum-prangko/',h:'1-7 08:00-16:00',t:['Rp5.000'],d:'Museum prangko Indonesia, dengan bola dunia dan merpati pos di atasnya.'},
 {id:'hakka',n:'Museum Hakka',cat:'museum',p:[1842,868],m:'hakka',r:26,url:SITE+'museum/museum-hakka/',h:'2-7 09:00-16:00',t:['Gratis'],d:'Museum Hakka Indonesia dalam bangunan bundar mirip rumah tulou, di bagian belakang Taman Budaya Tionghoa. Tutup hari Senin. Di gambar peta tertulis Monumen Hakka.'},
 {id:'listrik',n:'Museum Listrik',cat:'museum',p:[1875,716],m:'listrik',r:34,url:SITE+'museum/museum-listrik-dan-energi-baru/',h:'2-7 08:00-16:00',t:['Hari kerja Rp20.000','Akhir pekan Rp25.000'],d:'Museum Listrik dan Energi Baru, dengan peragaan listrik. Tutup hari Senin.'},
 {id:'migas',n:'Museum Minyak & Gas Bumi',cat:'museum',p:[1900,566],m:'migas',r:30,d:'Museum migas dengan bangunan mirip anjungan lepas pantai. Jam bukanya tidak tercantum di halaman tiket TMII.',u:[['Dibuka','1989']]},
 {id:'iptek',n:'Science Center',cat:'museum',p:[1689,566],m:'iptek',r:32,url:SITE+'museum/pusat-peragaan-iptek/',h:'1-4 08:30-16:00; 5-7 08:30-16:30',t:['Rp27.500'],d:'Indonesia Science Center (PP IPTEK), alat peraga sains yang boleh disentuh dan dicoba.'},
 {id:'timtim',n:'Museum Timor Timur',cat:'museum',p:[1507,646],m:'timor',r:15,d:'Bekas anjungan Timor Timur yang kini menjadi museum. Jam bukanya tidak tercantum di halaman tiket TMII.'},

 {id:'gajahmada',n:'Plaza Gajah Mada',cat:'taman',p:[318,662],m:'gajahmada',r:10,d:'Plaza dengan patung Gajah Mada mengangkat keris, dekat jalur pejalan kaki dari Pintu 1.'},
 {id:'tugu',n:'Tugu Api Pancasila',cat:'taman',p:[408,591],m:'tugu',r:22,d:'Tugu berpuncak lidah api di tengah kolam bundar, penanda sumbu utama kawasan.'},
 {id:'parkirutara',n:'Parkir Utara',cat:'taman',p:[392,487],m:'parkir',r:0,h:'1-7 08:00-20:00',t:['Jam di atas untuk Kuliner Plaza Utara'],d:'Plaza Utara: parkir, toilet, musala, dan pusat kuliner.'},
 {id:'parkirselatan',n:'Parkir Selatan',cat:'taman',p:[392,692],m:'parkir',r:0,h:'1-7 08:00-20:00',t:['Jam di atas untuk Kobain Coffee dan area kuliner'],d:'Plaza Selatan: parkir, toilet, musala, Kobain Coffee, dan area kuliner.'},
 {id:'parkirbarat',n:'Parkir Barat',cat:'taman',p:[270,890],m:'parkir2',r:0,d:'Lahan parkir besar di sisi barat, dekat Pintu 3.'},
 {id:'gedungparkir',n:'Gedung Parkir',cat:'taman',p:[544,316],m:'gparkir',r:44,d:'Gedung parkir bertingkat dekat Pintu 2 dan Stasiun Kereta Gantung C.'},
 {id:'apec',n:'Prasasti APEC',cat:'taman',p:[613,511],m:'apec',r:8,d:'Prasasti di taman kecil antara Museum Indonesia dan Halte H1.'},
 {id:'saujana',n:'Menara Saujana',cat:'taman',p:[803,541],m:'saujana',r:13,d:'Menara pandang berselubung anyaman, dekat Teater Tanah Airku.'},
 {id:'jawadwipa',n:'Ampiteater Jawadwipa',cat:'taman',p:[889,556],m:'ampi',r:16,d:'Teater terbuka di tepi barat danau.'},
 {id:'borobudur',n:'Mini Borobudur',cat:'taman',p:[636,668],m:'borobudur',r:12,h:'1-7 08:00-20:00',t:['Jam di atas untuk area food truck'],d:'Miniatur Candi Borobudur, dengan food truck di sekitarnya.'},
 {id:'loko',n:'Plaza Lokomotif',cat:'taman',p:[700,664],m:'loko',r:16,h:'1-7 08:00-20:00',t:['Jam di atas untuk Kuliner Boulevard'],d:'Plaza dengan lokomotif uap dan deretan kuliner boulevard.'},
 {id:'ganara',n:'Ganara Art',cat:'taman',p:[1034,332],m:'ganara',r:24,h:'1-7 09:00-16:00',t:['Mulai Rp25.000'],d:'Desa Seni Ganara Art, tempat membuat karya seni sendiri untuk semua umur.'},
 {id:'melati',n:'Taman Melati',cat:'taman',p:[1250,331],m:'melati',r:8,d:'Taman kecil dengan patung, di antara Museum Pemadam Kebakaran dan Anjungan Papua Barat.'},
 {id:'malaka',n:'Plaza Malaka',cat:'taman',p:[982,487],m:'malaka',r:7,d:'Plaza di tepi utara danau, dekat Halte H3.'},
 {id:'arsipel',n:'Plaza Arsipel',cat:'taman',p:[1096,480],m:'arsipel',r:0,h:'1-7 08:00-20:00',t:['Jam di atas untuk Kuliner Danau Arsipel'],d:'Tepi danau dengan pulau-pulau berbentuk peta Indonesia. Tempat nonton Tirta Cerita.'},
 {id:'fountain',n:'Dancing Fountain',cat:'taman',p:[1056,597],nav:[1056,607],m:null,r:0,url:SITE+'wahana-rekreasi/air-mancur/',jam:'Tirta Cerita 18.30, Selasa–Minggu dan libur. Tirta Menari 13.00 pada akhir pekan dan libur. Halaman tiket juga mencantumkan jam siang di hari kerja.',t:['Gratis'],d:'Air mancur menari di Danau Arsipel. Tirta Cerita malam hari memakai musik dan cahaya. Pertunjukan drone ada pada Sabtu, Minggu, dan libur.',y:[1056,548]},
 {id:'konservasi',n:'Konservasi Burung',cat:'taman',p:[1510,418],m:'kubahkecil',r:32,d:'Kubah konservasi burung di timur Anjungan Sulawesi Utara.'},
 {id:'burung',n:'Taman Burung',cat:'taman',p:[1728,384],nav:[1690,430],m:'kubah',r:50,url:SITE+'taman-burung/',h:'1-7 09:00-17:00',t:['Senin–Jumat Rp60.000','Sabtu, Minggu, libur Rp70.000'],d:'Sekitar 6 hektare dengan dua kubah. Kubah barat berisi burung Sunda Besar seperti merak dan jalak bali, kubah timur burung Wallacea dan Papua seperti cendrawasih dan kasuari. Lebih dari 200 spesies pernah ditangkarkan di sini.',ex:['Pertunjukan burung di Maleo Amphitheater','Memberi makan pelikan dekat Resto Bantimurung','Resto Bantimurung dan Plaza Naung Teduh: Senin–Jumat 09.00–17.00, akhir pekan 08.00–18.00']},
 {id:'piknik',n:'Taman Piknik',cat:'taman',p:[1410,604],m:'piknik',r:0,d:'Taman rindang untuk menggelar tikar, di selatan Istana Anak-Anak.'},
 {id:'gedhe',n:'Kayu Gedhe',cat:'taman',p:[1616,656],m:'gedhe',r:16,d:'Batang kayu raksasa di bawah atap merah, di dalam lingkar Science Center.'},
 {id:'persahabatan',n:'Monumen Persahabatan',cat:'taman',p:[1746,628],m:'bola',r:12,d:'Monumen bola dunia di atas tiang. Di gambar peta tertulis Persahatan.'},
 {id:'tionghoa',n:'Taman Budaya Tionghoa',cat:'taman',p:[1728,812],m:'pagoda',r:22,h:'2-7 09:00-16:00',t:['Gratis'],d:'Taman Budaya Tionghoa Indonesia dengan pagoda tinggi. Gerbangnya di utara, di jalan depan Science Center. Museum Cheng Ho punya jam yang sama dan juga gratis. Tutup hari Senin.'},

 {id:'masjid',n:'Masjid',cat:'ibadah',p:[638,727],m:'masjid',r:15,url:SITE+'rumah-ibadah/masjid-pangeran-diponegoro/',d:'Masjid Pangeran Diponegoro.'},
 {id:'katolik',n:'Gereja Katolik',cat:'ibadah',p:[684,727],m:'katolik',r:14,url:SITE+'rumah-ibadah/gereja-katolik-santa-catharina/',d:'Gereja Katolik Santa Catharina.'},
 {id:'protestan',n:'Gereja Kristen Protestan',cat:'ibadah',p:[730,727],m:'protestan',r:14,url:SITE+'rumah-ibadah/gereja-kristen-protestan-haleluya/',d:'Gereja Kristen Protestan Haleluya.'},
 {id:'pura',n:'Pura Hindhu',cat:'ibadah',p:[795,727],m:'pura',r:14,url:SITE+'rumah-ibadah/pura-penataran-agung-kertabhumi/',d:'Pura Penataran Agung Kertabhumi.'},
 {id:'vihara',n:'Vihara Buddha',cat:'ibadah',p:[837,727],m:'vihara',r:13,url:SITE+'rumah-ibadah/wihara-arya-dwipa-arama/',d:'Wihara Arya Dwipa Arama.'},
 {id:'adirasa',n:'Sasana Adirasa',cat:'ibadah',p:[876,727],m:'adirasa',r:12,url:SITE+'rumah-ibadah/sasono-adiroso-pangeran-sambernyowo/',d:'Sasono Adiroso Pangeran Sambernyowo.'},
 {id:'klenteng',n:'Klenteng Konghucu',cat:'ibadah',p:[508,790],m:'klenteng',r:19,url:SITE+'rumah-ibadah/klenteng-kong-miao/',d:'Klenteng Kong Miao, di utara Teater Keong Emas.'},

 {id:'pintu1',n:'Pintu 1',cat:'pintu',p:[195,601],nav:[252,583],m:'gapura1',r:0,h:'6-7L 05:00-20:00',t:['Penjualan tiket terakhir 19.00'],d:'Gerbang utama di sisi barat, menghadap Tugu Api Pancasila. Situs TMII hanya mencantumkan jam untuk Sabtu, Minggu, dan libur nasional.'},
 {id:'pintu2',n:'Pintu 2',cat:'pintu',p:[662,200],nav:[637,200],m:'gapura2',r:0,d:'Gerbang utara, dekat Gedung Parkir. Pintu ini tidak ada di daftar jam operasional TMII, jadi tanyakan dulu sebelum lewat sini.'},
 {id:'pintu3',n:'Pintu 3',cat:'pintu',p:[407,965],nav:[354,965],m:'gapura3',r:0,h:'1-7 05:00-20:00',t:['Penjualan tiket terakhir 19.00'],d:'Gerbang barat daya, dekat Teater Keong Emas. Situs TMII mencantumkan jeda 09.00–10.00.'},
 {id:'pintu4',n:'Pintu 4',cat:'pintu',p:[1950,469],m:'gapura4',r:0,h:'1-5 04:30-08:00; 1-5 12:00-14:00; 1-5 16:00-19:00; 6-7L 04:30-20:00',t:['Penjualan tiket terakhir 19.00'],d:'Gerbang timur, dekat Taman Burung dan Museum Migas.'}
];
// titik pintu [u,v] dan arah hadap bangunan (radian; tanpa angka = muka ke selatan)
const HADAP={istana:[1378,519,-Math.PI/2],jambi:[695,394,Math.PI],riau:[783,394,Math.PI],sumut:[941,448],aceh:[1010,440],kalsel:[1148,438],kalteng:[1284,378,Math.PI],sulteng:[1408,368,Math.PI],kepri:[1350,344],papbar:[1284,343],papua:[1531,560,Math.PI/2],
 jabar:[874,658],lampung:[796,585,Math.PI],diy:[1018,653,2.87],bali:[1112,670,Math.PI],jatim:[1052,694,Math.PI],sultra:[1390,677,Math.PI],adiguna:[563,600],cag:[604,611],airku:[738,586],mindo:[554,518],tram:[684,588],bayt:[205,680,Math.PI],
 prajurit:[1163,789,2.498],timtim:[1507,668],gedhe:[1616,686],masjid:[638,743],klenteng:[508,770,Math.PI],tionghoa:[1728,752],hakka:[1811,868,-Math.PI/2]};
for(const p of PLACES){const h=HADAP[p.id];if(h){p.nav=[h[0],h[1]];p.tapak=1;if(h[2])p.arah=h[2]}}
const FTYPE={
 info:{n:'Pusat informasi (TIC)',i:'info'},kuliner:{n:'Pusat kuliner',i:'makan'},gantung:{n:'Kereta gantung',i:'gondola'},
 toilet:{n:'Toilet',i:'toilet'},musala:{n:'Musala',i:'musala'},ev:{n:'Sewa kendaraan listrik',i:'ev'},
 parkir:{n:'Area parkir',i:'parkir'},atm:{n:'Sentra ATM',i:'atm'},oleh:{n:'Toko oleh-oleh',i:'tas'},
 sewa:{n:'Sewa sepeda dan mobil golf',i:'sepeda'},
 kaki:{n:'Akses pejalan kaki',i:'jalan'},klinik:{n:'Klinik kesehatan',i:'klinik'},bus:{n:'Angkutan keliling',i:'bus'}
};
const FAC=[['info',497,556],['kuliner',661,247],['kuliner',425,407],['kuliner',434,459],['kuliner',434,664],['kuliner',842,487],['kuliner',1207,487],['kuliner',577,620],['kuliner',520,733],['kuliner',1052,783],
 ['gantung',487,686],['gantung',1640,500],['gantung',380,308],['toilet',434,487],['toilet',434,692],['toilet',329,736],['toilet',525,907],['toilet',1040,470],['musala',434,515],['musala',434,720],['ev',536,541,'Sewa dekat Pusat Informasi','Kendaraan listrik, sesuai ikon di peta TMII'],
 ['parkir',478,324],['parkir',329,826],['parkir',1809,443,'Parkir Pintu 4'],['atm',1024,783],['oleh',618,619],['oleh',548,733],['kaki',224,646],['kaki',487,935,'Pintu Pejalan Kaki'],['klinik',1662,291],['sewa',622,404,'Sewa di samping Gedung Parkir','Sepeda, EV bike, skuter listrik, mobil golf'],['sewa',588,556,'Sewa di Contemporary Art Gallery','EV bike dan mobil golf'],['sewa',1784,452,'Sewa di parkiran Taman Burung','Sepeda'],['ev',710,540,'Sewa dekat Halte H1','Skuter listrik'],['sewa',806,785,'Sewa di depan Vihara','Sepeda']]
 .map(([t,u,v,n,s],i)=>({id:'f'+i,t,s,n:n||FTYPE[t].n,p:[u,v],cat:'fas'}));
const OLEH='Merchandise Store buka setiap hari 08.00–20.00. Anomali Coffee ada di dalamnya.';
const LINES={
 utara:{n:'Angling Utara',c:'#e5097f',s:['H1','H3','H5','H7','H9','H11','H13','H15'],loop:1},
 selatan:{n:'Angling Selatan',c:'#f08a12',s:['H2','H4','H6','H8','H10','H12','H14','H16'],loop:1},
 luar:{n:'Angling Luar',c:'#1ba7d1',s:['HC','HA','HB']}
};
const NODES={w0:[60,583],g1:[205,583],a:[354,583],w0b:[60,619],g1b:[205,619],b:[354,619],
v1t:[354,70],c1:[354,293],k1:[354,434],h1e:[354,541],s1:[354,638],s2:[354,755],v1p:[354,965],v1b:[354,1110],
v2t:[451,70],HC:[451,293],k2:[455,434],HA:[460,541],m2:[460,638],q2:[460,755],q2m:[460,880],HB:[460,935],v2b:[460,1110],
p2t:[637,70],p2:[637,200],x1:[637,380],k3:[637,434],j1:[637,509],j1b:[637,541],H2:[637,638],
p2bt:[686,70],H15:[686,380],x2:[815,380],H13:[905,380],x3:[1130,380],x4:[1228,380],x4b:[1262,358],x5:[1400,357],H11:[1547,357],x6:[1569,372],
z2:[815,468],H3:[967,468],e1:[1005,462],e2:[1040,449],e3:[1080,462],H5:[1138,468],z4:[1243,468],H7:[1338,468],z5:[1360,468],H9:[1569,468],z6:[1716,469],p4:[1950,469],p4e:[2030,469],
H1:[662,509],t1:[812,509],t2:[842,545],t3:[844,582],t4:[856,594],t5:[908,595],y1:[920,622],
h4w:[985,618],H4:[1057,638],r1:[1120,646],r2:[1160,652],r3:[1206,667],r4:[1290,668],H6:[1340,645],r5:[1360,638],r6:[1437,638],
bo:[660,638],b1:[612,638],b2:[612,697],b3:[660,697],b4:[762,697],b5:[880,694],b6:[905,672],
H16:[612,755],b7:[762,755],b8:[905,755],H14:[992,755],lg:[664,755],ja:[637,592],td:[843,563.5],lt:[1728,711.4],d0:[992,858],H12:[1351,755],q6:[1437,755],d1:[992,889],
h8w:[1437,712],q6s:[1437,890],H8:[1537,722],l1:[1569,720],l2:[1659,722],l3:[1710,720],l4:[1752,700],l5:[1785,660],l6:[1799,610],H10:[1797,562],l7:[1768,503],l2s:[1659,850],l2t:[1659,1000],
// jalan setapak (perkiraan, tidak digambar di peta sumber)
n1:[1400,290],n2:[1322,288],n3:[1262,300],n4:[1547,322],n5:[1585,346],n6:[1470,330],
f1:[664,801],f2:[692,811],f3:[700,846],f6:[704,886],f8:[742,927],f9:[785,928],f10:[826,914],f11:[822,871],f12:[924,858],f4:[1012,948],f5:[1112,948],f7:[1500,975],o1:[1850,600],o2:[1840,680],pa:[748,592],pb:[772,574],pc:[806,569],o3:[1728,776],o4:[1762,790],o5:[1767,842],o6:[1796,868]};
// bundaran di ujung selatan, dekat Dunia Air Tawar dan Museum Batik
for(let i=1;i<12;i++)NODES['d'+(i+1)]=[992+19*Math.sin(i*Math.PI/6),908-19*Math.cos(i*Math.PI/6)];
// jalur layang trem mover (putaran tertutup) dan stasiun kecilnya
const TREM=[[671.5,672],[672,640],[676,612],[682.5,592],[684,580],[684,566],[684,552],[687,536],[697,525.5],[716,522.5],[745,522.5],[798,523],[822,519],[838,503],[852,487],[872,480],[940,479],[1010,477],[1040,473],[1075,478],[1150,480],[1260,480],[1360,480],[1480,480],[1590,480],[1680,480],[1716,486],[1754,512],[1778,552],[1785,592],[1777,640],[1750,682],[1706,704],[1640,708],[1540,707],[1462,701],[1436,711],[1418,733],[1400,755],[1374,767],[1320,769],[1200,769],[1060,769],[920,769],[780,769],[706,769],[680,765],[665,753],[662,735],[662.5,712],[667,692]];
const JEMBATAN=[[826,870.5],[920,858.5]]; // jembatan kayu Museum Asmat - Dunia Air Tawar
const TSTA=[[902,491]];
const ROADS=['w0 g1 a','w0b g1b b','v1t c1 k1 h1e a b s1 s2 v1p v1b','v2t HC k2 HA m2 q2 q2m HB v2b','p2t p2 x1 k3 j1 j1b ja H2','p2bt H15','c1 HC','k1 k2 k3','h1e HA j1b','s1 m2 b1 H2 bo','x1 H15 x2 H13 x3 x4 x4b x5 H11 x6 H9','x2 z2','x4 z4','z2 H3 e1 e2 e3 H5 z4 H7 z5 H9 z6 p4 p4e','j1 H1 t1 t2 td t3 t4 t5 y1','t1 z2','y1 h4w H4 r1 r2 r3 r4 H6 r5 r6','z5 r5','y1 b6 b8','b1 b2 b3 b4 b5 b6','bo b3','b2 H16','b4 b7','s2 q2 H16 lg b7 b8 H14 H12 q6','H14 d0 d1','d1 d2 d3 d4 d5 d6 d7 d8 d9 d10 d11 d12 d1','r6 h8w q6 q6s','h8w H8 l1 l2 l3 lt l4 l5 l6 H10 l7 z6','H9 l1','l2 l2s l2t'];
const PATHS=['x5 n1 n2 n3','H11 n4 n5','n1 n6 n4','lg f1 f2 f3 f6 f8 f9 f10 f11 f12 d0','d7 f4 f5','q6s f7 l2t','H10 o1 o2 l5','lt o3 o4 o5 o6','ja pa pb pc td'];
// bentuk danau dan pulau, disalin titiknya dari gambar
const C1=(x,y)=>[122.36+x*.53667,90.16+y*.53667],C2=(x,y)=>[966+x*.58546,90.16+y*.58546],LK=(x,y)=>[(2850+x)/3.1056,(1450+y)/3.1056];
const LAKES={
 arsipel:[[5,190],[30,140],[80,115],[180,115],[330,110],[470,85],[640,80],[800,85],[900,110],[970,165],[995,220],[1000,340],[975,395],[930,405],[850,385],[760,395],[650,420],[500,437],[360,435],[250,415],[160,390],[110,350],[30,330],[0,290],[-5,230]].map(p=>LK(...p)),
 tawar:[[1270,1330],[1300,1312],[1400,1303],[1540,1300],[1540,1335],[1475,1390],[1475,1465],[1400,1470],[1300,1450],[1245,1410],[1240,1370]].map(p=>C1(...p)),
 transport:[[455,1300],[520,1300],[570,1335],[575,1400],[640,1445],[720,1440],[765,1480],[740,1510],[640,1520],[570,1490],[480,1420],[490,1350]].map(p=>C2(...p)),
 hotel:[[735,1385],[760,1370],[800,1372],[830,1400],[815,1440],[780,1435]].map(p=>C2(...p)),
 tionghoa:[[1727,918],[1744,906],[1768,908],[1790,903],[1804,915],[1802,934],[1792,946],[1786,962],[1762,966],[1744,956],[1732,940]],
 plaza:[[545,1360],[590,1375],[610,1410],[605,1440],[580,1460],[530,1478]].map(p=>C1(...p))
};
const ISLES=[
 [[85,170],[110,182],[160,215],[215,240],[240,265],[262,290],[255,312],[215,290],[165,245],[120,212]],
 [[318,215],[345,222],[372,190],[435,142],[470,160],[462,190],[485,215],[462,245],[455,270],[435,285],[395,285],[345,275],[320,245]],
 [[525,205],[545,192],[600,195],[606,185],[600,203],[552,207],[547,222],[580,215],[562,230],[558,242],[590,275],[580,281],[552,254],[544,285],[528,280],[530,250],[515,245]],
 [[700,205],[740,200],[772,215],[790,224],[830,215],[880,218],[898,240],[907,320],[870,310],[840,312],[855,290],[810,265],[780,245],[740,235],[750,225],[700,215]],
 [[305,350],[340,350],[380,352],[445,365],[450,378],[400,376],[350,370],[305,362]],
 [[462,368],[474,368],[476,378],[464,378]],[[482,368],[496,369],[497,379],[484,380]],[[503,368],[530,367],[532,378],[505,379]],[[542,368],[566,364],[604,358],[600,368],[560,376],[543,377]],[[617,370],[650,350],[668,346],[640,366],[622,375]],
 [[648,190],[655,172],[662,185],[670,184],[662,200],[656,212]],[[630,254],[650,253],[651,262],[633,263]],[[663,252],[685,247],[707,252],[690,258],[665,258]],[[595,232],[632,231],[630,239],[596,238]],
 [[118,225],[132,232],[136,243],[122,236]],[[142,248],[154,258],[150,268],[140,258]],[[166,265],[180,277],[176,287],[164,275]],[[282,264],[293,266],[292,275],[281,273]],[[247,258],[266,260],[268,270],[250,272]]
].map(q=>q.map(p=>LK(...p)));

// ---------- Event ----------
const HOLI=['2026-12-25','2027-01-01'],CUTI=['2026-12-24'];
const TIX='https://tiket.tamanmini.com',META='https://www.metapos.id/sambut-natal-dan-tahun-baru-2027-tmii-siapkan-hiburan-hingga-konser-musik/',ANT='https://www.antaranews.com/berita/5935073/tmii-tawarkan-pertunjukan-budaya-hingga-musik-di-libur-akhir-tahun',KMP='https://travel.kompas.com/read/2026/12/15/132813327/gratis-masuk-tmii-saat-libur-natal-dan-tahun-baru-cek-kuotanya',HARGA=SITE+'tiket-jam-buka/';
const EVENTS=[
 {n:'Gratis tiket masuk TMII',dates:['2026-12-24','2026-12-25','2027-01-03'],w:'24 dan 25 Des 2026, 3 Jan 2027',d:'Kuota 3.000 tiket per hari dan harus dibeli langsung di lokasi. Hanya tiket orang, kendaraan tetap bayar. Tidak berlaku untuk WNA.',to:'pintu3',tl:'Pintu 3',s:[['Kompas',KMP],['Tribun','https://travel.tribunnews.com/news/149838/mau-liburan-gratis-ke-tmii-catat-3-tanggal-spesial-promo-nataru-20262027']]},
 {n:'SUKARIA 2026–2027',a:'2026-12-24',b:'2027-01-05',w:'24 Des 2026 sampai 5 Jan 2027',d:'Program libur akhir tahun selama 13 hari: parade, workshop, seni budaya, dan musik di seluruh kawasan.',s:[['Antara',ANT],['Metapos',META]]},
 {n:'Tirta Cerita',weekly:d=>(d.w!==1||d.h)?['18:30']:[],w:'Selasa–Minggu dan libur, 18.30',d:'Pertunjukan air mancur dengan musik dan cahaya di Danau Arsipel. Gratis.',to:'fountain',s:[['TMII',HARGA]]},
 {n:'Tirta Menari',weekly:d=>(d.w>=6||d.h)?['10:00','13:00','16:00']:d.w===5?['14:00']:['13:00'],w:'Senin–Kamis 13.00, Jumat 14.00, akhir pekan dan libur 10.00, 13.00, 16.00',d:'Air mancur menari versi siang dengan musik daerah. Gratis. Jam ini dari halaman tiket TMII, sedangkan halaman air mancur hanya menyebut akhir pekan dan libur pukul 13.00.',to:'fountain',s:[['TMII',HARGA]]},
 {n:'Pertunjukan drone',weekly:d=>(d.w>=6||d.h)?['18:30']:[],w:'Sabtu, Minggu, dan libur, bersama Tirta Cerita 18.30',d:'240 drone membentuk gambar di atas Danau Arsipel selama Tirta Cerita.',to:'arsipel',s:[['TMII',HARGA]]},
 {n:'Festival Semarak Nusantara',a:'2026-12-26',b:'2026-12-26',w:'Sabtu, 26 Des 2026',d:'Bersama Pemprov DKI Jakarta, rangkaian menuju 5 Abad Jakarta. Kangen Band, Aviwkila, dan penampil lain. Panggungnya belum diumumkan.',s:[['Metapos',META],['Antara',ANT]]},
 {n:'Sorak-Sorai Festival',a:'2026-12-31',b:'2027-01-02',w:'31 Des 2026 sampai 2 Jan 2027',d:'NDX AKA, Guyon Waton, Wali, For Revenge, Kelompok Pemuja Koplo, Naykilla, Tipe-X, dan Siti Badriah. Ada kembang api di malam tahun baru. Jadwal per hari dan panggung belum diumumkan.',buy:TIX+'/id/tickets?type=sorak-sorai-fest-entrance',s:[['Metapos',META],['Antara',ANT]]},
 {n:'Purple Experience',a:'2026-12-24',b:'2027-01-05',tbd:1,w:'Selama SUKARIA, tanggal pasti belum diumumkan',d:'Danau Arsipel bernuansa ungu untuk menyambut kedatangan BTS di Indonesia.',to:'arsipel',s:[['Metapos',META]]},
 {n:'Santa Giving Time',a:'2026-12-24',b:'2027-01-05',tbd:1,w:'Selama SUKARIA, jam belum diumumkan',d:'Santa membagikan hadiah untuk anak-anak.',s:[['Metapos',META]]},
 {n:'Keroncong Orkestra Christmas Edition',a:'2026-12-24',b:'2027-01-05',tbd:1,w:'Selama SUKARIA, jam belum diumumkan',d:'Lagu Natal dalam aransemen keroncong dan orkestra.',s:[['Metapos',META]]},
 {n:'The Series of Glow in the Dark',a:'2026-12-24',b:'2027-01-05',tbd:1,w:'Selama SUKARIA, jam belum diumumkan',d:'Kecak dan Borneo Glow in the Dark, tari dengan efek cahaya dalam gelap.',s:[['Metapos',META],['Antara',ANT]]},
 {n:'Panggung budaya SUKARIA',a:'2026-12-24',b:'2027-01-05',tbd:1,w:'Selama SUKARIA, jam belum diumumkan',d:'Reog Ponorogo, Tari Piring, Tari Ratoe Jaroh, Rampag Bedug Banten, Sendratari Swargaloka, Tari Kecak, Sirkus Nusantara, Wall of Hopes, dan aneka workshop.',s:[['Antara',ANT]]}
];
const FNB=[['Pasar Nusantara','Sky World','foodcourt','Senin–Jumat 08.00–18.30, akhir pekan 07.00–20.00'],['Resto Bantimurung','Taman Burung','burung','Senin–Jumat 09.00–17.00, akhir pekan 08.00–18.00'],['Plaza Naung Teduh','Taman Burung','burung','Senin–Jumat 09.00–17.00, akhir pekan 08.00–18.00'],['Resto Bakau','Dunia Air Tawar','dat','Senin–Jumat 09.00–17.00, akhir pekan 08.00–18.00'],['Resto Bajo','Museum Komodo','komodo','Senin–Jumat 09.00–17.00, akhir pekan 08.00–18.00'],['Tentang Kopi','Community Center','community','Setiap hari 07.00–19.00'],['Anomali Coffee','Merchandise Store','f25','Setiap hari 08.00–20.00'],['Nusantarium','Stasiun tram mover','tram','Setiap hari 08.00–18.00'],['Kopi dibawahtangga','Stasiun A','sta','Setiap hari 07.00–20.00'],['Kuliner Danau Arsipel','Danau Arsipel','arsipel','Setiap hari 08.00–20.00'],['Kuliner Panggung Budaya','Panggung Budaya','panggung','Setiap hari 08.00–20.00'],['Kobain Coffee','Plaza Selatan','parkirselatan','Setiap hari 08.00–20.00'],['Kuliner Plaza Utara','Plaza Utara','parkirutara','Setiap hari 08.00–20.00'],['Kuliner Boulevard','Plaza Lokomotif','loko','Setiap hari 08.00–20.00'],['Food Truck','Mini Borobudur','borobudur','Setiap hari 08.00–20.00']];

// ruang yang dikosongkan dari pohon untuk animasi: [u,v,jari x,jari z,id kolam]
const SIAP=[[738,574,33,16],[684,570,20,26],[554,486,38,35],[660,590,12,16],[790,479,9,9,'sumsel'],[1379,301.5,7.5,7.5,'kepri'],[1173,453,7.5,7.5,'kaltim'],[1444,250,12,12,'gorontalo'],[1036,934,13,13],[553,712,14,12],[738,571,18,10],[754,359,14,8],[1228,340,9,9],[724,848,16,16],[664,789,36,13],[604,820,20,36],
 [1340,818,60,43],[1368,866,62,10],[1489,806,35,62],[1592,806,42,42],[1842,868,37,37],[1728,812,35,35],[1418,521,47,34],[1500,940,36,29],[525,862,50,35],[1163,826,43,43],[735,332,33,33],[1188,332,38,30],[1662,596,6,6],[1829,698,7,7],[1919,692,7,7],[1858,578,26,20],[1406,600,17,14],[1616,687,13,10],[1746,628,23,23],[508,790,30,24],[1507,646,22,22],[1250,331,16,16],[785,892,30,26],[1112,914,24,24],[318,662,18,18],[1728,448,48,10],[653,735,10,8],[391,842,18,27],[1332,562,24,34],[614,480,20,14],[1424,519,50,40],[1344,519,19,24],[1386,519,24,28],[1420,572,34,10],[804,582,16,16],[586,722,12,12],[934,906,30,30],[796,782,14,9],[1774,449,13,9],[1060,900,26,28],[1765,934,46,34],[1728,748,30,10],[1692,776,15,14],[742,604,17,10],[1804,882,15,13]];
