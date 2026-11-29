import {
  InstagramIcon,
  TwitterIcon,
} from "@/components/SocialIcons";
import { siteConfig } from "@/lib/config/site";

const socials = [
  {
    label: "X",
    href: siteConfig.social.x,
    Icon: TwitterIcon,
  },
  {
    label: "Instagram",
    href: siteConfig.social.instagram,
    Icon: InstagramIcon,
  },
] as const;

type SocialLinksProps = {
  className?: string;
  variant?: "icons" | "text";
};

export function SocialLinks({
  className = "",
  variant = "icons",
}: SocialLinksProps) {
  if (variant === "text") {
    return (
      <p className={`text-foreground ${className}`}>
        {socials.map((social, index) => (
          <span key={social.href}>
            {index > 0 && <span className="text-muted"> · </span>}
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline hover:underline"
            >
              {social.label}
            </a>
          </span>
        ))}
      </p>
    );
  }

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {socials.map(({ label, href, Icon }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="text-muted no-underline hover:underline"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
