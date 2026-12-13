// Photo lives at src/assets/profile.jpeg (jpg, jpeg, png and webp all work).
// If no photo is found, initials are shown, so the page never breaks.
const photos = import.meta.glob("../assets/profile.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
const photo = Object.values(photos)[0];

export default function ProfileImage({ name, size = 132, className = "" }) {
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className={`group relative aspect-square shrink-0 ${className}`}
  style={{ width: size, maxWidth: "100%" }}>
      {/* gradient halo behind the photo */}
      <div
        aria-hidden="true"
        className="absolute -inset-1.5 rounded-full bg-[conic-gradient(from_180deg,var(--teal),var(--amber),var(--teal))] opacity-60 blur-md transition-opacity duration-300 group-hover:opacity-100"
      />
      {photo ? (
        <img
          src={photo}
          alt={`Portrait of ${name}`}
          width={size}
          height={size}
          fetchpriority="high"
          decoding="async"
          className="relative h-full w-full rounded-full object-cover ring-4 ring-bg"
        />
      ) : (
        <div className="relative grid h-full w-full place-items-center rounded-full bg-soft text-3xl font-extrabold text-accent ring-4 ring-bg">
          {initials}
        </div>
      )}
    </div>
  );
}