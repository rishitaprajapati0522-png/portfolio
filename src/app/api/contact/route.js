import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Configure the Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 1. Send the email to yourself with the details
    const mailToSelf = {
      from: process.env.EMAIL_USER,
      to: "prajapatirishita220505@gmail.com",
      subject: `New Contact Request from ${name}`,
      text: `You have received a new message from your portfolio contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <h3>New Contact Request</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    };

    // 2. Send the thank-you email to the sender
    const mailToSender = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Thank you for contacting me!",
      text: `Hi ${name},\n\nThank you for reaching out to me! I have received your message and will get back to you as soon as possible.\n\nBest regards,\nRishita Prajapati\nAI Engineer & ML Developer`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto;">
          <h2>Thank you for your message, ${name}!</h2>
          <p>I have successfully received your inquiry and will get back to you as soon as possible.</p>
          <p>Here is a copy of your message:</p>
          <blockquote style="border-left: 4px solid #00e5ff; padding-left: 10px; color: #555;">
            ${message.replace(/\n/g, "<br>")}
          </blockquote>
          <br />
          <p>Best regards,</p>
          <p><strong>Rishita Prajapati</strong><br/>AI Engineer & ML Developer</p>
        </div>
      `,
    };

    // Send both emails
    await transporter.sendMail(mailToSelf);
    await transporter.sendMail(mailToSender);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please check server logs." },
      { status: 500 }
    );
  }
}
