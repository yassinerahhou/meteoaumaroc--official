import { NextResponse } from "next/server";
import { ADSENSE_PUBLISHER_ID } from "@/app/lib/adsense";

export async function GET() {
  const adsContent = [
    `google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT, f08c47fec0942fa0`,
    "google.com, pub-6652677798942334, DIRECT, f08c47fec0942fa0",
    "google.com, pub-5765744939525714, DIRECT, f08c47fec0942fa0",
    "google.com, pub-5069334614306556, DIRECT, f08c47fec0942fa0",
    "google.com, pub-2688796135692667, DIRECT, f08c47fec0942fa0",
  ].join("\n");

  return new NextResponse(adsContent, {
    headers: {
      "Content-Type": "text/plain",
      "Cache-Control": "public, max-age=0, s-maxage=0, must-revalidate",
    },
  });
}
