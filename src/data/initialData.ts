export interface Profile {
  name: string;
  initials: string;
  title: string;
  targetRole: string;
  heroBadge: string;
  graduationInfo: string;
  location: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  phone?: string;
  cvUrl: string;
  verifiedBadge: string;
  quote: string;
  aboutPhilosophy: string;
  aboutDetails: string[];
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  subtext?: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  category: string;
  iconName: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "Gömülü Donanım & Aviyonik" | "Sistem & Kontrol" | "CAD / CAM & FEA Analiz" | "Haberleşme & Yazılım";
  level: "Ana Uzmanlık" | "İleri Düzey" | "Uygulamalı" | "Sertifikalı";
  description: string;
  icon: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Aviyonik & Gömülü" | "Robotik & Otonom" | "IoT & Savunma" | "FEA & Analiz" | "Yazılım";
  summary: string;
  description: string;
  featured: boolean;
  metrics: string;
  tools: string[];
  githubUrl: string;
  liveUrl?: string;
  reportUrl?: string;
  architectureDetails: string[];
  image?: string;
  gallery?: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: "İş Deneyimi" | "Staj" | "Bitirme Projesi" | "Takım / TEKNOFEST";
  location: string;
  description: string;
  highlights: string[];
  skills: string[];
  image?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  period: string;
  gpa: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verificationNo?: string;
  badge?: string;
}

export interface PortfolioData {
  profile: Profile;
  stats: StatItem[];
  highlights: HighlightItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  adminPin: string;
}

