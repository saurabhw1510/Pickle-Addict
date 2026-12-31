import { Instagram } from "lucide-react";
import { brand } from "../data/content";
import "./FloatingInstagram.css";

export default function FloatingInstagram() {
  return (
    <a
      className="floating-instagram"
      href={brand.instagram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit Pickle Addict on Instagram (new tab)"
    >
      <Instagram size={23} strokeWidth={2} aria-hidden="true" />
    </a>
  );
}
