import { serviceOptions } from "./forms";

const descriptions = [
  "Define your logo, colors, and typography, with guidelines your team can use.",
  "Turn a concept into user flows, interactive interface designs, and a clickable prototype.",
  "Build a fast marketing site or full-stack web application around the work it needs to do.",
  "Design and build Android apps for phones and tablets.",
  "Build desktop tools for specialized workflows, local files, and processes that need to run offline.",
  "Connect AI and existing tools to classify incoming requests, summarize documents, and route work for human review.",
  "Prepare your Android application, metadata, and listing assets for Google Play release.",
  "Set up and test payments or recurring subscriptions with the provider agreed in your scope.",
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
