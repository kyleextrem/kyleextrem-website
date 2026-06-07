import {
  InstagramIcon,
  LinkedInIcon,
  TwitterIcon,
} from "@/components/SocialIcons";

const socials = [
  {
    label: "Twitter / X",
    href: "https://x.com/exodzs",
    Icon: TwitterIcon,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/kyleextrem",
    Icon: InstagramIcon,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/kyleextrem",
    Icon: LinkedInIcon,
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
              {social.label === "Twitter / X" ? "Twitter/X" : social.label}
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
