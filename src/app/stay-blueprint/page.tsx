import type { Metadata } from "next";
import { StayBlueprint } from "./stay-blueprint";
import "./stay-blueprint.css";

export const metadata: Metadata = {
  title: "Design Your Stay",
  description: "Create a personal Hotel Le' Confidentiel arrival, sleep, dining and privacy blueprint before you reach Arua.",
  alternates: { canonical: "/stay-blueprint" },
};

export default function StayBlueprintPage() {
  return <StayBlueprint />;
}
