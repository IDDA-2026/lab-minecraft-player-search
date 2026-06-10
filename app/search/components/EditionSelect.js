import { fieldClassName } from "./fieldStyles";

const editions = [
  { value: "java", label: "Java" },
  { value: "bedrock", label: "Bedrock" },
];

export default function EditionSelect({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="Minecraft edition"
      className={`${fieldClassName} edition-select w-full cursor-pointer appearance-none sm:w-36`}
    >
      {editions.map(({ value: edition, label }) => (
        <option key={edition} value={edition}>
          {label}
        </option>
      ))}
    </select>
  );
}
