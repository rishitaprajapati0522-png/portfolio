import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const filename = formData.get("filename"); // e.g., "PXL_20260425_094949335.MP (1).jpg"

    if (!file || !filename) {
      return NextResponse.json(
        { error: "File and filename are required." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    // We assume all images go to /public/images/activities/ for this feature.
    const filepath = path.join(
      process.cwd(),
      "public",
      "images",
      "activities",
      filename
    );

    // Write file securely (this replaces the existing file)
    fs.writeFileSync(filepath, buffer);

    return NextResponse.json({ success: true, message: "File replaced successfully." });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload file." },
      { status: 500 }
    );
  }
}
