import { NextRequest, NextResponse } from "next/server";
import { RSVPData } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body: RSVPData = await request.json();

    // Validate required fields
    if (!body.name || !body.dinnerAttendance || !body.track) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Prepare data for Google Sheets
    const sheetsData = {
      timestamp: new Date().toISOString(),
      track: body.track,
      name: body.name,
      weddingAttendance: body.weddingAttendance || "na",
      dinnerAttendance: body.dinnerAttendance,
      dinnerPax: body.dinnerPax || "",
      notes: body.notes || "",
      // Include the API token for Google Apps Script verification
      token: process.env.RSVP_API_TOKEN,
    };

    // Send to Google Apps Script Web App
    const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;

    if (!scriptUrl) {
      console.error("GOOGLE_APPS_SCRIPT_URL not configured");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(sheetsData),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Google Apps Script error:", errorText);
      throw new Error("Failed to save to Google Sheets");
    }

    const result = await response.json();

    return NextResponse.json({
      success: true,
      message: "RSVP submitted successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error processing RSVP:", error);
    return NextResponse.json(
      { error: "Failed to process RSVP" },
      { status: 500 }
    );
  }
}
