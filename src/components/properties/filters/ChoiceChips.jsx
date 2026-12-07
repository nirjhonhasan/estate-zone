// Round "pill" choices (radio buttons). Only one can be picked.
//   <ChoiceChips name="purpose" options={[{ label, value }]} defaultValue="" />
export default function ChoiceChips({ name, options, defaultValue = "" }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <label key={option.value} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={option.value}
            defaultChecked={option.value === defaultValue}
            className="peer sr-only"
          />
          <span className="block rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/70 capitalize transition-all peer-checked:border-primary peer-checked:bg-primary peer-checked:font-semibold peer-checked:text-black peer-focus-visible:ring-2 peer-focus-visible:ring-primary/50 hover:border-white/30">
            {option.label}
          </span>
        </label>
      ))}
    </div>
  );
}