export const initialPortfolioData: PortfolioData = {
  profile: {
    name: "MİKAİL GÜNER",
    initials: "MG",
    title: "Mekatronik Mühendisi | Sistem Mühendisliği, Gömülü Donanım & Aviyonik",
    targetRole: "Gömülü Donanım, Aviyonik & Sistem Mühendisi",
    heroBadge: "Yeni Mezun Mekatronik Mühendisi • Savunma Sanayii & Aviyonik Açık Pozisyonlar",
    graduationInfo: "Erciyes Üniversitesi • 2026 Mezuniyet Aşaması",
    location: "Kocaeli, Türkiye (Kocaeli, İstanbul, Ankara & Savunma Sanayii Fırsatlarına Açık)",
    bio: "Erciyes Üniversitesi Mekatronik Mühendisliği mezuniyet aşamasında; gömülü sistemler, çok katmanlı PCB tasarımı, sensör füzyonu, mekanik modelleme alanlarında deneyimli mühendis adayıyım. TEKNOFEST Yüksek İrtifa Roket Aviyonikleri (VoltaROKET), çift işlemci mimarili otonom robotik sistemler (MTU-2), 5 bölgeli piezo/IR sensör füzyonlu IoT taktik doğrulama platformları ve ANSYS FEA yapısal/modal dinamik analizlerinde deneyim sahibiyim.",
    email: "mikailgn92@gmail.com",
    github: "https://github.com/Mikey-4129",
    linkedin: "https://www.linkedin.com/in/mikail-gnr",
    phone: "+90 554 822 45 35",
    cvUrl: "/Mikail_CV.pdf",
    verifiedBadge: "Erciyes Üniv. Mekatronik Mühendisi (CSWA Sertifikalı)",
    quote: "Savunma ve aviyonik sistemlerde güvenilirlik; çok katmanlı EMI izole PCB donanımı, hataya dayanıklı FSM sensör füzyonu ve sıkı mekanik simülasyonun kesişimidir.",
    aboutPhilosophy: "Yüksek hızlı haberleşme protokolleri (I2C, SPI, UART, WebSockets) ve çevresel titreşim/şok gereksinimleri prensiplerini benimseyerek savunma sanayiinde etkili, yüksek performanslı sistem mühendisliği çözümleri üretmeyi hedeflemekteyim.",
    aboutDetails: [
      "TEKNOFEST Roket Yarışması Yüksek İrtifa kategorisinde (VoltaROKET) ROKETSAN standartlarında aviyonik uçuş kontrol kartı PCB tasarımı ve telemetri mimarisi geliştirdim.",
      "Çift işlemcili (RP2040 + Raspberry Pi Zero 2 W) modüler dört ayaklı mobil robot (MTU-2) mimarisini, Altium Designer ile tasarladığım izole güç kartıyla hayata geçirdim.",
      "Erciyes Üniversitesi Mekatronik Tasarım Bitirme Projemde askeri/taktik eğitimler için 38 kHz optik ve 5 bölgeli piezo sensör füzyonlu (FSM) IoT platformunu uçtan uca (ESP32, Node.js, React 19) inşa ettim.",
      "ANSYS Workbench ile kirlenmiş santrifüj fan kanatçıklarının statik gerilme dağılımlarını, modal frekans kaymalarını ve rezonans risklerini inceleyip raporladım."
    ]
  },
  stats: [
    { id: "stat-1", label: "CAD / CAM Sertifikası", value: "CSWA", subtext: "Dassault Systèmes / TEKYAZ" },
    { id: "stat-2", label: "Aviyonik & Donanım", value: "Altium & STM32", subtext: "Çok Katmanlı & EMI İzole" },
    { id: "stat-3", label: "Yapısal & FEA Analiz", value: "ANSYS & Modal", subtext: "Statik & Titreşim Testleri" },
    { id: "stat-4", label: "Hedef Sektör", value: "Savunma Sanayii", subtext: "Aviyonik & Sistem Mühendisliği" }
  ],
  highlights: [
    {
      id: "hl-1",
      title: "TEKNOFEST Yüksek İrtifa Roket Aviyonikleri (VoltaROKET - Altium & STM32)",
      category: "Aviyonik & Gömülü",
      iconName: "Cpu"
    },
    {
      id: "hl-2",
      title: "Çift İşlemcili Dört Ayaklı Mobil Robot (MTU-2 - RP2040 & RPi Zero 2 W)",
      category: "Robotik & Otonom",
      iconName: "Bot"
    },
    {
      id: "hl-3",
      title: "IR & Piezo Sensör Füzyonlu IoT Taktik Platform (Bitirme Tezi - ESP32 & React 19)",
      category: "IoT & Savunma",
      iconName: "Factory"
    }
  ],
  skills: [
    {
      id: "sk-1",
      name: "Altium Designer & Çok Katmanlı PCB",
      category: "Gömülü Donanım & Aviyonik",
      level: "Ana Uzmanlık",
      description: "Çok katmanlı aviyonik PCB tasarımı, güç ve sinyal izolasyonu, EMI/EMC koruması, telemetri altyapısı ve komponent kütüphane yönetimi.",
      icon: "CircuitBoard",
      tags: ["Altium Designer", "Çok Katmanlı PCB", "EMI Koruması", "Güç İzolasyonu", "Optokuplör"]
    },
    {
      id: "sk-2",
      name: "STM32, RP2040 & ESP32 Gömülü Mimari",
      category: "Gömülü Donanım & Aviyonik",
      level: "Ana Uzmanlık",
      description: "STM32 C/C++, Raspberry Pi Pico 2 (RP2040), ESP32, Bare-metal & HAL sürücüleri, Timer/PWM, DMA ve donanımsal kesmeler (Interrupt).",
      icon: "Cpu",
      tags: ["STM32", "RP2040", "ESP32", "C / C++", "HAL", "DMA"]
    },
    {
      id: "sk-3",
      name: "Sistem Mühendisliği & Sensör Füzyonu",
      category: "Sistem & Kontrol",
      level: "Ana Uzmanlık",
      description: "Sistem Mimarisi Tasarımı, Alt Sistem Arayüz Kontrolü (ICD), Sonlu Durum Makinesi (FSM) ile sensör füzyonu, test & doğrulama ve kök neden arıza teşhisi.",
      icon: "Layers",
      tags: ["Sistem Mimarisi", "ICD", "Sensör Füzyonu (FSM)", "Doğrulama", "Arıza Teşhisi"]
    },
    {
      id: "sk-4",
      name: "Haberleşme & Protokoller",
      category: "Haberleşme & Yazılım",
      level: "Ana Uzmanlık",
      description: "Yüksek hızlı donanım haberleşmesi: SPI, I2C, UART; ağ ve bulut protokolleri: WebSockets (RFC 6455); 38 kHz optik/RF taşıyıcı modülasyonu.",
      icon: "Radio",
      tags: ["SPI", "I2C", "UART", "WebSockets", "38 kHz Modülasyon", "Telemetri"]
    },
    {
      id: "sk-5",
      name: "SolidWorks (CSWA Sertifikalı) & Siemens NX",
      category: "CAD / CAM & FEA Analiz",
      level: "Sertifikalı",
      description: "Dassault Systèmes CSWA lisanslı parametrik mekanik tasarım, montaj modelleme, Siemens NX CAD ve Siemens NX CAM (Takım Yolu & CNC G-Kodu).",
      icon: "Compass",
      tags: ["SolidWorks CSWA", "Siemens NX CAD", "Siemens NX CAM", "CNC Takım Yolu", "DIN 6935"]
    },
    {
      id: "sk-6",
      name: "ANSYS Workbench (FEA & Titreşim Analizi)",
      category: "CAD / CAM & FEA Analiz",
      level: "İleri Düzey",
      description: "Static Structural, modal & titreşim analizi, ağ (mesh) optimizasyonu, eşdeğer von Mises gerilmeleri ve rezonans risk raporlaması.",
      icon: "Sliders",
      tags: ["ANSYS Workbench", "FEA", "Static Structural", "Modal Analiz", "Mesh Optimizasyonu"]
    },
    {
      id: "sk-7",
      name: "Siemens TIA Portal v16 & PLC Otomasyon",
      category: "Haberleşme & Yazılım",
      level: "İleri Düzey",
      description: "S7-1500, S7-1200, ET 200S dağıtılmış G/Ç, S7-PLCSIM simülasyonu, Ladder ve SCL dilleri, endüstriyel pano ve saha arıza teşhisi.",
      icon: "Factory",
      tags: ["TIA Portal v16", "S7-1500", "S7-1200", "ET 200S", "S7-PLCSIM", "SCL"]
    },
    {
      id: "sk-8",
      name: "Python, C/C++, Node.js & React 19",
      category: "Haberleşme & Yazılım",
      level: "İleri Düzey",
      description: "Gömülü C/C++, mühendislik ve veri analizinde Python, Node.js WebSocket broker sunucuları, React 19 canlı telemetri arayüzleri ve Excel VBA.",
      icon: "Code",
      tags: ["Python", "C/C++", "Node.js", "React 19", "Excel VBA", "Supabase"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Dört Ayaklı Mobil Robot Tasarımı ve Kontrol Sistemi (MTU-2)",
      subtitle: "Çift İşlemcili Dağıtık Mimari (RP2040 + RPi Zero 2 W) & Özel İzole Donanım Kartı",
      category: "Robotik & Otonom",
      summary: "Raspberry Pi Pico 2 ve RPi Zero 2 W'nin UART ile haberleştiği, 18 servo motorlu, çift hatlı izole güç PCB'li ve IMU/FSR sensör füzyonlu dört ayaklı otonom robot.",
      description: "Gerçek zamanlı düşük seviye servo motor sürümü (Raspberry Pi Pico 2) ile yüksek seviye telemetri, canlı MJPEG kamera yayını ve web kontrol arayüzünü (Raspberry Pi Zero 2 W) UART üzerinden entegre eden modüler dağıtık mimari kuruldu. 18 servo motorun ani kalkış akımlarından işlemcileri korumak için Altium Designer ile Mini560 ve LM2596 regülatörlü özel izole ana kart tasarlandı.",
      featured: true,
      metrics: "18 DOF Servo Kontrolü • Çift İşlemci Mimarisi • MPU9250 IMU & 4x FSR Füzyonu",
      tools: ["Raspberry Pi Pico 2", "Raspberry Pi Zero 2 W", "Altium Designer", "SolidWorks", "MPU9250 IMU", "GeoGebra Kinematik"],
      githubUrl: "https://github.com",
      liveUrl: "",
      image: "/images/quadruped-robot-cad.png",
      gallery: ["/images/quadruped-robot-cad.png", "/images/quadruped-control-panel.png"],
      architectureDetails: [
        "Altium Designer ile özel çok katmanlı ana kart PCB tasarımı yapıldı; 18 adet servo motorun ani deşarjlarından lojik birimleri korumak üzere çift hatlı izole regülatör dağıtımı sağlandı.",
        "Düşük seviye hareket kontrolörü (Pico 2) ile yüksek seviye ağ ve kamera işlemcisi (Zero 2 W) UART protokolü ile sıfır gecikmeli veri paketleriyle konuşturuldu.",
        "MPU9250 9-eksen IMU ve MCP3008 10-bit ADC üzerinden okunan 4 adet FSR ayak basınç sensörü verileri birleştirilerek dinamik durum ve denge tespiti yapıldı.",
        "SolidWorks'te parametrik tasarlanan bacak geometrisinin GeoGebra vektörel kinematik tork analizleri çıkarıldı."
      ]
    },
    {
      id: "proj-2",
      title: "Kızılötesi (IR) Tabanlı IoT Taktik Oyun & Eğitim Platformu",
      subtitle: "Erciyes Üniversitesi Mekatronik Tasarım / Bitirme Projesi (2026)",
      category: "IoT & Savunma",
      summary: "ESP32 akıllı silah/yelek modülleri, Node.js WebSocket sunucusu ve React 19 canlı izleme arayüzünü birleştiren 2 aşamalı FSM sensör füzyonlu askeri taktik eğitim platformu.",
      description: "Askeri ve taktik eğitimlerde objektif vuruş tespiti sağlamak amacıyla geliştirildi. Güneş ışığı ve mekanik sarsıntı kaynaklı hatalı tetiklemeleri sıfırlamak için 38 kHz optik taşıyıcı sinyal kilitlenmesi ile 5 bölgeli piezoelektrik darbe algılamasını 2 saniyelik zaman penceresinde doğrulayan Sonlu Durum Makinesi (FSM) algoritması kurgulandı. Kontrol kartı optokuplör ve MOSFET sürücülerle yüksek akım gürültüsünden izole edildi.",
      featured: true,
      metrics: "15m Doğrudan Güneş Işığı Menzili • <20ms WebSocket Gecikmesi • Sıfır Yanlış Pozitif (FSM)",
      tools: ["ESP32", "Node.js", "React 19", "WebSockets", "PC817 Optokuplör", "IRLZ44N MOSFET", "Piezo Sensör"],
      githubUrl: "https://github.com",
      liveUrl: "",
      image: "/images/ir-taktik-silah-cad.png",
      gallery: ["/images/ir-taktik-silah-cad.png", "/images/airsoft-iot-dashboard.png"],
      architectureDetails: [
        "38 kHz taşıyıcı frekans modülasyonu ile doğrudan güneş ışığı altında optik iletişim menzili 15 metreye çıkarıldı.",
        "5 bölgeli piezoelektrik darbe sensörü ile kızılötesi sinyalini 2 saniyelik pencerede eşleştiren FSM sensör füzyon algoritması kodlandı.",
        "PC817 optokuplör ve IRLZ44N MOSFET sürücü devresiyle yüksek akımlı motor/titreşim hatları mantıksal işlemciden tam izole edildi.",
        "RFC 6455 (WebSocket) ve UN38.3 pil güvenlik standartlarına uygun olarak tasarlandı; 16 sanal cihaz simülasyonuyla paket hata oranı (PER) doğrulandı."
      ]
    },
    {
      id: "proj-3",
      title: "Santrifüj Fanda Yüzey Kirliliğinin Yapısal ve Dinamik Davranışa Etkisi",
      subtitle: "ANSYS Workbench FEA, Statik Gerilme & Modal Titreşim Simülasyonu (2026)",
      category: "FEA & Analiz",
      summary: "SolidWorks'te modellenen santrifüj fan kanatçıklarının yüzey kirliliği kaynaklı kütle dengesizliğinde ANSYS ortamında ağ optimizasyonu, von Mises gerilmesi ve modal rezonans frekans kaymaları analizi.",
      description: "Endüstriyel santrifüj fanlarda oluşan toz ve malzeme birikintilerinin mekanik yorulma ve titreşim dinamiklerine etkileri incelendi. SolidWorks ortamında temiz ve kirlenmiş geometriler parametrik olarak tasarlandı. ANSYS Workbench Static Structural ve Modal modülleri kullanılarak ağ (mesh) hassasiyeti optimize edildi; doğal frekanslardaki kaymalar, rezonans eşikleri ve rulman yük artışları analitik olarak modellendi.",
      featured: true,
      metrics: "Ağ (Mesh) Optimizasyonu • von Mises Gerilme Dağılımı • Doğal Frekans Rezonans Tespiti",
      tools: ["ANSYS Workbench", "SolidWorks", "Static Structural", "Modal Analiz", "Mesh Convergence"],
      githubUrl: "https://github.com",
      liveUrl: "",
      image: "/images/santrifuj-fan-fea.png",
      gallery: ["/images/santrifuj-fan-fea.png"],
      architectureDetails: [
        "Temiz ve kirlenmiş fan kanatçıkları SolidWorks'te hassas yüzey kalınlık farklarıyla parametrik olarak modellendi.",
        "ANSYS Workbench Static Structural ortamında kritik gerilme bölgelerine lokal mesh yoğunlaştırması yapılarak von Mises gerilme konsantrasyonları hesaplandı.",
        "Modal analiz ile ilk 6 mod şekli (mode shapes) çıkarıldı ve kütle dengesizliğinin çalışma devirlerindeki doğal frekansları nasıl kaydırdığı belirlendi.",
        "Dinamik yorulma ömrü ve rulmanlara binen ilave radyal/eksenel yük artışları mühendislik raporu olarak dökümante edildi."
      ]
    },
    {
      id: "proj-4",
      title: "TEKNOFEST VoltaROKET Yüksek İrtifa Roket Uçuş Kontrol Bilgisayarı (MTU-1)",
      subtitle: "Aviyonik Uçuş Kartı, Sensör Entegrasyonu & Telemetri Altyapısı (2023 – 2025)",
      category: "Aviyonik & Gömülü",
      summary: "ROKETSAN standartlarında telemetri, GPS ve 6-DOF IMU sensör entegrasyonlu çok katmanlı uçuş kartı PCB tasarımı ve STM32 C/C++ gömülü algoritmaları.",
      description: "TEKNOFEST Yüksek İrtifa Roket Yarışması kapsamında VoltaROKET takımı için uçuş bilgisayarı aviyonik donanımı geliştirildi. Altium Designer ile zorlu çevresel şok ve titreşim koşullarına dayanıklı çok katmanlı PCB tasarlandı; barometrik irtifa, GPS koordinatları ve 6-eksen IMU verilerini işleyip yer istasyonuna aktaran STM32 gömülü algoritmaları test edildi.",
      featured: true,
      metrics: "Çok Katmanlı Aviyonik PCB • Yüksek Şok/Titreşim Dayanımı • ROKETSAN Standartları",
      tools: ["Altium Designer", "STM32", "C / C++", "6-DOF IMU", "GPS / Barometre", "Telemetri"],
      githubUrl: "https://github.com",
      liveUrl: "",
      image: "/images/voltaroket-teami.jpg",
      gallery: ["/images/voltaroket-teami.jpg"],
      architectureDetails: [
        "Altium Designer ile güç katmanı, analog sensör hatları ve dijital haberleşme sinyallerini izole eden çok katmanlı PCB layout'u çıkarıldı.",
        "STM32 üzerinde SPI ve I2C üzerinden IMU ve barometre verilerini yüksek örnekleme frekansıyla okuyan gömülü firmware yazıldı.",
        "Fırlatma anında oluşabilecek ani G kuvvetleri ve roket ayrılma piroteknik tetikleme devreleri MOSFET ve optik koruma ile desteklendi.",
        "Yer istasyonu RF telemetri haberleşmesi çift yönlü paket doğrulama ile test edildi."
      ]
    },
    {
      id: "proj-5",
      title: "FocusOS — Çapraz Platform Dağıtık Verimlilik Sistemi",
      subtitle: "Electron.js & Supabase ile Gerçek Zamanlı Bulut Senkronizasyonu (2025 – 2026)",
      category: "Yazılım",
      summary: "Electron.js masaüstü uygulaması ve mobil istemcilerin Supabase bulut veritabanı üzerinden Omni-Sync gerçek zamanlı çift yönlü senkronizasyonunu sağlayan yazılım mimarisi.",
      description: "Mühendislik çalışma disiplinini ve zaman yönetimini optimize etmek amacıyla geliştirilen FocusOS; masaüstü ve mobil platformlar arasında anlık veri akışı sağlayan modern bir dağıtık istemci mimarisine sahiptir.",
      featured: false,
      metrics: "Gerçek Zamanlı Çift Yönlü Senkronizasyon • Güvenli Auth • Modern UI",
      tools: ["Electron.js", "Node.js", "Supabase", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com",
      liveUrl: "",
      image: "/images/focusos-dashboard.png",
      gallery: ["/images/focusos-dashboard.png"],
      architectureDetails: [
        "Supabase Realtime API kullanılarak istemciler arası veri tutarlılığı sağlandı.",
        "Electron ana ve render süreçleri arasında güvenli IPC haberleşme katmanı kuruldu."
      ]
    }
  ],
  experiences: [
    {
      id: "exp-1",
      role: "Otomasyon & Bakım-Onarım Mühendisliği Stajyeri (2. Staj)",
      company: "Rokeron Otomotiv",
      period: "08/2026 – 09/2026 (24 İş Günü)",
      type: "Staj",
      location: "Dilovası / Kocaeli",
      description: "Ford, Togg ve Mercedes-Benz OEM güvenlik kritik yapısal şasi parçaları üretim tesisinde (IATF 16949 standartlarında) otomasyon, robotik hücre ve bakım süreçleri.",
      highlights: [
        "Siemens PLC ve endüstriyel ağ altyapılarında arıza teşhisi ve haberleşme darboğazı giderme çalışmalarına katıldım.",
        "Üretim hattındaki robotik hücrelerin periyodik bakımı, sensör kalibrasyonları ve mekanik kontrollerinde görev aldım.",
        "Bakım ve üretim verimliliğini dijitalleştirmek üzere Excel VBA makro yazılımları geliştirdim."
      ],
      skills: ["Siemens PLC", "Robotik Hücreler", "Endüstriyel Ağlar", "IATF 16949", "Excel VBA"]
    },
    {
      id: "exp-2",
      role: "Mekatronik & İmalat Stajyeri (1. Staj)",
      company: "SAES Makina San. Tic. Ltd. Şti.",
      period: "07/2025 – 08/2025 (24 İş Günü)",
      type: "Staj",
      location: "Gebze / Kocaeli",
      description: "Ağır sanayi ve imalat makinelerinde tersine mühendislik, CAD/CAM takım yolu üretimi ve güç kumanda panosu devreye alma.",
      highlights: [
        "Hasarlı endüstriyel parçaların hassas kumpas/mikrometre ölçümlerini alarak SolidWorks ve Siemens NX CAM ile üretim teknik resimlerini ve CNC takım yollarını hazırladım.",
        "DIN 6935 K-Faktörü sac büküm açınım ve mukavemet hesaplarını gerçekleştirdim.",
        "Schneider Altivar ATV930 (4kW–200kW) motor sürücüleri ve Yıldız-Üçgen kumanda devrelerinin kablolama, test ve devreye alma süreçlerini yürüttüm."
      ],
      skills: ["SolidWorks", "Siemens NX CAM", "CNC Takım Yolu", "Schneider ATV930", "DIN 6935"]
    },
    {
      id: "exp-3",
      role: "Aviyonik & Gömülü Sistemler Ar-Ge Üyesi",
      company: "VoltaROKET Takımı (TEKNOFEST)",
      period: "10/2023 – 01/2025",
      type: "Takım / TEKNOFEST",
      location: "Kayseri, Türkiye",
      description: "TEKNOFEST Yüksek İrtifa Roket Yarışması roket uçuş kontrol bilgisayarı (aviyonik) tasarımı, üretimi ve fırlatma yer istasyonu testleri.",
      highlights: [
        "Altium Designer ile telemetri, GPS ve 6-DOF IMU sensör entegrasyonlu çok katmanlı uçuş kartı PCB tasarımlarını geliştirdim.",
        "STM32 C/C++ gömülü algoritmalarını yazarak irtifa tespiti, paraşüt ayrılma piroteknik zamanlaması ve telemetri veri iletimini sağladım.",
        "ROKETSAN standartlarında yer istasyonu RF entegrasyon ve simülasyon testlerini başarıyla tamamladım."
      ],
      skills: ["Altium Designer", "STM32", "Aviyonik PCB", "Telemetri", "ROKETSAN Standartları"],
      image: "/images/voltaroket-teami.jpg"
    },
    {
      id: "exp-4",
      role: "Mekanik & Tasarım Birimi Üyesi",
      company: "VoltaTEAM Takımı (TEKNOFEST)",
      period: "10/2022 – 10/2023",
      type: "Takım / TEKNOFEST",
      location: "Kayseri, Türkiye",
      description: "TÜBİTAK Efficiency Challenge Elektromobil yarışında finalist olan elektrikli prototip yarış aracının mekanik tasarımı ve imalatı.",
      highlights: [
        "SolidWorks ile elektrikli araç şasisi, süspansiyon geometrisi ve mekanik montaj modellemelerini yürüttüm.",
        "Hafif kompozit gövde kalıp ve vakum infüzyon imalat süreçlerinde aktif görev aldım.",
        "TÜBİTAK ve TEKNOFEST teknik kontrollerinden tam not alarak finalist olma başarısı elde ettik."
      ],
      skills: ["SolidWorks", "Şasi Tasarımı", "Kompozit İmalat", "TÜBİTAK EC"],
      image: "/images/voltateam-elektrikli-arac.png"
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "Mekatronik Mühendisliği (Lisans Mezuniyet Aşaması)",
      school: "Erciyes Üniversitesi, Mühendislik Fakültesi",
      period: "2022 – 2026",
      gpa: "Mezuniyet Aşaması",
      details: "Mühendislik Projeleri: (MTU-1) Roket Uçuş Kontrol Bilgisayarı Tasarımı ve Üretimi, (MTU-2) Dört Ayaklı Mobil Robot Tasarımı ve Kontrol Sistemi, Bitirme Projesi: Kızılötesi (IR) Tabanlı IoT Taktik Oyun & Eğitim Platformu. Dersler: Kontrol Sistem Tasarımı, Sistem Dinamiği ve Analizi, Mikroişlemci ve Gömülü Sistemler, İşaretler ve Sistemler, Mekanik Titreşimler, Robotik, Bilgisayar Ağları."
    },
    {
      id: "edu-2",
      degree: "İngilizce Hazırlık Eğitimi (B2+ Düzeyi Tamamlandı)",
      school: "Erciyes Üniversitesi Yabancı Diller Yüksekokulu",
      period: "2021 – 2022",
      gpa: "Başarılı",
      details: "Teknik ve akademik İngilizce hazırlık eğitimi başarıyla tamamlandı."
    },
    {
      id: "edu-3",
      degree: "Lise Eğitimi (Fen & Matematik)",
      school: "Ertuğrul Kurdoğlu Anadolu Lisesi",
      period: "2017 – 2021",
      gpa: "Mezun",
      details: "Kocaeli / Çayırova."
    }
  ],
  certifications: [
    {
      id: "cert-1",
      title: "CSWA - Certified Associate in Mechanical Design",
      issuer: "Dassault Systèmes / TEKYAZ",
      date: "Kasım 2023",
      verificationNo: "C-9FZPEJB2XG",
      badge: "Uluslararası Lisanslı"
    },
    {
      id: "cert-2",
      title: "TEKNOFEST Roket Yarışması Eğitim Programı",
      issuer: "ROKETSAN",
      date: "Eylül 2024",
      verificationNo: "N2FsH0OgkSy29JFKpYKu/vjQpZzoiu+5",
      badge: "Savunma Sanayii"
    },
    {
      id: "cert-3",
      title: "Uluslararası Efficiency Challenge Elektrikli Araç Finalistlik Belgesi",
      issuer: "TÜBİTAK / TEKNOFEST",
      date: "Ocak 2023",
      verificationNo: "Finalist",
      badge: "TÜBİTAK Derecesi"
    },
    {
      id: "cert-4",
      title: "Ansys Kampüste Konferansı & FEA Katılım Belgesi",
      issuer: "Numesys / Ansys Elite Channel Partner",
      date: "Ocak 2024",
      verificationNo: "FEA Sertifikası",
      badge: "ANSYS Analiz"
    },
    {
      id: "cert-5",
      title: "TEKNOFEST Roket Yarışması Yüksek İrtifa Katılım Belgesi",
      issuer: "T3 Vakfı",
      date: "2024",
      verificationNo: "VoltaROKET Aviyonik",
      badge: "TEKNOFEST Yüksek İrtifa"
    }
  ],
  adminPin: "mikail4129"
};
