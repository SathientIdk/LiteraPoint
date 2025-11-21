// SISTEM BADGE

const badge = [
    {
        gambar: "./foto/bronze.jpeg",
        judul: "Bronze Milestone",
        poin: 1000
    },
    {
        gambar: "./foto/silver.jpeg",
        judul: "Silver Breakthrough",
        poin: 5000
    },
    {
        gambar: "./foto/gold.jpeg",
        judul: "Gold Mastery",
        poin: 10000
    },
    {
        gambar: "./foto/diamond.jpeg",
        judul: "Diamond Legend",
        poin: 20000
    }
];

function renderBadgeList() {
    const badgeListEl = document.getElementById('badgeList');
    const userPoin = parseInt(localStorage.getItem('poin')) || 0;

    const unlocked = badge.filter(b => userPoin >= b.poin);
    
    if (unlocked.length === 0) {
    badgeListEl.innerHTML = '<p class="col-span-full text-center text-gray-500">Belum ada badge.</p>';
    return;
    }

    badgeListEl.innerHTML = unlocked.map(item => `
    <div class="flex flex-col items-center space-y-2 bg-gray-50 rounded-lg p-3 border">
        <img 
        src="${item.gambar}" 
        alt="${item.judul}"
        class="w-full h-full object-cover"
        />
        <span class="text-sm font-medium text-gray-700 text-center">${item.judul}</span>
    </div>
    `).join('');
}

const modal = document.getElementById('badgeModal');
const btnClose = document.getElementById('closeModal');

function openBadge() {
    renderBadgeList();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
};

btnClose.addEventListener('click', () => {
    modal.classList.add('hidden');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
    modal.classList.add('hidden');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    modal.classList.add('hidden');
    }
});

// END

// SISTEM POIN

function increasePoin() {
    let poin = parseInt(localStorage.getItem('poin')) || 0;
    poin += 500;
    localStorage.setItem('poin', poin.toString());
}

function getPoin() {
    let poin = parseInt(localStorage.getItem('poin')) || 0;
    document.getElementById('poin').innerText = "Poin ku: " + poin;
}

getPoin();

// END

// SISTEM RENDER BUKU

