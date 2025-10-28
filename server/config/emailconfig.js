import nodemailer from "nodemailer";
import { PASS_EMAIL, USER_EMAIL } from "./env.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: USER_EMAIL,
    pass: PASS_EMAIL,
  },
});

export const sendEmail = async (to, subject, text) => {
  try {
    const mailOptions = {
      from: USER_EMAIL,
      to,
      subject,
      text,
    };
    const info = await transporter.sendMail(mailOptions);
    console.log("Correo enviado:", info.response);
    return info;
  } catch (error) {
    console.error("Error enviando el correo:", error.message);
    throw new Error("Error al enviar el email");
  }
};
