import profile from "../assets/profile.{jpg,jpeg,png,webp}";
import "./ProfileImage.css";

export default function ProfileImage({ size = 240, alt = "Krushna Navale, Full-Stack Java Developer" }) {
  const photos = import.meta.glob("../assets/profile.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});
  return (
    <div className="profile" style={{ "--size": `${size}px` }}>
      <div className="profile__glow" aria-hidden="true" />
      <img
        className="profile__img"
        src={profile}
        alt={alt}
        width={size}
        height={size}
        fetchpriority="high"
        decoding="async"
      />
    </div>
  );
}