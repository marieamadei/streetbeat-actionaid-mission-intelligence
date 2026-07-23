import type { Metadata } from "next";
import DemoWorkspace from "./DemoWorkspace";

export const metadata: Metadata = {
  title: "Demo | ActionAid Mission Intelligence",
  description:
    "Workspace dimostrativo Streetbeat per ActionAid, basato su dati pubblici e scenari operativi esplicitamente indicati.",
};

export default function DemoPage() {
  return <DemoWorkspace />;
}
