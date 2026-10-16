

const SPECIALITIES = ['Cardiology', 'Dermatology', 'Pediatrics', 'Neurology', 'Dentistry', 'Psychiatry'];

type Props = {
  selected: string;
  onSelect: (speciality: string) => void;
};

function SpecialityChips({ selected, onSelect }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-xs font-semibold tracking-[0.12em] text-ink-muted">POPULAR SPECIALITIES</div>
      <div className="flex flex-wrap gap-2.5">
        {SPECIALITIES.slice(0, 6).map((s) => {
          const on = selected === s;
          return (
            <button
              key={s}
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(on ? '' : s)}
              className={`rounded-full border px-[18px] py-2.5 text-sm font-semibold ${
                on ? 'border-brand bg-brand text-white' : 'border-brand-line bg-white text-brand hover:bg-brand-soft'
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SpecialityChips