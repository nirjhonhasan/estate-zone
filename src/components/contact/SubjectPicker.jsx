import { subjects } from "./contactInfo";

// Topic buttons. They are real radio inputs, so FormData reads them as "subject".
export default function SubjectPicker() {
  return (
    <div className="flex flex-wrap gap-2">
      {subjects.map((subject, i) => (
        <label key={subject} className="cursor-pointer">
          <input
            type="radio"
            name="subject"
            value={subject}
            defaultChecked={i === 0}
            className="peer sr-only"
          />
          <span className="block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60 transition-all hover:border-white/25 hover:text-white peer-checked:border-primary peer-checked:bg-primary peer-checked:font-medium peer-checked:text-black peer-focus-visible:ring-2 peer-focus-visible:ring-primary/50">
            {subject}
          </span>
        </label>
      ))}
    </div>
  );
}
