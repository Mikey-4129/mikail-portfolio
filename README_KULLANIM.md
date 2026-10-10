# 🌟 Mikail - Kişisel Mühendislik Web Portföyü & Canlı Admin CMS

Bu proje, **kadiryoldas.com** tasarım mimarisi ve yüksek mühendislik estetiği referans alınarak; **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** ve **Dinamik Veri Kalıcılığı (Persistent Storage)** ile özel olarak geliştirilmiştir.

Ziyaretçiler için son derece hızlı, modern ve pasif bir portföy olarak çalışırken; **yalnızca sizin erişebileceğiniz korumalı bir Admin Yönetim Modu** içerir.

---

## 🚀 Hızlı Başlangıç (Nasıl Çalıştırılır?)

1. Proje ana dizinindeki `baslat_portfoy.bat` dosyasına çift tıklayın.
2. Veya terminalden şu komutları çalıştırın:
   ```bash
   cd kisisel-portfoy
   npm run dev
   ```
3. Tarayıcınızda otomatik olarak **http://localhost:3000** açılacaktır.

---

## 🔐 Yönetici (Admin) Girişi & Canlı Düzenleme

Sitede bir yenilik yaptığınızda, yeni proje eklemek veya mevcut bilgileri güncellemek için admin moduna geçebilirsiniz:

### Giriş Yöntemleri:
1. **Sağ Üst / Alt Menüdeki Kilit Simgesine Tıklayın** (`🔒`)
2. **Klavye Kısayolu:** `Ctrl + Shift + A`
3. **CLI Terminal Üzerinden:** Terminali açın (`>_ Terminal` veya `Ctrl + K`), ardından `sudo admin` yazın.

* **Varsayılan Admin Şifresi / PIN:** `admin123`
*(Paneldeki 'Yedek & Şifre' sekmesinden istediğiniz zaman değiştirebilirsiniz).*

### 🛠️ Admin Panelinde Yapabilecekleriniz:
- **Profil & Hero:** İsim, unvan, hedef unvan, biyografi, iletişim bilgileri, CV dosya linki ve sosyal medya bağlantılarını anında güncelleme.
- **Projeler Yönetimi:** Tek tıkla yeni proje ekleme, var olanları düzenleme, silme, öne çıkarma (featured), detaylı mimari maddeleri belirleme.
- **Yetenekler Yönetimi:** Yeni donanım/yazılım yeteneği ekleme, kategori ve uzmanlık seviyesi ("Ana Uzmanlık", "İleri Düzey", vb.) seçme.
- **Deneyimler:** Yeni staj, bitirme projesi veya iş deneyimi ekleme, madde işaretleriyle başarıları düzenleme.
- **İstatistikler:** 4 ana KPI sayacını (GANO, Temel Odak, vb.) dilediğiniz gibi güncelleme.
- **Kalıcı Kayıt:** "Değişiklikleri Canlı Kaydet" butonuna bastığınız anda veriler sunucudaki `src/data/portfolio.json` dosyasına yazılır ve sayfa anında güncellenir.
- **Yedekleme:** Tek tıkla tüm portföy verinizi JSON olarak indirebilir veya geri yükleyebilirsiniz.

---

## 💻 Öne Çıkan Özellikler

- **Geliştirici CLI Terminali:** `help`, `skills`, `projects`, `contact`, `cv`, `sudo admin` komutlarını çalıştırabilen interaktif terminal.
- **İnteraktif IDE Kod Kartı:** Hero alanında mühendislik nesnesini syntax highlight ile canlı gösteren macOS pencereli kod kartı.
- **Teknik Detay Proje Modalları:** Ziyaretçiler bir projeye tıkladığında o projenin teknik mimarisini, formül/filtreleme adımlarını ve GitHub linklerini inceleyebilir.
- **Arka Plan Parçacık Animasyonu:** Hafif ve performans dostu teknolojik ızgara/parçacık canvas arka planı.
- **Karanlık / Aydınlık Mod:** Tek tıkla tema değişimi.
- **Özgeçmiş (CV) İndirme:** Doğrudan PDF indirme desteği.

---

## 🌐 Sürekli Aktif Olarak İnternette Yayınlama (Deploy)

Portföyünüzü tüm dünyadan erişilebilir 7/24 aktif bir site haline getirmek için ücretsiz ve çok hızlı 2 yöntem:

### Yöntem 1: Vercel (En Kolay & Ücretsiz)
1. GitHub hesabınızda yeni bir repo oluşturun ve bu projeyi yükleyin:
   ```bash
   git init
   git add .
   git commit -m "Ilk portfoy commit"
   git remote add origin https://github.com/KULLANICI_ADINIZ/portfoy.git
   git push -u origin main
   ```
2. [Vercel.com](https://vercel.com) adresine ücretsiz kaydolun, "Add New Project" diyerek reponuzu seçin ve "Deploy"a basın.
3. 1 dakika içinde `sizin-adiniz.vercel.app` şeklinde veya kendi `.com` alan adınızla canlıya geçecektir!

### Yöntem 2: Render / Railway / Netlify
Node.js ve Next.js'i destekleyen herhangi bir platformda sıfır maliyetle çalıştırabilirsiniz.
