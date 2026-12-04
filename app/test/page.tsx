"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    goal: "",
    membership: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Something went wrong");
      }

      setMessage("Successfully submitted!");

      setForm({
        name: "",
        phone: "",
        email: "",
        age: "",
        goal: "",
        membership: "",
      });

    } catch (error) {
      console.error(error);
      setMessage("Failed to submit. Please try again.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4"
      >
        <h1 className="text-3xl font-bold">
          Gym Registration
        </h1>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <select
          name="goal"
          value={form.goal}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        >
          <option value="">
            Select your goal
          </option>

          <option value="Weight loss">
            Weight loss
          </option>

          <option value="Muscle gain">
            Muscle gain
          </option>

          <option value="Self defense">
            Self defense
          </option>

          <option value="Fitness">
            Fitness
          </option>
        </select>

        <select
          name="membership"
          value={form.membership}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        >
          <option value="">
            Select membership
          </option>

          <option value="1 month">
            1 month
          </option>

          <option value="3 months">
            3 months
          </option>

          <option value="6 months">
            6 months
          </option>

          <option value="12 months">
            12 months
          </option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white p-3 rounded disabled:opacity-50"
        >
          {loading
            ? "Submitting..."
            : "Submit"}
        </button>

        {message && (
          <p className="text-center">
            {message}
          </p>
        )}
      </form>
    </main>
  );
}