const buku = [
    {
        banner: "./bg/3.png",
        foto: "./foto/menyelami_budaya_tuban.jpeg",
        judul: "Menyelami Budaya Kota Tuban: Tradisi, Seni, dan Kehidupan Masyarakat",
        konten: "Kota Tuban, yang terletak di pesisir utara Jawa Timur, merupakan salah satu kota yang memiliki kekayaan budaya sangat beragam dan penuh keunikan. Sebagai kota maritim dengan sejarah panjang, Tuban telah menjadi tempat bertemunya berbagai pengaruh budaya sejak masa kerajaan-kerajaan kuno. Buku ini mengajak pembaca memahami lebih dalam mengenai identitas budaya Tuban melalui penelusuran sejarah, tradisi, kesenian, hingga kehidupan sosial masyarakat yang membentuk karakter khas kota ini. Sebagai pelabuhan penting sejak era Majapahit, Tuban berkembang menjadi pusat perdagangan dan kebudayaan yang turut memberi kontribusi besar terhadap perkembangan peradaban pesisir Jawa.\n\nSalah satu aspek yang paling menonjol dari budaya Tuban adalah tradisi-tradisi lokal yang masih dijalankan oleh masyarakat hingga saat ini. Rebo Wekasan, misalnya, merupakan ritual adat yang dilakukan menjelang akhir bulan Safar dalam penanggalan Jawa untuk memohon keselamatan dan membersihkan diri secara spiritual maupun fisik. Upacara ini dilakukan melalui berbagai kegiatan mulai dari doa bersama, penyajian makanan tradisional, hingga ritual pembersihan lingkungan. Tradisi ini memperlihatkan bagaimana masyarakat Tuban tetap memegang kuat nilai-nilai spiritual yang diwariskan dari generasi terdahulu.\n\nSelain tradisi adat, kerajinan tangan juga menjadi bagian penting dari budaya Tuban. Batik Tuban atau yang dikenal sebagai batik gedog masih dikerjakan melalui proses tradisional menggunakan alat tenun bukan mesin. Motifnya dipengaruhi oleh flora, fauna, dan kehidupan keseharian masyarakat pesisir, sehingga menghasilkan karya seni yang memiliki karakter kuat dan berbeda dari batik daerah lain. Keunikan batik gedog bukan hanya terletak pada motifnya, tetapi juga pada proses pembuatannya yang membutuhkan ketelatenan dan keterampilan tinggi, sehingga menjadi simbol kegigihan dan kreativitas masyarakat Tuban.\n\nDi bidang kesenian, Tuban memiliki berbagai seni pertunjukan yang masih dilestarikan hingga kini. Tari Tayub yang sering ditampilkan dalam acara adat dan hajatan menjadi bagian penting dari ritual sosial masyarakat. Kesenian jaranan dengan unsur magisnya juga menunjukkan kekayaan ekspresi budaya yang melekat kuat di kehidupan masyarakat pedesaan Tuban. Seni-seni ini tidak hanya menjadi media hiburan rakyat, tetapi juga sarana memperkuat hubungan sosial dan menjaga tradisi agar tetap hidup di tengah perkembangan zaman.\n\nKehidupan sehari-hari masyarakat Tuban pun tidak lepas dari nilai-nilai budaya yang dijunjung tinggi. Sikap gotong royong, penghormatan terhadap sesama, serta rasa kekeluargaan tercermin dalam banyak aspek kehidupan, mulai dari kegiatan masyarakat desa hingga acara komunal di tingkat kota. Kuliner khas Tuban turut mencerminkan identitas lokal yang kuat. Hidangan seperti lepet, sate kerang, dan nasi gandul menjadi penanda kekayaan rasa yang terbentuk dari perpaduan budaya pesisir dan pedalaman. Setiap makanan memiliki cerita tersendiri mengenai sejarah, cara pembuatan, dan nilai kebersamaan yang menyertainya.\n\nBerbagai festival budaya yang diselenggarakan setiap tahun, seperti Festival Bahari dan Karnaval Budaya Tuban, memperkuat identitas kota ini sebagai pusat budaya pesisir. Festival tersebut tidak hanya menjadi sarana hiburan, tetapi juga media edukasi dan pelestarian budaya bagi generasi muda. Melalui kegiatan ini, masyarakat Tuban berupaya menjaga warisan tradisi agar tetap dikenal dan dicintai di tengah arus modernisasi yang semakin kuat."
    },
    {
        banner: "./bg/2.png",
        foto: "./foto/cita_rasa_jatim.jpeg",
        judul: "Cita Rasa Jawa Timur: Menyelami Kuliner dan Tradisi Kuliner Lokal",
        konten: "Jawa Timur tidak hanya dikenal sebagai provinsi dengan keindahan alam dan kekayaan budaya, tetapi juga sebagai salah satu pusat kuliner Nusantara yang sangat beragam. Kekayaan rasa dalam setiap hidangan mencerminkan identitas masyarakatnya yang tegas, kreatif, dan penuh semangat. Buku ini mengajak pembaca untuk menyelami cita rasa kuliner Jawa Timur melalui berbagai makanan khas dari pesisir hingga pedalaman, sekaligus memahami nilai-nilai budaya yang hidup di balik setiap hidangan.\n\nWilayah pesisir seperti Surabaya, Sidoarjo, Gresik, hingga Madura dikenal dengan hidangan berbahan dasar hasil laut. Sate Madura dengan bumbu kacangnya yang khas telah mendunia sebagai salah satu ikon kuliner Indonesia. Olahan seafood seperti cumi hitam, ikan bakar bumbu pesisir, dan lontong kupang Surabaya menunjukkan bagaimana masyarakat pesisir memanfaatkan kekayaan laut sebagai sumber pangan utama. Selain rasanya yang kuat dan segar, cara memasak ala pesisir menghadirkan karakter yang lugas dan berani dalam penggunaan bumbu.\n\nSementara itu, daerah pedalaman Jawa Timur menawarkan kuliner dengan racikan rempah yang lebih kompleks. Rawon, misalnya, menjadi hidangan khas yang sangat identik dengan provinsi ini. Kuah hitam yang berasal dari kluwak memberikan cita rasa mendalam dan aroma khas yang tidak ditemukan di daerah lain. Pecel Madiun dengan bumbu kacangnya yang lembut, rujak cingur Surabaya dengan perpaduan petis yang khas, serta nasi tempong Banyuwangi yang pedas dan segar, menunjukkan keragaman rasa yang muncul dari perbedaan bahan lokal dan tradisi memasak turun-temurun. Setiap hidangan membawa cerita tersendiri tentang kearifan lokal dalam memanfaatkan bahan-bahan dari alam sekitar.\n\nSelain makanan utama, Jawa Timur juga kaya dengan jajanan tradisional yang menjadi bagian penting dari budaya masyarakat. Klepon dengan gula merah cair di dalamnya, lupis dengan taburan kelapa dan gula merah, serta berbagai jenis jenang dan kue basah menjadi bukti bahwa kuliner manis juga memiliki tempat istimewa di hati masyarakat. Banyak dari jajanan ini dibuat menggunakan resep tradisional yang diwariskan dari generasi ke generasi dan biasanya disajikan dalam acara-acara tertentu, seperti syukuran, selametan, atau kegiatan adat desa.\n\nKuliner Jawa Timur bukan hanya tentang rasa, tetapi juga tentang nilai budaya yang terkandung di dalamnya. Banyak hidangan khas yang disajikan pada acara penting seperti pernikahan, upacara panen, hingga ritual keagamaan. Nasi tumpeng, misalnya, sering hadir sebagai simbol rasa syukur. Begitu pula dengan aneka jajanan pasar yang menjadi pelengkap dalam tradisi kenduri. Makanan bukan sekadar kebutuhan fisik, melainkan juga simbol komunikasi sosial, kebersamaan, dan penghormatan terhadap tradisi leluhur.\n\nDalam perkembangan zaman modern, kuliner tradisional menghadapi tantangan akibat perubahan gaya hidup dan maraknya makanan cepat saji. Buku ini menekankan pentingnya melestarikan hidangan tradisional agar tidak hilang tertelan modernisasi. Pelestarian ini tidak hanya dilakukan melalui dokumentasi resep, tetapi juga melalui pemahaman mendalam terhadap asal-usul makanan, penggunaan bahan baku lokal, dan teknik penyajian autentik yang telah menjadi ciri khas masyarakat Jawa Timur. Upaya ini menjadi bentuk penghargaan terhadap warisan budaya yang telah hidup ratusan tahun."
    },
    {
        banner: "./bg/6.png",
        foto: "./foto/jejak_sejarah_jatim.jpeg",
        judul: "Jejak Sejarah Jawa Timur: Dari Kerajaan Kuno hingga Era Modern",
        konten: "Jawa Timur merupakan salah satu wilayah di Indonesia yang memiliki perjalanan sejarah panjang dan penuh dinamika. Jejak sejarah ini tidak hanya membentuk identitas sosial dan budaya masyarakatnya, tetapi juga memberikan pengaruh besar terhadap perkembangan politik dan kemajuan Nusantara. Buku ini mengajak pembaca menelusuri rangkaian peristiwa penting mulai dari era kerajaan kuno yang berjaya, masa kolonial yang penuh pergolakan, hingga perkembangan zaman modern yang menjadikan Jawa Timur sebagai salah satu provinsi paling berpengaruh di Indonesia.\n\nSejak abad ke-13, Jawa Timur telah menjadi pusat pemerintahan dan kebudayaan berkat hadirnya Kerajaan Majapahit. Kerajaan besar yang berpusat di Trowulan ini dikenal sebagai salah satu kerajaan paling berpengaruh dalam sejarah Asia Tenggara. Di bawah pemerintahan raja-raja besar seperti Raja Hayam Wuruk dan Mahapatih Gajah Mada, Majapahit mencapai masa kejayaan yang ditandai dengan persatuan wilayah Nusantara, perkembangan seni-sastra, serta kemajuan sistem pemerintahan. Sisa-sisa kejayaan Majapahit yang kini dapat ditemui berupa candi, gapura, dan artefak sejarah di Trowulan menjadi bukti bahwa Jawa Timur pernah menjadi pusat peradaban besar yang menghubungkan banyak kebudayaan.\n\nKota-kota pesisir seperti Tuban, Gresik, dan Surabaya juga memainkan peran penting dalam perdagangan internasional. Pelabuhan-pelabuhan ini menjadi tempat bertemunya para pedagang dari Cina, India, Persia, dan Arab yang membawa komoditas sekaligus mempengaruhi perkembangan budaya dan agama di wilayah pesisir. Perdagangan rempah-rempah, hasil bumi, serta kerajinan lokal turut meningkatkan interaksi budaya, sehingga masyarakat Jawa Timur tumbuh sebagai komunitas yang terbuka, kosmopolitan, namun tetap memegang teguh identitas lokal. Surabaya bahkan berkembang menjadi salah satu kota pelabuhan terpenting di Jawa, yang hingga kini tetap menjadi pusat perekonomian nasional.\n\nMemasuki era kolonial Belanda, Jawa Timur mengalami perubahan besar dalam berbagai bidang, termasuk administrasi pemerintahan, sistem pendidikan, dan pembangunan infrastruktur. Jalur kereta api, pelabuhan modern, hingga pusat industri dibangun sebagai bagian dari kepentingan kolonial. Meskipun demikian, masyarakat Jawa Timur tetap mempertahankan nilai-nilai lokal melalui tradisi, kesenian, dan sistem pertanian seperti tegalan dan irigasi tradisional. Masa kolonial juga melahirkan banyak tokoh lokal yang menjadi simbol perjuangan rakyat, termasuk pahlawan-pahlawan yang berperan dalam perlawanan terhadap penjajah. Semangat heroik tersebut berpuncak dalam berbagai peristiwa penting, termasuk kontribusi Surabaya dalam perjuangan kemerdekaan yang kemudian menjadikannya dikenal sebagai Kota Pahlawan.\n\nMemasuki era modern, Jawa Timur berkembang menjadi provinsi yang dinamis dengan kekuatan ekonomi, pendidikan, dan industri yang terus berkembang pesat. Surabaya tumbuh menjadi pusat metropolitan yang memadukan kemajuan teknologi dengan nilai historisnya, sementara kota-kota seperti Malang, Kediri, dan Banyuwangi menjadi contoh sukses perkembangan daerah berbasis pendidikan, budaya, dan pariwisata. Walaupun modernisasi berlangsung cepat, masyarakat Jawa Timur tetap menjaga warisan sejarah melalui pelestarian cagar budaya, museum, serta tradisi lokal yang diwariskan turun-temurun."
    },
    {
        banner: "./bg/4.png",
        foto: "./foto/mengenal_budaya_jatim.jpeg",
        judul: "Mengenal Budaya Jawa Timur: Tradisi, Seni, dan Kehidupan Masyarakat",
        konten: "Jawa Timur merupakan salah satu provinsi di Indonesia yang memiliki kekayaan budaya sangat beragam, mencakup adat istiadat, seni, bahasa, hingga pola kehidupan masyarakat yang telah diwariskan dari generasi ke generasi. Keanekaragaman ini muncul dari kondisi geografis dan historis Jawa Timur yang terbentang dari wilayah pesisir, pegunungan, hingga pedesaan, masing-masing dengan keunikan dan karakter masyarakatnya sendiri. Buku ini mengajak pembaca untuk memahami bagaimana budaya Jawa Timur terbentuk, hidup, dan berkembang dalam keseharian masyarakat, sekaligus menjadi identitas kuat yang membedakan daerah ini dari wilayah lain di Nusantara.\n\nSalah satu aspek yang menonjol dari budaya Jawa Timur adalah kesenian tradisionalnya yang kaya dan penuh makna. Tari Remo, misalnya, dikenal sebagai tarian penyambutan yang menggambarkan keluwesan, keberanian, dan sikap tegas masyarakat Jawa Timur. Reog Ponorogo menjadi ikon budaya yang paling terkenal, menampilkan kekuatan simbolik melalui topeng dadak merak dan iringan musik gamelan khas. Selain itu, seni Tayub dan Jaranan yang hidup di berbagai daerah menunjukkan bahwa seni pertunjukan bukan hanya sekadar hiburan, melainkan juga media untuk menyampaikan nilai moral, penghormatan, serta kebersamaan dalam kehidupan sosial.\n\nKeragaman budaya juga tercermin pada seni batik Jawa Timur yang memiliki ciri khas berbeda di setiap daerah. Motif pesisir seperti yang berasal dari Tuban dan Madura cenderung menggunakan warna cerah dengan garis tegas, mencerminkan karakter masyarakat pesisir yang dinamis dan terbuka terhadap pengaruh luar. Sementara motif pedalaman dari daerah seperti Banyuwangi dan Malang lebih menonjolkan bentuk simbolik dan filosofi mendalam. Perpaduan warna, pola, dan teknik inilah yang menjadikan batik Jawa Timur tidak hanya sebagai karya seni, tetapi juga sebagai bentuk ekspresi identitas dan pandangan hidup masyarakatnya.\n\nTradisi masyarakat Jawa Timur juga terlihat melalui berbagai upacara adat yang masih dilestarikan hingga kini. Upacara pernikahan adat Jawa Timur tetap memegang nilai kesopanan, penghormatan kepada orang tua, serta simbol-simbol harapan akan kehidupan keluarga yang harmonis. Di wilayah pedesaan, tradisi panen seperti selametan atau bersih desa menjadi bentuk syukur kepada Tuhan dan penghormatan terhadap alam. Keunikan budaya daerah tertentu juga memperkaya identitas Jawa Timur, seperti Suku Osing di Banyuwangi yang mempertahankan bahasa, tarian, serta tradisi Hindu-Jawa, atau masyarakat Madura yang dikenal dengan karapan sapinya yang penuh energi dan semangat kompetisi.\n\nTidak dapat dilepaskan dari budaya Jawa Timur adalah warisan kulinernya yang terkenal di seluruh Indonesia. Makanan seperti rawon dengan kuah hitam khas kluwaknya, rujak cingur dengan perpaduan sayur dan bumbu petis, sate madura yang menjadi favorit nasional, hingga pecel Madiun yang sederhana namun kaya rasa, semua mencerminkan kreativitas masyarakat dalam memanfaatkan bahan-bahan lokal. Kuliner ini bukan hanya memenuhi kebutuhan konsumsi, tetapi juga menjadi bagian dari tradisi keluarga, acara adat, serta identitas daerah."
    },
    {
        banner: "./bg/3.png",
        foto: "./foto/menjelajahi_jatim.jpeg",
        judul: "Menjelajahi Jawa Timur: Pesona Alam, Budaya, dan Pariwisata",
        konten: "Jawa Timur merupakan salah satu provinsi di Indonesia yang kaya akan keindahan alam, keragaman budaya, serta jejak sejarah yang telah membentuk karakter masyarakatnya hingga saat ini. Dengan wilayah yang luas dan kondisi geografis yang beragam, Jawa Timur menghadirkan berbagai destinasi wisata yang mampu memenuhi kebutuhan wisatawan dari berbagai kalangan, baik pecinta alam, penikmat budaya, maupun pencari pengalaman edukatif. Buku ini mengajak pembaca untuk mengenal lebih dekat setiap sudut Jawa Timur melalui rangkaian penjelasan mengenai tempat-tempat wisata yang ikonik, tradisi yang tetap lestari, serta nilai sejarah yang menjadi identitas daerah.\n\nDi wilayah pegunungan, Jawa Timur memiliki sejumlah destinasi terkenal yang menjadi magnet wisatawan, baik lokal maupun mancanegara. Gunung Bromo dengan lautan pasirnya, Gunung Semeru sebagai puncak tertinggi di Pulau Jawa, serta Kawah Ijen yang terkenal dengan fenomena api birunya, merupakan contoh keindahan alam spektakuler yang tidak hanya memukau mata, tetapi juga memberikan pengalaman petualangan yang tak terlupakan. Selain itu, hamparan savana, tebing vulkanik, serta panorama matahari terbit di kawasan ini menjadi daya tarik utama bagi para pecinta fotografi dan penjelajah alam.\n\nTidak hanya pegunungan, wilayah pesisir Jawa Timur juga menyimpan pesona yang luar biasa. Pantai-pantai di pesisir selatan seperti di Malang dan Banyuwangi menawarkan ombak besar, pasir putih, serta panorama laut yang masih alami. Sementara itu, kawasan utara seperti Tuban menghadirkan pantai yang lebih tenang dan sarat dengan budaya pesisir. Wisata bahari seperti snorkeling, selam, dan jelajah pulau menjadi kegiatan favorit yang memungkinkan pengunjung menikmati kekayaan biota laut. Berbagai festival yang digelar di kawasan pesisir turut menambah daya tarik, memperkenalkan tradisi maritim dan kehidupan masyarakat nelayan kepada wisatawan.\n\nDari aspek budaya dan sejarah, Jawa Timur juga memiliki banyak kota dengan nilai historis tinggi. Surabaya, sebagai kota pahlawan, menyimpan monumen, museum, dan situs perjuangan yang menggambarkan semangat kemerdekaan bangsa Indonesia. Tuban dan Mojokerto memiliki bangunan-bangunan cagar budaya serta peninggalan kerajaan masa lalu yang memperlihatkan perkembangan sejarah di tanah Jawa. Melalui kunjungan ke museum, situs arkeologi, dan kawasan kota tua, pengunjung dapat memahami perjalanan panjang yang telah membentuk karakter masyarakat Jawa Timur yang ramah, tegas, dan berpegang pada nilai-nilai tradisi.\n\nRagam festival budaya yang diselenggarakan di berbagai daerah juga menjadi bukti bahwa Jawa Timur merupakan pusat kreativitas dan pelestarian seni tradisional. Reog Ponorogo yang gagah, Karnaval Budaya Tuban yang meriah, serta Festival Gandrung Banyuwangi yang memukau menjadi wujud kebanggaan masyarakat terhadap warisan leluhur. Melalui pertunjukan seni dan perayaan budaya tersebut, wisatawan diperkenalkan pada filosofi dan kearifan lokal yang diwariskan turun-temurun.\n\nBuku ini menegaskan bahwa pariwisata Jawa Timur bukan hanya tentang menikmati pemandangan indah, melainkan juga memahami nilai budaya, sejarah, dan kehidupan masyarakat yang terus berkembang. Alam yang menawan, budaya yang berwarna, serta edukasi yang menyenangkan berpadu menjadi pengalaman wisata yang  mengesankan"
    },
];

