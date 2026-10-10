import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MİKAİL GÜNER | Mekatronik Mühendisi | Aviyonik, Gömülü Donanım & Sistem Mühendisliği",
  description:
    "Erciyes Üniversitesi Mekatronik Mühendisi. TEKNOFEST Yüksek İrtifa Roket Aviyonikleri (VoltaROKET), çok katmanlı Altium PCB tasarımı, RP2040/STM32/ESP32 gömülü sistemler, FSM sensör füzyonu ve ANSYS FEA analizleri.",
  keywords: [
    "Mikail Güner",
    "Mekatronik Mühendisi",
    "Gömülü Sistemler",
    "Aviyonik",
    "Altium Designer",
    "STM32",
    "Raspberry Pi Pico 2",
    "ESP32",
    "SolidWorks CSWA",
    "ANSYS FEA",
    "Sensör Füzyonu",
    "TEKNOFEST VoltaROKET",
    "Savunma Sanayii"
  ],
  authors: [{ name: "Mikail Güner" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
