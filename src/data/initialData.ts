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
  "profile": {
    "name": "MİKAİL GÜNER",
    "initials": "MG",
    "title": "Mekatronik Mühendisi | Sistem Mühendisliği, Aviyonik & Endüstriyel Robotik",
    "targetRole": "Sistem Mühendisi, Aviyonik & Endüstriyel Robotik Mühendisi",
    "heroBadge": "Yeni Mezun Mekatronik Mühendisi • Savunma Sanayii, Aviyonik & Robotik",
    "graduationInfo": "Erciyes Üniversitesi • 2026 Mezuniyet Aşaması",
    "location": "Kocaeli, Türkiye (Kocaeli, İstanbul, Ankara & Savunma Sanayii Fırsatlarına Açık)",
    "bio": "Erciyes Üniversitesi Mekatronik Mühendisliği mezuniyet aşamasında; endüstriyel robotik hücre entegrasyonu, emniyetli PLC otomasyonu (S7-1500F / TIA Portal V19), çok katmanlı PCB/aviyonik tasarımı, sensör füzyonu ve ANSYS FEA alanlarında saha ve Ar-Ge deneyimine sahip mühendis adayıyım. TROESTER Robotics ve Rokeron Otomotiv stajlarıyla FAT kabul testleri, ABB RobotStudio/RAPID, Cognex görüntü işleme ve EPLAN ISO 1219-1 mühendislik dokümantasyonunda uygulamalı tecrübe kazandım.",
    "email": "mikailgn92@gmail.com",
    "github": "https://github.com/Mikey-4129",
    "linkedin": "https://www.linkedin.com/in/mikail-gnr",
    "phone": "+90 554 822 45 35",
    "cvUrl": "/Mikail_CV.pdf",
    "verifiedBadge": "Erciyes Üniv. Mekatronik Mühendisi (CSWA Sertifikalı)",
    "quote": "Savunma, aviyonik ve robotik sistemlerde güvenilirlik; emniyetli kontrol mimarisi, EMI-izole çok katmanlı PCB donanımı, hataya dayanıklı sensör füzyonu ve titiz FAT/V&V doğrulamasının kesişimidir.",
    "aboutPhilosophy": "V-Model doğrulama (V&V), arayüz kontrolü (ICD), deterministik haberleşme protokolleri (PROFINET, CAN-bus, SPI, UART, WebSockets) ve fonksiyonel emniyet prensiplerini birleştirerek savunma sanayiinde yüksek güvenilirlikli sistem mühendisliği çözümleri üretmeyi hedefliyorum.",
    "aboutDetails": [
      "TROESTER Robotics stajında çift ABB IRB 660-250/3.15 robotlu 32 konveyörlü paletleme hattında (RA-26-134) S7-1500F Safety PLC, Cognex kamera PROFINET entegrasyonu, RAPID TriggL çevrim optimizasyonu, SafeMove kontrolleri ve müşteri FAT kabul testlerinde görev aldım.",
      "RA-26-032 kablo sarma hücresinin ABB RobotStudio 3B sanal istasyonunu (Smart Components / Station Logic) kurguladım; RA-26-134 ve RA-25-117 robotik hücrelerinin ISO 1219-1 / IEC 81346 EPLAN pnömatik devre şemalarını ve TR/EN bakım kılavuzlarını hazırladım.",
      "TEKNOFEST Roket Yarışması Yüksek İrtifa kategorisinde (VoltaROKET) ROKETSAN standartlarında aviyonik uçuş kontrol kartı PCB tasarımı ve STM32 telemetri mimarisi geliştirdim.",
      "Çift işlemcili (RP2040 + RPi Zero 2 W) dört ayaklı mobil robot (MTU-2), 5 bölgeli piezo/IR sensör füzyonlu (FSM) taktik IoT bitirme projesi ve ANSYS Workbench modal/rezonans FEA analizlerini uçtan uca tamamladım."
    ]
  },
  "stats": [
    { "id": "stat-1", "label": "CAD / CAM Sertifikası", "value": "CSWA", "subtext": "Dassault Systèmes / TEKYAZ" },
    { "id": "stat-2", "label": "Robotik & Otomasyon", "value": "S7-1500F & ABB", "subtext": "PROFINET, RAPID & FAT" },
    { "id": "stat-3", "label": "Aviyonik & Donanım", "value": "Altium & STM32", "subtext": "Çok Katmanlı & EMI İzole" },
    { "id": "stat-4", "label": "Hedef Sektör", "value": "Savunma Sanayii", "subtext": "Sistem Müh. & V&V" }
  ],
  "highlights": [
    {
      "id": "hl-1",
      "title": "TROESTER Robotics — Çift ABB Robotlu Paletleme, S7-1500F, Cognex & EPLAN (FAT)",
      "category": "Robotik & Otonom",
      "iconName": "Factory"
    },
    {
      "id": "hl-2",
      "title": "TEKNOFEST Yüksek İrtifa Roket Aviyonikleri (VoltaROKET - Altium & STM32)",
      "category": "Aviyonik & Gömülü",
      "iconName": "Cpu"
    },
    {
      "id": "hl-3",
      "title": "Çift İşlemcili Dört Ayaklı Mobil Robot (MTU-2) & IR/Piezo Taktik IoT Platformu",
      "category": "IoT & Savunma",
      "iconName": "Bot"
    }
  ],
  "skills": [
    {
      "id": "sk-1",
      "name": "Altium Designer & Çok Katmanlı PCB",
      "category": "Gömülü Donanım & Aviyonik",
      "level": "Ana Uzmanlık",
      "description": "Çok katmanlı aviyonik PCB tasarımı, güç ve sinyal izolasyonu, EMI/EMC koruması, telemetri altyapısı ve komponent kütüphane yönetimi.",
      "icon": "CircuitBoard",
      "tags": ["Altium Designer", "Çok Katmanlı PCB", "EMI Koruması", "Güç İzolasyonu", "Optokuplör"]
    },
    {
      "id": "sk-2",
      "name": "STM32, RP2040 & ESP32 Gömülü Mimari",
      "category": "Gömülü Donanım & Aviyonik",
      "level": "Ana Uzmanlık",
      "description": "STM32 C/C++, Raspberry Pi Pico 2 (RP2040), ESP32, Bare-metal & HAL sürücüleri, Timer/PWM, DMA ve donanımsal kesmeler (Interrupt).",
      "icon": "Cpu",
      "tags": ["STM32", "RP2040", "ESP32", "C / C++", "HAL", "DMA"]
    },
    {
      "id": "sk-3",
      "name": "Sistem Mühendisliği, V&V & Sensör Füzyonu",
      "category": "Sistem & Kontrol",
      "level": "Ana Uzmanlık",
      "description": "Sistem Mimarisi, Alt Sistem Arayüz Kontrolü (ICD), V-Model doğrulama (V&V), müşteri FAT/SAT kabul testleri, fonksiyonel emniyet (SafeMove) ve FSM sensör füzyonu.",
      "icon": "Layers",
      "tags": ["Sistem Mimarisi", "ICD", "FAT / SAT", "SafeMove", "FSM", "RCA"]
    },
    {
      "id": "sk-4",
      "name": "Haberleşme & Endüstriyel Protokoller",
      "category": "Haberleşme & Yazılım",
      "level": "Ana Uzmanlık",
      "description": "PROFINET (RT/IRT, GSDML), CAN-bus, Modbus TCP/RTU, SPI, I2C, UART, WebSockets (RFC 6455) ve 38 kHz optik/RF taşıyıcı modülasyonu.",
      "icon": "Radio",
      "tags": ["PROFINET", "CAN-bus", "SPI / I2C / UART", "Modbus", "WebSockets", "GSDML"]
    },
    {
      "id": "sk-5",
      "name": "SolidWorks (CSWA Sertifikalı) & Siemens NX",
      "category": "CAD / CAM & FEA Analiz",
      "level": "Sertifikalı",
      "description": "Dassault Systèmes CSWA lisanslı parametrik mekanik tasarım, montaj modelleme, Siemens NX CAD ve Siemens NX CAM (Takım Yolu & CNC G-Kodu).",
      "icon": "Compass",
      "tags": ["SolidWorks CSWA", "Siemens NX CAD", "Siemens NX CAM", "CNC Takım Yolu", "DIN 6935"]
    },
    {
      "id": "sk-6",
      "name": "ANSYS Workbench (FEA & Titreşim Analizi)",
      "category": "CAD / CAM & FEA Analiz",
      "level": "İleri Düzey",
      "description": "Static Structural, modal & titreşim analizi, ağ (mesh) optimizasyonu, eşdeğer von Mises gerilmeleri ve rezonans risk raporlaması.",
      "icon": "Sliders",
      "tags": ["ANSYS Workbench", "FEA", "Static Structural", "Modal Analiz", "Mesh Optimizasyonu"]
    },
    {
      "id": "sk-7",
      "name": "Siemens TIA Portal V19 & S7-1500F Safety PLC",
      "category": "Sistem & Kontrol",
      "level": "İleri Düzey",
      "description": "S7-1500F Safety PLC, S7-1500/1200, ET 200S, Ladder/SCL blokları, Cognex Vision PROFINET entegrasyonu, Festo CMMT-AS/VTUG-14, ABB ACS180 ve saha devreye alma.",
      "icon": "Factory",
      "tags": ["TIA Portal V19", "S7-1500F", "SCL / Ladder", "Cognex Vision", "Festo Servo", "ABB ACS180"]
    },
    {
      "id": "sk-8",
      "name": "ABB RobotStudio, RAPID & EPLAN Pnömatik",
      "category": "CAD / CAM & FEA Analiz",
      "level": "İleri Düzey",
      "description": "ABB OmniCore RAPID (TriggL, World Zones), RobotStudio 3B sanal hücre ve Smart Component simülasyonu, KUKA hücre analizi, EPLAN Fluid ve ISO 1219-1 / IEC 81346 şema & BOM.",
      "icon": "Bot",
      "tags": ["ABB RobotStudio", "RAPID / TriggL", "EPLAN", "ISO 1219-1", "IEC 81346", "Schmalz SCTSi"]
    },
    {
      "id": "sk-9",
      "name": "Python, C/C++, Node.js & React 19",
      "category": "Haberleşme & Yazılım",
      "level": "İleri Düzey",
      "description": "Gömülü C/C++, mühendislik ve veri analizinde Python, Node.js WebSocket broker sunucuları, React 19 canlı telemetri arayüzleri, Electron.js ve Excel VBA.",
      "icon": "Code",
      "tags": ["Python", "C / C++", "Node.js", "React 19", "Excel VBA", "Supabase"]
    }
  ],
  "projects": [
    {
      "id": "proj-6",
      "title": "Endüstriyel Robotik Hücre Entegrasyonu, Simülasyonu & EPLAN Pnömatik (TROESTER)",
      "subtitle": "RA-26-134, RA-26-032 & RA-25-117 • S7-1500F Safety PLC, ABB RobotStudio & ISO 1219-1",
      "category": "Robotik & Otonom",
      "summary": "Çift ABB IRB 660-250/3.15 robotlu 32 konveyörlü paletleme hattında PLC/PROFINET/Cognex devreye alma ve FAT testleri; KUKA kablo sarma hücresinin 3B RobotStudio simülasyonu; iki endüstriyel hücrenin ISO 1219-1 / IEC 81346 EPLAN pnömatik şemaları.",
      "description": "TROESTER Robotics bünyesindeki endüstriyel otomasyon projelerinde saha devreye alma, 3B sanal doğrulama ve standart mühendislik dokümantasyonu uçtan uca yürütüldü. RA-26-134 çift robotlu boya kovası paletleme hattında Siemens S7-1500F Safety PLC, Festo CMMT-AS 3 eksenli servo gripper, ABB ACS180 sürücüler ve Cognex endüstriyel kameralar PROFINET üzerinden entegre edilip resmi müşteri FAT kabul testleri doğrulandı. RA-26-032 kablo sarma hücresi ABB RobotStudio üzerinde Smart Component ve Station Logic ile simüle edildi. RA-26-134 ve RA-25-117 (9 m doğrusal eksenli ABB IRB 6710, 11 gripperlı otomatik takım değiştirici, 16 kanallı PROFINET Schmalz SCTSi) hücreleri için sıfırdan ISO 1219-1 / IEC 81346 EPLAN pnömatik devre şemaları ve TR/EN kullanım kılavuzları üretildi.",
      "featured": true,
      "metrics": "32 Konveyör / 60 kW Çift Robot • 4 sn/Kova FAT Çevrimi • ISO 1219-1 & IEC 81346 EPLAN",
      "tools": ["Siemens S7-1500F", "TIA Portal V19", "ABB RobotStudio", "RAPID (TriggL)", "PROFINET", "Cognex Vision", "EPLAN ISO 1219-1", "Festo CMMT-AS", "Schmalz SCTSi"],
      "githubUrl": "",
      "liveUrl": "",
      "image": "/images/troester-robotstudio-3d.png",
      "gallery": [
        "/images/troester-robotstudio-3d.png",
        "/images/troester-pnomatik-ra26134.png",
        "/images/troester-pnomatik-ra25117.png",
        "/images/troester-profinet-topology.png"
      ],
      "architectureDetails": [
        "RA-26-134 (Çift ABB IRB 660-250/3.15 OmniCore): S7-1500F Safety PLC, Festo CMMT-AS/EMMT-AS 3 eksenli servo gripper, ABB ACS180 sürücüler, Murrelektronik PROFINET saha I/O ve SICK sensörlerinin saha devreye alma ve arıza teşhisi gerçekleştirildi.",
        "Cognex kameralar PROFINET üzerinden reçete bazlı kapak açma çentiği algılamasına bağlandı; Ladder/SCL 4 sensörlü kademeli buffer mantığı, TOF/TP HMI–PLC–Robot senkronizasyonu ve WZHomeJointDef çift robot yedekleme senaryosu devreye alındı.",
        "ABB OmniCore RAPID kodunda TriggL eş zamanlı tetikleme ile 4 sn/kova müşteri çevrim hedefi doğrulandı; SafeMove Standard (Kat. 0/1 duruş, 250 mm/s kurulum hızı) emniyet kontrolleri ve resmi FAT testleri tamamlandı.",
        "RA-26-032 hücresinin RobotStudio 3B sanal istasyonu ile RA-26-134 (Festo MSB6-1/2, VTUG-14) ve RA-25-117 (11 gripper, 16 kanallı PROFINET Schmalz SCTSi, VUVG, VN-14) hücrelerinin EPLAN pnömatik şemaları ve TR/EN kılavuzları hazırlandı."
      ]
    },
    {
      "id": "proj-1",
      "title": "Dört Ayaklı Mobil Robot Tasarımı ve Kontrol Sistemi (MTU-2)",
      "subtitle": "Çift İşlemcili Dağıtık Mimari (RP2040 + RPi Zero 2 W) & Özel İzole Donanım Kartı",
      "category": "Robotik & Otonom",
      "summary": "Raspberry Pi Pico 2 ve RPi Zero 2 W'nin UART ile haberleştiği, 18 servo motorlu, çift hatlı izole güç PCB'li ve IMU/FSR sensör füzyonlu dört ayaklı otonom robot.",
      "description": "Gerçek zamanlı düşük seviye servo motor sürümü (Raspberry Pi Pico 2) ile yüksek seviye telemetri, canlı MJPEG kamera yayını ve web kontrol arayüzünü (Raspberry Pi Zero 2 W) UART üzerinden entegre eden modüler dağıtık mimari kuruldu. 18 servo motorun ani kalkış akımlarından işlemcileri korumak için Altium Designer ile Mini560 ve LM2596 regülatörlü özel izole ana kart tasarlandı.",
      "featured": true,
      "metrics": "18 DOF Servo Kontrolü • Çift İşlemci Mimarisi • MPU9250 IMU & 4x FSR Füzyonu",
      "tools": ["Raspberry Pi Pico 2", "Raspberry Pi Zero 2 W", "Altium Designer", "SolidWorks", "MPU9250 IMU", "GeoGebra Kinematik"],
      "githubUrl": "https://github.com/Mikey-4129",
      "liveUrl": "",
      "image": "/images/quadruped-robot-cad.png",
      "gallery": ["/images/quadruped-robot-cad.png", "/images/quadruped-control-panel.png"],
      "architectureDetails": [
        "Altium Designer ile özel çok katmanlı ana kart PCB tasarımı yapıldı; 18 adet servo motorun ani deşarjlarından lojik birimleri korumak üzere çift hatlı izole regülatör dağıtımı sağlandı.",
        "Düşük seviye hareket kontrolörü (Pico 2) ile yüksek seviye ağ ve kamera işlemcisi (Zero 2 W) UART protokolü ile sıfır gecikmeli veri paketleriyle konuşturuldu.",
        "MPU9250 9-eksen IMU ve MCP3008 10-bit ADC üzerinden okunan 4 adet FSR ayak basınç sensörü verileri birleştirilerek dinamik durum ve denge tespiti yapıldı.",
        "SolidWorks'te parametrik tasarlanan bacak geometrisinin GeoGebra vektörel kinematik tork analizleri çıkarıldı."
      ]
    },
    {
      "id": "proj-2",
      "title": "Kızılötesi (IR) Tabanlı IoT Taktik Oyun & Eğitim Platformu",
      "subtitle": "Erciyes Üniversitesi Mekatronik Tasarım / Bitirme Projesi (2026)",
      "category": "IoT & Savunma",
      "summary": "ESP32 akıllı silah/yelek modülleri, Node.js WebSocket sunucusu ve React 19 canlı izleme arayüzünü birleştiren 2 aşamalı FSM sensör füzyonlu askeri taktik eğitim platformu.",
      "description": "Askeri ve taktik eğitimlerde objektif vuruş tespiti sağlamak amacıyla geliştirildi. Güneş ışığı ve mekanik sarsıntı kaynaklı hatalı tetiklemeleri sıfırlamak için 38 kHz optik taşıyıcı sinyal kilitlenmesi ile 5 bölgeli piezoelektrik darbe algılamasını 2 saniyelik zaman penceresinde doğrulayan Sonlu Durum Makinesi (FSM) algoritması kurgulandı. Kontrol kartı optokuplör ve MOSFET sürücülerle yüksek akım gürültüsünden izole edildi.",
      "featured": true,
      "metrics": "15m Doğrudan Güneş Işığı Menzili • <50ms WebSocket Gecikmesi • Sıfır Yanlış Pozitif (FSM)",
      "tools": ["ESP32", "Node.js", "React 19", "WebSockets", "PC817 Optokuplör", "IRLZ44N MOSFET", "Piezo Sensör"],
      "githubUrl": "https://github.com/Mikey-4129",
      "liveUrl": "",
      "image": "/images/ir-taktik-silah-cad.png",
      "gallery": ["/images/ir-taktik-silah-cad.png", "/images/airsoft-iot-dashboard.png"],
      "architectureDetails": [
        "38 kHz taşıyıcı frekans modülasyonu ile doğrudan güneş ışığı altında optik iletişim menzili 15 metreye çıkarıldı.",
        "5 bölgeli piezoelektrik darbe sensörü ile kızılötesi sinyalini 2 saniyelik pencerede eşleştiren FSM sensör füzyon algoritması kodlandı.",
        "PC817 optokuplör ve IRLZ44N MOSFET sürücü devresiyle yüksek akımlı motor/titreşim hatları mantıksal işlemciden tam izole edildi.",
        "RFC 6455 (WebSocket) ve UN38.3 pil güvenlik standartlarına uygun olarak tasarlandı; 16 sanal cihaz simülasyonuyla paket hata oranı (PER) doğrulandı."
      ]
    },
    {
      "id": "proj-3",
      "title": "Santrifüj Fanda Yüzey Kirliliğinin Yapısal ve Dinamik Davranışa Etkisi",
      "subtitle": "ANSYS Workbench FEA, Statik Gerilme & Modal Titreşim Simülasyonu (2026)",
      "category": "FEA & Analiz",
      "summary": "SolidWorks'te modellenen santrifüj fan kanatçıklarının yüzey kirliliği kaynaklı kütle dengesizliğinde ANSYS ortamında ağ optimizasyonu, von Mises gerilmesi ve modal rezonans frekans kaymaları analizi.",
      "description": "Endüstriyel santrifüj fanlarda oluşan toz ve malzeme birikintilerinin mekanik yorulma ve titreşim dinamiklerine etkileri incelendi. SolidWorks ortamında temiz ve kirlenmiş geometriler parametrik olarak tasarlandı. ANSYS Workbench Static Structural ve Modal modülleri kullanılarak ağ (mesh) hassasiyeti optimize edildi; doğal frekanslardaki kaymalar, rezonans eşikleri ve rulman yük artışları analitik olarak modellendi.",
      "featured": true,
      "metrics": "Ağ (Mesh) Optimizasyonu • von Mises Gerilme Dağılımı • Doğal Frekans Rezonans Tespiti",
      "tools": ["ANSYS Workbench", "SolidWorks", "Static Structural", "Modal Analiz", "Mesh Convergence"],
      "githubUrl": "https://github.com/Mikey-4129",
      "liveUrl": "",
      "image": "/images/santrifuj-fan-fea.png",
      "gallery": ["/images/santrifuj-fan-fea.png"],
      "architectureDetails": [
        "Temiz ve kirlenmiş fan kanatçıkları SolidWorks'te hassas yüzey kalınlık farklarıyla parametrik olarak modellendi.",
        "ANSYS Workbench Static Structural ortamında kritik gerilme bölgelerine lokal mesh yoğunlaştırması yapılarak von Mises gerilme konsantrasyonları hesaplandı.",
        "Modal analiz ile ilk 6 mod şekli (mode shapes) çıkarıldı ve kütle dengesizliğinin çalışma devirlerindeki doğal frekansları nasıl kaydırdığı belirlendi.",
        "Dinamik yorulma ömrü ve rulmanlara binen ilave radyal/eksenel yük artışları mühendislik raporu olarak dökümante edildi."
      ]
    },
    {
      "id": "proj-4",
      "title": "TEKNOFEST VoltaROKET Yüksek İrtifa Roket Uçuş Kontrol Bilgisayarı (MTU-1)",
      "subtitle": "Aviyonik Uçuş Kartı, Sensör Entegrasyonu & Telemetri Altyapısı (2023 – 2025)",
      "category": "Aviyonik & Gömülü",
      "summary": "ROKETSAN standartlarında telemetri, GPS ve 6-DOF IMU sensör entegrasyonlu çok katmanlı uçuş kartı PCB tasarımı ve STM32 C/C++ gömülü algoritmaları.",
      "description": "TEKNOFEST Yüksek İrtifa Roket Yarışması kapsamında VoltaROKET takımı için uçuş bilgisayarı aviyonik donanımı geliştirildi. Altium Designer ile zorlu çevresel şok ve titreşim koşullarına dayanıklı çok katmanlı PCB tasarlandı; barometrik irtifa, GPS koordinatları ve 6-eksen IMU verilerini işleyip yer istasyonuna aktaran STM32 gömülü algoritmaları test edildi.",
      "featured": true,
      "metrics": "Çok Katmanlı Aviyonik PCB • Yüksek Şok/Titreşim Dayanımı • ROKETSAN Standartları",
      "tools": ["Altium Designer", "STM32", "C / C++", "6-DOF IMU", "GPS / Barometre", "Telemetri"],
      "githubUrl": "https://github.com/Mikey-4129",
      "liveUrl": "",
      "image": "/images/voltaroket-teami.jpg",
      "gallery": ["/images/voltaroket-teami.jpg"],
      "architectureDetails": [
        "Altium Designer ile güç katmanı, analog sensör hatları ve dijital haberleşme sinyallerini izole eden çok katmanlı PCB layout'u çıkarıldı.",
        "STM32 üzerinde SPI ve I2C üzerinden IMU ve barometre verilerini yüksek örnekleme frekansıyla okuyan gömülü firmware yazıldı.",
        "Fırlatma anında oluşabilecek ani G kuvvetleri ve roket ayrılma piroteknik tetikleme devreleri MOSFET ve optik koruma ile desteklendi.",
        "Yer istasyonu RF telemetri haberleşmesi çift yönlü paket doğrulama ile test edildi."
      ]
    },
    {
      "id": "proj-5",
      "title": "FocusOS — Çapraz Platform Dağıtık Verimlilik Sistemi",
      "subtitle": "Electron.js & Supabase ile Gerçek Zamanlı Bulut Senkronizasyonu (2025 – 2026)",
      "category": "Yazılım",
      "summary": "Electron.js masaüstü uygulaması ve mobil istemcilerin Supabase bulut veritabanı üzerinden Omni-Sync gerçek zamanlı çift yönlü senkronizasyonunu sağlayan yazılım mimarisi.",
      "description": "Mühendislik çalışma disiplinini ve zaman yönetimini optimize etmek amacıyla geliştirilen FocusOS; masaüstü ve mobil platformlar arasında anlık veri akışı sağlayan modern bir dağıtık istemci mimarisine sahiptir.",
      "featured": false,
      "metrics": "Gerçek Zamanlı Çift Yönlü Senkronizasyon • Güvenli Auth • Modern UI",
      "tools": ["Electron.js", "Node.js", "Supabase", "TypeScript", "Tailwind CSS"],
      "githubUrl": "https://github.com/Mikey-4129",
      "liveUrl": "",
      "image": "/images/focusos-dashboard.png",
      "gallery": ["/images/focusos-dashboard.png"],
      "architectureDetails": [
        "Supabase Realtime API kullanılarak istemciler arası veri tutarlılığı sağlandı.",
        "Electron ana ve render süreçleri arasında güvenli IPC haberleşme katmanı kuruldu."
      ]
    }
  ],
  "experiences": [
    {
      "id": "exp-0",
      "role": "Robotik & Endüstriyel Otomasyon Mühendisliği Stajyeri",
      "company": "TROESTER Robotics Otomasyon San. ve Tic. A.Ş.",
      "period": "11/2026 – 12/2026 (24 İş Günü)",
      "type": "Staj",
      "location": "Tuzla / İstanbul",
      "description": "Endüstriyel robotik sistem entegratörü bünyesinde çift robotlu paletleme, kablo sarma ve abkant besleme otomasyon hücrelerinin devreye alma, simülasyon, EPLAN dokümantasyonu ve müşteri FAT kabul testleri.",
      "highlights": [
        "RA-26-134 (32 konveyör, 60 kW, çift ABB IRB 660-250/3.15 OmniCore) hattında Siemens S7-1500F Safety PLC (TIA Portal V19), Festo CMMT-AS/EMMT-AS servo gripper, ABB ACS180 sürücüler, Murrelektronik PROFINET I/O ve SICK sensörlerinin saha devreye alma ve arıza gideriminde görev aldım.",
        "Cognex endüstriyel kameraları PROFINET üzerinden entegre ettim; Ladder/SCL kademeli buffer, TOF/TP HMI–PLC–Robot senkronizasyonu ve WZHomeJointDef çift robot yedekleme senaryolarını devreye aldım.",
        "ABB OmniCore RAPID modüler yazılımında TriggL tetikleme ile 4 sn/kova hedefini doğruladım; SafeMove Standard (Kat. 0/1 duruş, 250 mm/s) kontrolleri ve müşteri kalite ekibiyle resmi FAT testlerine katıldım.",
        "RA-26-032 hücresinin ABB RobotStudio 3B sanal istasyonunu (Smart Components/Station Logic) kurguladım; RA-26-134 ve RA-25-117 (9 m eksenli ABB IRB 6710, 11 gripper, 16 kanallı PROFINET Schmalz SCTSi) hücrelerinin ISO 1219-1 / IEC 81346 EPLAN pnömatik şemalarını ve TR/EN bakım kılavuzlarını hazırladım."
      ],
      "skills": ["Siemens S7-1500F", "TIA Portal V19", "ABB RobotStudio", "RAPID / TriggL", "Cognex Vision", "PROFINET", "EPLAN ISO 1219-1", "FAT"]
    },
    {
      "id": "exp-1",
      "role": "Otomasyon & Bakım-Onarım Mühendisliği Stajyeri",
      "company": "Rokeron Otomotiv",
      "period": "08/2026 – 09/2026 (24 İş Günü)",
      "type": "Staj",
      "location": "Dilovası / Kocaeli",
      "description": "Ford, Togg ve Mercedes-Benz OEM güvenlik kritik yapısal şasi parçaları üretim tesisinde (IATF 16949 standartlarında) otomasyon, robotik hücre ve bakım süreçleri.",
      "highlights": [
        "Siemens S7-1500/1200 ve ET 200S PLC'lerde TIA Portal v16 online teşhis yaptım; ET 200S PII sınırını 128 Bayttan 1024 Bayta genişleterek Keyence kablosuz barkod okuyucu GSDML PROFINET veri kilitlenmesini çözdüm.",
        "ABB endüstriyel punta kaynak robotlarında End-Effector adaptör revizyonu, TCP kalibrasyonu ve sensör/kablo arıza teşhisi süreçlerini yürüttüm.",
        "MTTR ve duruş (Downtime) takibini dijitalleştiren Excel VBA makro yazılımını devreye aldım; 360° 4 yönlü Edge IPC SCADA/Andon fizibilitesini hazırladım."
      ],
      "skills": ["Siemens PLC", "PROFINET GSDML", "ABB Robot TCP", "IATF 16949", "Excel VBA"]
    },
    {
      "id": "exp-2",
      "role": "Mekatronik & İmalat Stajyeri",
      "company": "SAES Makina San. Tic. Ltd. Şti.",
      "period": "07/2025 – 08/2025 (24 İş Günü)",
      "type": "Staj",
      "location": "Gebze / Kocaeli",
      "description": "Ağır sanayi ve imalat makinelerinde tersine mühendislik, CAD/CAM takım yolu üretimi ve güç kumanda panosu devreye alma.",
      "highlights": [
        "Hasarlı endüstriyel parçaların hassas kumpas/mikrometre ölçümlerini alarak SolidWorks ve Siemens NX CAM ile üretim teknik resimlerini ve CNC takım yollarını hazırladım.",
        "DIN 6935 K-Faktörü sac büküm açınım ve mukavemet hesaplarını gerçekleştirdim.",
        "Schneider Altivar ATV930 (4kW–200kW) motor sürücüleri ve Yıldız-Üçgen kumanda devrelerinin kablolama, test ve devreye alma süreçlerini yürüttüm."
      ],
      "skills": ["SolidWorks", "Siemens NX CAM", "CNC Takım Yolu", "Schneider ATV930", "DIN 6935"]
    },
    {
      "id": "exp-3",
      "role": "Aviyonik & Gömülü Sistemler Ar-Ge Üyesi",
      "company": "VoltaROKET Takımı (TEKNOFEST)",
      "period": "10/2023 – 01/2025",
      "type": "Takım / TEKNOFEST",
      "location": "Kayseri, Türkiye",
      "description": "TEKNOFEST Yüksek İrtifa Roket Yarışması roket uçuş kontrol bilgisayarı (aviyonik) tasarımı, üretimi ve fırlatma yer istasyonu testleri.",
      "highlights": [
        "Altium Designer ile telemetri, GPS ve 6-DOF IMU sensör entegrasyonlu çok katmanlı uçuş kartı PCB tasarımlarını geliştirdim.",
        "STM32 C/C++ gömülü algoritmalarını yazarak irtifa tespiti, paraşüt ayrılma piroteknik zamanlaması ve telemetri veri iletimini sağladım.",
        "ROKETSAN standartlarında yer istasyonu RF entegrasyon ve simülasyon testlerini başarıyla tamamladım."
      ],
      "skills": ["Altium Designer", "STM32", "Aviyonik PCB", "Telemetri", "ROKETSAN Standartları"],
      "image": "/images/voltaroket-teami.jpg"
    },
    {
      "id": "exp-4",
      "role": "Mekanik & Tasarım Birimi Üyesi",
      "company": "VoltaTEAM Takımı (TEKNOFEST)",
      "period": "10/2022 – 10/2023",
      "type": "Takım / TEKNOFEST",
      "location": "Kayseri, Türkiye",
      "description": "TÜBİTAK Efficiency Challenge Elektromobil yarışında finalist olan elektrikli prototip yarış aracının mekanik tasarımı ve imalatı.",
      "highlights": [
        "SolidWorks ile elektrikli araç şasisi, süspansiyon geometrisi ve mekanik montaj modellemelerini yürüttüm.",
        "Hafif kompozit gövde kalıp ve vakum infüzyon imalat süreçlerinde aktif görev aldım.",
        "TÜBİTAK ve TEKNOFEST teknik kontrollerinden tam not alarak finalist olma başarısı elde ettik."
      ],
      "skills": ["SolidWorks", "Şasi Tasarımı", "Kompozit İmalat", "TÜBİTAK EC"],
      "image": "/images/voltateam-elektrikli-arac.png"
    }
  ],
  "education": [
    {
      "id": "edu-1",
      "degree": "Mekatronik Mühendisliği (Lisans Mezuniyet Aşaması)",
      "school": "Erciyes Üniversitesi, Mühendislik Fakültesi",
      "period": "2022 – 2026",
      "gpa": "Mezuniyet Aşaması",
      "details": "Mühendislik Projeleri: (MTU-1) Roket Uçuş Kontrol Bilgisayarı Tasarımı ve Üretimi, (MTU-2) Dört Ayaklı Mobil Robot Tasarımı ve Kontrol Sistemi, Bitirme Projesi: Kızılötesi (IR) Tabanlı IoT Taktik Oyun & Eğitim Platformu. Dersler: Kontrol Sistem Tasarımı, Sistem Dinamiği ve Analizi, Mikroişlemci ve Gömülü Sistemler, İşaretler ve Sistemler, Mekanik Titreşimler, Robotik, Bilgisayar Ağları."
    },
    {
      "id": "edu-2",
      "degree": "İngilizce Hazırlık Eğitimi (B2+ Düzeyi Tamamlandı)",
      "school": "Erciyes Üniversitesi Yabancı Diller Yüksekokulu",
      "period": "2021 – 2022",
      "gpa": "Başarılı",
      "details": "Teknik ve akademik İngilizce hazırlık eğitimi başarıyla tamamlandı."
    },
    {
      "id": "edu-3",
      "degree": "Lise Eğitimi (Fen & Matematik)",
      "school": "Ertuğrul Kurdoğlu Anadolu Lisesi",
      "period": "2017 – 2021",
      "gpa": "Mezun",
      "details": "Kocaeli / Çayırova."
    }
  ],
  "certifications": [
    {
      "id": "cert-1",
      "title": "CSWA - Certified Associate in Mechanical Design",
      "issuer": "Dassault Systèmes / TEKYAZ",
      "date": "Kasım 2023",
      "verificationNo": "C-9FZPEJB2XG",
      "badge": "Uluslararası Lisanslı"
    },
    {
      "id": "cert-2",
      "title": "TEKNOFEST Roket Yarışması Eğitim Programı",
      "issuer": "ROKETSAN",
      "date": "Eylül 2024",
      "verificationNo": "N2FsH0OgkSy29JFKpYKu/vjQpZzoiu+5",
      "badge": "Savunma Sanayii"
    },
    {
      "id": "cert-3",
      "title": "Uluslararası Efficiency Challenge Elektrikli Araç Finalistlik Belgesi",
      "issuer": "TÜBİTAK / TEKNOFEST",
      "date": "Ocak 2023",
      "verificationNo": "Finalist",
      "badge": "TÜBİTAK Derecesi"
    },
    {
      "id": "cert-4",
      "title": "Ansys Kampüste Konferansı & FEA Katılım Belgesi",
      "issuer": "Numesys / Ansys Elite Channel Partner",
      "date": "Ocak 2024",
      "verificationNo": "FEA Sertifikası",
      "badge": "ANSYS Analiz"
    },
    {
      "id": "cert-5",
      "title": "TEKNOFEST Roket Yarışması Yüksek İrtifa Katılım Belgesi",
      "issuer": "T3 Vakfı",
      "date": "2024",
      "verificationNo": "VoltaROKET Aviyonik",
      "badge": "TEKNOFEST Yüksek İrtifa"
    }
  ],
  "adminPin": "mikail4129"
};