function renderDaftarBuku(bukuList) { 
    if (!bukuList || bukuList.length === 0) {
        return `<p class="text-gray-500">Belum ada buku tersedia.</p>`;
    }

    return `
    <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        ${bukuList.map((b, index) => `
        <div class="bg-white/60 rounded-lg shadow-md overflow-hidden border border-gray-200 cursor-pointer transform hover:scale-105 transition"
                onclick="window.location.hash='#book/${index}'">
            <img 
            src="${b.foto}" 
            alt="${b.judul}" 
            class="w-full h-48 object-contain"
            />
            <div class="p-4">
            <h3 class="font-bold text-lg text-gray-800">${b.judul}</h3>
            </div>
        </div>
        `).join('')}
    </div>
    `;
}

function renderDetailBuku(index) {
    const book = buku[index];
    if (!book) {
    return `
        <div class="text-center py-10">
        <h2 class="text-2xl text-gray-700">Buku tidak ditemukan</h2>
        <a href="#home" class="text-blue-600 mt-4 inline-block">← Kembali ke Beranda</a>
        </div>
    `;
    }

    return `
    <div class="bg-white p-12 rounded-xl">
        <div class="w-full h-64 md:h-80 overflow-hidden rounded-lg mb-6 bg">
            <img 
            src="${book.banner}" 
            alt="Banner ${book.judul}"
            class="w-full h-full object-cover"
            />
        </div>

        <div class="flex flex-col md:flex-row items-start gap-6 mb-6">
            <img 
            src="${book.foto}" 
            alt="${book.judul}"
            class="w-24 h-24 md:w-32 md:h-32 object-contain rounded-lg shadow"
            />
            <div>
            <h1 class="text-2xl font-bold text-gray-800">${book.judul}</h1>
            </div>
        </div>

        <div class="prose max-w-none text-gray-700 text-xl">
            <p class="whitespace-pre-line">${book.konten}</p>
        </div>

        <div class="mt-6">
            <a href="#home" onclick="increasePoin(); getPoin();" class="text-blue-600 font-medium inline-flex items-center">
            ← Klaim Poin & Kembali ke Beranda
            </a>
        </div>
    </div>
    `;
}

