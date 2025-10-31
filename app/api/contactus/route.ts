import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    // Parse the request body
    const { fullName, email, phoneNumber, countryCode, subject, message } =
      await req.json();

    // Validate input
    if (!fullName || !email || !phoneNumber || !subject || !message) {
      return new Response(
        JSON.stringify({ message: "All fields are required" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Create transporter object
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // Use environment variables
        pass: process.env.EMAIL_PASS, // App password if using Gmail
      },
    });

    // Email options
    const mailOptions = {
      from: process.env.EMAIL_USER, // Must match authenticated email
      to: "chillpills313@gmail.com",
      subject: subject,
      text: `
        You have received a message from ${fullName} (${email}):

        Message: 
        ${message}

        Phone Number: (${countryCode}) ${phoneNumber}
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Return success response
    return new Response(
      JSON.stringify({ message: "Message sent successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
    // } catch (error) {
    //   console.error("Error sending email:", error);
    //   return new Response(
    //     JSON.stringify({
    //       message: "Failed to send message",
    //       error: (error as any).message,
    //     }),
    //     {
    //       status: 500,
    //       headers: { "Content-Type": "application/json" },
    //     }
    //   );
    // }
  } catch (error: unknown) {
    console.error("Error sending email:", error);
    let errorMessage = "Unknown error";

    // Narrow the type to Error if possible
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return new Response(
      JSON.stringify({
        message: "Failed to send message",
        error: errorMessage,
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
