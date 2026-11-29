export const siteConfig = {
  name: "Kyle Extrem",
  siteUrl: "https://www.kyleextrem.com",
  description:
    "Kyle Extrem runs Newcastle Digest, Testimo and Digest Studio in Newcastle, NSW, and writes The Working File.",

  stats: {
    digestSubscribers: "7,680+",
    digestOpenRate: "55%",
    digestInstagram: "5,400", // [KYLE TO CONFIRM: which handle?]
    asOf: "15 Nov 2026",
  },

  links: {
    newcastleDigest: "https://www.newcastledigest.com",
    newcastleDigestAdvertise: "https://www.newcastledigest.com/work",
    testimo: "https://www.testimo.com.au",
    digestStudio: "https://www.digeststudio.com.au",
    workingFile: "https://working-file.beehiiv.com",
  },

  social: {
    x: "https://x.com/kyledigestmedia",
    instagram: "https://instagram.com/kyleextrem",
    // LinkedIn intentionally omitted per Kyle's request
  },

  beehiiv: {
    workingFileFormId: "62d44c8d-e4b3-4b2d-87a7-76bdc1e36ca7",
  },

  hubspot: {
    // TODO: Kyle to provide actual values
    portalId: "HUBSPOT_PORTAL_ID",
    formId: "HUBSPOT_FORM_ID",
    region: "HUBSPOT_REGION",
  },

  author: {
    name: "Kyle Extrem",
    email: "kyle@newcastledigest.com", // [KYLE TO CONFIRM: still the preferred public email?]
  },
} as const;