// END

// SISTEM RENDER PAGE (DOM)

const pages = {
    home: `
    <div class="text-center">
        <h1 class="text-[60px] font-bold text-white drop-shadow-[0_0_6px_rgba(0,0,0,0.9)]">Selamat Datang di LiteraPoint</h1>
        <p class="mt-4 text-white font-bold drop-shadow-[0_0_6px_rgba(0,0,0,0.9)]">Temukan ribuan buku favoritmu di sini.</p>
    </div>
    ${renderDaftarBuku(buku)}
    `,
    about: `
    <div class="bg-white p-12 rounded-xl">
        <h2 class="text-2xl font-bold text-gray-800 mb-4">Tentang Kami</h2>
        <p class="text-gray-600">LiteraPoint adalah situs digital untuk membaca buku.</p>
        <p class="text-gray-600">Dikembangkan oleh Malvino J & Razaan Zuhal Aliyya Naziih.</p>
    </div>
    `,
    notFound: `
    <div class="bg-white p-12 rounded-xl">
        <h1>404 - Halaman Tidak Ditemukan</h1>
        <p>Maaf, halaman yang Anda cari tidak ada.</p>
    </div>
    `
};

function renderPage(pageKey) {
    const app = document.getElementById('app');
    const hash = pageKey.startsWith('#') ? pageKey.substring(1) : pageKey;
    
    if (hash.startsWith('book/')) {
    const index = parseInt(hash.split('/')[1], 10);
    if (isNaN(index) || index < 0 || index >= buku.length) {
        app.innerHTML = pages.notFound;
    } else {
        app.innerHTML = renderDetailBuku(index);
    }
    return;
    }

    if (pages[pageKey]) {
    app.innerHTML = pages[pageKey];
    } else {
    app.innerHTML = pages.notFound;
    }
}

function getCurrentPage() {
    return window.location.hash.substring(1) || 'home';
}

window.addEventListener('hashchange', () => {
    renderPage(getCurrentPage());
});

renderPage(getCurrentPage());

// END