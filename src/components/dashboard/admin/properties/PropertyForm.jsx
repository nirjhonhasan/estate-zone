"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ImagePlus, Loader2, Save } from "lucide-react";
import { CATEGORIES, FACINGS, FURNISHING } from "@/lib/propertyOptions";
import { createProperty, updateProperty } from "@/lib/actions/adminProperties";

const input =
  "h-10 w-full rounded-xl border border-border bg-background/60 px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 [&_option]:bg-neutral-900";
const area =
  "w-full rounded-xl border border-border bg-background/60 px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60";

// Label + field
function Field({ label, required, hint, children, className = "" }) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-muted-foreground/70">{hint}</span>}
    </label>
  );
}

// A titled box
function Section({ title, text, children }) {
  return (
    <section className="rounded-2xl border border-border bg-card/60 p-5 sm:p-6">
      <h2 className="font-medium">{title}</h2>
      {text && <p className="mt-1 text-xs text-muted-foreground">{text}</p>}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

// One image link per line -> list
const toLines = (text) =>
  text
    .split(/[\n,]/)
    .map((s) => s.trim())
    .filter(Boolean);

// Add (no `property`) or edit (with `property`) a property
export default function PropertyForm({ property }) {
  const router = useRouter();
  const isEdit = Boolean(property);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imageText, setImageText] = useState(property?.images?.join("\n") ?? "");

  const previews = toLines(imageText)
    .filter((url) => url.startsWith("https://"))
    .slice(0, 12);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Collect the form values
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    setLoading(true);
    const result = isEdit ? await updateProperty(property.id, data) : await createProperty(data);
    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    router.push("/dashboard/properties");
  }

  const v = property ?? {};

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <p className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300 animate-in fade-in">
          {error}
        </p>
      )}

      <Section title="Basic info" text="What visitors see first.">
        <Field label="Title" required className="sm:col-span-2">
          <input
            name="title"
            defaultValue={v.title}
            required
            minLength={5}
            maxLength={120}
            placeholder="Modern apartment in Gulshan"
            className={input}
          />
        </Field>
        <Field label="Description" className="sm:col-span-2">
          <textarea
            name="description"
            defaultValue={v.description}
            rows={5}
            maxLength={3000}
            placeholder="Describe the home, the area and what makes it special."
            className={area}
          />
        </Field>
      </Section>

      <Section title="Price and type">
        <Field label="Price (৳)" required hint="For rent: the monthly rent.">
          <input
            name="price"
            type="number"
            min={1}
            defaultValue={v.price}
            required
            placeholder="8500000"
            className={input}
          />
        </Field>
        <Field label="Purpose" required>
          <select name="purpose" defaultValue={v.purpose ?? "sale"} className={input}>
            <option value="sale">For sale</option>
            <option value="rent">For rent</option>
          </select>
        </Field>
        <Field label="Category" required>
          <select
            name="category"
            defaultValue={v.category ?? "apartment"}
            className={`${input} capitalize`}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <label className="flex items-center gap-3 self-end rounded-xl border border-border px-3 py-2.5 text-sm">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={v.featured}
            className="size-4 accent-primary"
          />
          Featured (shows a star)
        </label>
      </Section>

      <Section title="Location">
        <Field label="City" required>
          <input name="city" defaultValue={v.city} required placeholder="Dhaka" className={input} />
        </Field>
        <Field label="Area">
          <input name="area" defaultValue={v.area} placeholder="Gulshan" className={input} />
        </Field>
      </Section>

      <Section
        title="Details"
        text="Leave empty what doesn't apply (for example, bedrooms for land)."
      >
        <div className="grid grid-cols-2 gap-4 sm:col-span-2 lg:grid-cols-5">
          <Field label="Bedrooms">
            <input
              name="bedrooms"
              type="number"
              min={0}
              defaultValue={v.bedrooms}
              className={input}
            />
          </Field>
          <Field label="Bathrooms">
            <input
              name="bathrooms"
              type="number"
              min={0}
              defaultValue={v.bathrooms}
              className={input}
            />
          </Field>
          <Field label="Size (sqft)">
            <input name="size" type="number" min={0} defaultValue={v.size} className={input} />
          </Field>
          <Field label="Year built">
            <input
              name="yearBuilt"
              type="number"
              min={1900}
              max={2100}
              defaultValue={v.yearBuilt}
              className={input}
            />
          </Field>
          <Field label="Parking">
            <input
              name="parking"
              type="number"
              min={0}
              defaultValue={v.parking}
              className={input}
            />
          </Field>
        </div>
        <Field label="Furnishing">
          <select name="furnished" defaultValue={v.furnished ?? ""} className={input}>
            <option value="">Not set</option>
            {FURNISHING.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Facing">
          <select name="facing" defaultValue={v.facing ?? ""} className={input}>
            <option value="">Not set</option>
            {FACINGS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Features"
          hint="One per line, e.g. Lift, Generator backup, Swimming pool"
          className="sm:col-span-2"
        >
          <textarea
            name="amenities"
            defaultValue={v.amenities?.join("\n")}
            rows={4}
            className={area}
          />
        </Field>
      </Section>

      <Section
        title="Photos"
        text="Paste image links (https://...), one per line. The first one is the cover photo."
      >
        <Field label="Image links" required className="sm:col-span-2">
          <textarea
            name="images"
            value={imageText}
            onChange={(e) => setImageText(e.target.value)}
            rows={4}
            placeholder={"https://images.unsplash.com/photo-...\nhttps://..."}
            className={`${area} font-mono text-xs`}
          />
        </Field>
        {/* Live preview */}
        <div className="grid grid-cols-3 gap-2 sm:col-span-2 sm:grid-cols-6">
          {previews.map((url, i) => (
            <div
              key={url + i}
              className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted"
            >
              <Image src={url} alt="" fill unoptimized sizes="120px" className="object-cover" />
              {i === 0 && (
                <span className="absolute bottom-1 left-1 rounded-full bg-primary px-2 text-[9px] font-bold text-black">
                  COVER
                </span>
              )}
            </div>
          ))}
          {previews.length === 0 && (
            <div className="col-span-3 flex aspect-[3/1] items-center justify-center gap-2 rounded-xl border border-dashed border-border text-xs text-muted-foreground sm:col-span-6 sm:aspect-[6/1]">
              <ImagePlus className="size-4" /> Photos will show here
            </div>
          )}
        </div>
      </Section>

      {/* Buttons */}
      <div className="sticky bottom-0 -mx-4 flex justify-end gap-2 border-t border-border bg-background/90 px-4 py-4 backdrop-blur-xl md:-mx-8 md:px-8">
        <Link
          href="/dashboard/properties"
          className="inline-flex h-10 items-center rounded-xl border border-border px-4 text-sm transition-colors hover:border-primary/50"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60"
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
          {isEdit ? "Save changes" : "Add property"}
        </button>
      </div>
    </form>
  );
}
