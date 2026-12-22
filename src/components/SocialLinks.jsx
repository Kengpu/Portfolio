import { SOCIAL_LINKS } from "../utils/contactcontent.js";

function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3">
      {SOCIAL_LINKS.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            title={link.name}
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-paper bg-black/60 transition-colors hover:bg-paper"
          >
            <img src={link.icon} alt="" className="h-5 w-5 object-contain brightness-0 invert group-hover:invert-0" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default SocialLinks;
