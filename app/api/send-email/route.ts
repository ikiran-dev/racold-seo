import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, service, message, address, pincode } = body;

    // Validation
    if (!name || !phone || !service || !address || !pincode) {
      return NextResponse.json(
        { error: "Name, phone, service, address, and pincode are required" },
        { status: 400 }
      );
    }

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"${process.env.EMAIL_NAME}" <${process.env.EMAIL}>`,
      to: process.env.RECIPIENT_EMAIL,
      cc: "ikiranrockrzz@gmail.com",  
      subject: `New Service Request from ${name}`,
      text: `
New Service Enquiry

Name: ${name}
Phone: ${phone}
Service: ${service}
Address: ${address}
Pincode: ${pincode}

Message:
${message || "No message provided"}

-- End of enquiry --
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
    });
  } catch (err) {
    console.error("Email error:", err);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
