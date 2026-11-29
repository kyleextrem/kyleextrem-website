"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { siteConfig } from "@/lib/config/site";

declare global {
  interface Window {
    hbspt?: {
      forms: {
        create: (options: {
          region: string;
          portalId: string;
          formId: string;
          target: string;
        }) => void;
      };
    };
  }
}

export function HubSpotForm() {
  const formContainerRef = useRef<HTMLDivElement>(null);
  const hasCreatedForm = useRef(false);

  useEffect(() => {
    const createForm = () => {
      if (
        window.hbspt &&
        formContainerRef.current &&
        !hasCreatedForm.current
      ) {
        window.hbspt.forms.create({
          region: siteConfig.hubspot.region,
          portalId: siteConfig.hubspot.portalId,
          formId: siteConfig.hubspot.formId,
          target: "#hubspot-form",
        });
        hasCreatedForm.current = true;
      }
    };

    if (window.hbspt) {
      createForm();
    }
  }, []);

  return (
    <>
      <Script
        src="//js.hsforms.net/forms/embed/v2.js"
        strategy="lazyOnload"
        onLoad={() => {
          if (window.hbspt && formContainerRef.current && !hasCreatedForm.current) {
            window.hbspt.forms.create({
              region: siteConfig.hubspot.region,
              portalId: siteConfig.hubspot.portalId,
              formId: siteConfig.hubspot.formId,
              target: "#hubspot-form",
            });
            hasCreatedForm.current = true;
          }
        }}
      />
      <div ref={formContainerRef} id="hubspot-form" className="my-8" />
    </>
  );
}
