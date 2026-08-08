"use client";

import { MessageCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { brand, getWhatsAppUrl } from "@/content/brand";

const items = [
  "Couple frame",
  "Nameplate",
  "Rose preservation",
  "Pendant or jewellery",
  "Clock or decor",
  "Tray, thali, or palette",
];

export function OrderForm() {
  const [item, setItem] = useState(items[0]);
  const [occasion, setOccasion] = useState("");
  const [dateNeeded, setDateNeeded] = useState("");
  const [details, setDetails] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = [
      "Hi Resin Eleganceee, I want to place a custom resin order.",
      `Item: ${item}`,
      occasion ? `Occasion: ${occasion}` : "",
      dateNeeded ? `Date needed: ${dateNeeded}` : "",
      details ? `Details: ${details}` : "",
      "Please share options and pricing.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm text-coal/75" htmlFor="item">
          What would you like made?
        </label>
        <select
          id="item"
          value={item}
          onChange={(event) => setItem(event.target.value)}
          className="h-12 w-full rounded-xl border border-coal/20 bg-porcelain px-4 text-base outline-none transition focus:border-gold"
        >
          {items.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-coal/75" htmlFor="occasion">
            Occasion
          </label>
          <input
            id="occasion"
            value={occasion}
            onChange={(event) => setOccasion(event.target.value)}
            placeholder="Anniversary, birthday, wedding"
            className="h-12 w-full rounded-xl border border-coal/20 bg-porcelain px-4 text-base outline-none transition placeholder:text-coal/40 focus:border-gold"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-coal/75" htmlFor="dateNeeded">
            Date needed
          </label>
          <input
            id="dateNeeded"
            type="date"
            value={dateNeeded}
            onChange={(event) => setDateNeeded(event.target.value)}
            className="h-12 w-full rounded-xl border border-coal/20 bg-porcelain px-4 text-base outline-none transition focus:border-gold"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm text-coal/75" htmlFor="details">
          Tell me the idea
        </label>
        <textarea
          id="details"
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          placeholder="Names, colors, photo count, flower details, size, or budget"
          rows={4}
          className="w-full resize-none rounded-xl border border-coal/20 bg-porcelain px-4 py-3 text-base outline-none transition placeholder:text-coal/40 focus:border-gold"
        />
      </div>

      <button
        type="submit"
        className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-base font-semibold text-porcelain shadow-glow transition hover:bg-rose focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-porcelain"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        Send on WhatsApp
        <Send className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </button>

      <p className="text-center text-sm text-coal/60">
        You can also call or message {brand.phoneDisplay}.
      </p>
    </form>
  );
}
