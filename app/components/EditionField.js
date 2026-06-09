const inputClassName =
  "rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-black outline-none ring-emerald-600 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";

export default function EditionField({ defaultValue = "java", value, onChange, name = "edition" }) {
  if (onChange) {
    return (
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={inputClassName}
        aria-label="Minecraft edition"
      >
        <option value="java">Java</option>
        <option value="bedrock">Bedrock</option>
      </select>
    );
  }

  return (
    <select
      name={name}
      defaultValue={defaultValue}
      className={inputClassName}
      aria-label="Minecraft edition"
    >
      <option value="java">Java</option>
      <option value="bedrock">Bedrock</option>
    </select>
  );
}
