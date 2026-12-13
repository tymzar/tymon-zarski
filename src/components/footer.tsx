import { DATA } from "@/data/resume";

export function Footer() {
  const socials = Object.values(DATA.contact.social).filter(
    (social) => social.navbar,
  );

  return (
    <footer className="mt-16 flex flex-col gap-4 border-t border-separator pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {DATA.name}
      </p>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        <li>
          <a href={DATA.cvUrl} target="_blank" rel="noopener" className="hover:text-foreground">
            CV
          </a>
        </li>
        {socials.map((social) => (
          <li key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              {social.name}
            </a>
          </li>
        ))}
        <li>
          <a
            href="https://github.com/tymzar/tymon-zarski"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            Source
          </a>
        </li>
      </ul>
    </footer>
  );
}
