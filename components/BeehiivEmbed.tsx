"use client";

import { useEffect, useRef } from "react";

const BEEHIIV_FORM_ID = "62d44c8d-e4b3-4b2d-87a7-76bdc1e36ca7";
const BEEHIIV_LOADER_SRC =
  "https://subscribe-forms.beehiiv.com/v3/loader.js";
const BEEHIIV_ATTRIBUTION_SRC =
  "https://subscribe-forms.beehiiv.com/attribution.js";

export function BeehiivEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (
      !document.querySelector(
        `script[data-beehiiv-form="${BEEHIIV_FORM_ID}"]`
      )
    ) {
      const loader = document.createElement("script");
      loader.async = true;
      loader.src = BEEHIIV_LOADER_SRC;
      loader.setAttribute("data-beehiiv-form", BEEHIIV_FORM_ID);
      container.appendChild(loader);
    }

    if (!document.querySelector(`script[src="${BEEHIIV_ATTRIBUTION_SRC}"]`)) {
      const attribution = document.createElement("script");
      attribution.type = "text/javascript";
      attribution.async = true;
      attribution.src = BEEHIIV_ATTRIBUTION_SRC;
      document.body.appendChild(attribution);
    }
  }, []);

  return <div ref={containerRef} className="my-8" data-beehiiv-embed />;
}
