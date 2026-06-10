export default function NavbarIndicator({ active }) {
  return (
    <span
      aria-hidden="true"
      className={`h-px w-[60%] origin-center rounded-full bg-emerald-600 transition-all duration-300 ease-in-out ${
        active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
      }`}
    />
  );
}
