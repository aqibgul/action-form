"use server";
import { db } from "@/config/db";

export const contactAction = async (previousState, formData) => {
  try {
    const { name, email, specialization, phone, gender } =
      Object.fromEntries(formData);
    console.log(name, email, specialization, phone, gender);
    await db.execute(
      "insert into doctors (name, email,  gender,specialization, phone) values (?,?,?,?,?)",
      [name, email, gender, specialization, phone]
    );
    return { success: true, message: "Form submitted successfully" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "Form submission failed" };
  }
};
