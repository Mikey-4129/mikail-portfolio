import { NextResponse } from "next/server";
import { getPortfolioData } from "@/lib/storage";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { pin } = body;

    const data = getPortfolioData();
    const correctPin = data.adminPin || "mikail4129";

    if (pin === correctPin) {
      // In production, we can also set an HTTP-only cookie
      return NextResponse.json({
        success: true,
        message: "Giriş başarılı",
        token: Buffer.from(`admin:${Date.now()}:${correctPin}`).toString("base64")
      });
    }

    return NextResponse.json(
      { success: false, message: "Geçersiz Admin Şifresi / PIN" },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Sunucu hatası" },
      { status: 500 }
    );
  }
}
