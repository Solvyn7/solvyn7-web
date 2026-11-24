import { serviceOptions } from "./forms";

const descriptions = [
  "Give your product a clear visual identity, typography system, and practical design tokens.",
  "Turn a concept into user flows, interactive interface designs, and a clickable prototype.",
  "Build a fast marketing site or full-stack web application around the work it needs to do.",
  "Build modern Android experiences for phones and tablets using Kotlin and Jetpack Compose.",
  "Build desktop tools for specialized workflows, local files, and processes that need to run offline.",
  "Connect AI and existing tools to classify incoming requests, summarize documents, and route work for human review.",
  "Prepare your Android application, metadata, and listing assets for Google Play release.",
  "Integrate secure payment gateways, recurring subscriptions, and invoicing into your product.",
  "Fix defects, update dependencies, and improve reliability with documented releases your team can maintain.",
];

export const serviceCatalog = descriptions.map((description, index) => {
  const title = serviceOptions[index];
  return {
    title,
    description,
    id: title.toLowerCase().replaceAll(" ", "-"),
  };
});
