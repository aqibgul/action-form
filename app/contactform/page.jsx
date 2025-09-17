"use client";
import React from "react";
import { useActionState } from "react";

//export const dynamic = "force-dynamic";
import { contactAction } from "./contact.action.jsx";
export const FormPage = () => {
  const [state, formAction, isPending] = useActionState(contactAction, null);

  // const [doctors] = await db.execute("SELECT * FROM doctors");
  // console.log(doctors);
  // const [state, formAction, isPending] = useActionState(contactAction, null);

  return (
    <>
      <div className="mt-4">
        <form
          className="flex flex-col  gap-4 max-w-md mx-auto bg-gray-100 p-6 rounded shadow"
          action={formAction}
        >
          <h1 className="text-3xl font-bold mt-4 text-center ">Contact Form</h1>
          <label className="flex flex-col">
            Name:
            <input
              type="text"
              name="name"
              className="border p-2 rounded mt-1"
              required
            />
          </label>
          <label className="flex flex-col">
            Email:
            <input
              type="email"
              name="email"
              className="border p-2 rounded mt-1"
              required
            />
          </label>
          <label className="flex flex-col">
            Specialization:
            <input
              type="text"
              name="specialization"
              className="border p-2 rounded mt-1"
              required
            />
          </label>
          <label className="flex flex-col">
            Phone:
            <input
              type="text"
              name="phone"
              className="border p-2 rounded mt-1"
              required
            />
          </label>
          <label className="flex gap-1.5  ">
            Gender :
            <input
              className="ml-4 accent-green-700 "
              type="radio"
              id="male"
              value="Male"
              name="gender"
              required
            />
            <label htmlFor="male">Male</label>
            <input
              className=" accent-green-700 "
              type="radio"
              id="female"
              value="Female"
              name="gender"
              required
            />
            <label htmlFor="female"> Female</label>
            <input
              className=" accent-green-700 "
              type="radio"
              id="other"
              value="other"
              name="gender"
              required
            />
            <label htmlFor="other"> Other</label>
          </label>

          <button
            type="submit"
            className="bg-green-500 text-white p-2 rounded mt-4"
            disabled={isPending}
          >
            {isPending ? "Submitting..." : "Submit"}
          </button>
        </form>
        <section className="max-w-md mx-auto mt-4 text-center">
          {state && (
            <p
              className={`p-2.5 bg-gray-200 text-2xl ${
                state.success ? "text-green-600" : "text-red-600"
              }`}
            >
              {state.message}
            </p>
          )}
        </section>
      </div>

      {/* <div className="  ">
        {
          <ul className="  bg-amber-100">
            {doctors.map((doctor) => (
              <li className="border-4 m-2.5 p-4 min-w-1/3" key={doctor.id}>
                <h1>{doctor.id}</h1>
                {doctor.name} - {doctor.email}
                <br />
                {doctor.specialization}
                <br />
                {doctor.phone}
              </li>
            ))}
          </ul>
        }
      </div> */}
    </>
  );
};
