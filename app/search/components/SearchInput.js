import { fieldClassName } from "./fieldStyles";

export default function SearchInput({ value, onChange }) {
  return (
    <input
      type="search"
      name="player-search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="e.g. Notch"
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      spellCheck={false}
      aria-label="Minecraft player name"
      className={`${fieldClassName} w-full`}
    />
  );
}
