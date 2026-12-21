"use client";
import { toast } from "sonner";
export default function Contact() {
  return (
    <main className="page-container py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-extrabold">Contact EstateValue</h1>
        <p className="mt-3 text-slate-500">
          Questions about the demonstration platform? Send a message.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Message received for this demonstration");
            e.currentTarget.reset();
          }}
          className="card mt-8 space-y-4 p-6"
        >
          {["Name", "Email", "Subject"].map((x) => (
            <input
              required
              key={x}
              type={x === "Email" ? "email" : "text"}
              placeholder={x}
              className="w-full rounded-xl border border-slate-200 px-4 py-3"
            />
          ))}
          <textarea
            required
            rows={5}
            placeholder="Message"
            className="w-full rounded-xl border border-slate-200 px-4 py-3"
          />
          <button className="btn-primary">Send message</button>
        </form>
      </div>
    </main>
  );
}
