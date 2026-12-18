import type { Metadata } from "next";
import Home from "./home";

export const metadata: Metadata = {
  title: "CEMITEC",
  description:
    "Conoce la propuesta formativa de Cemitec Perú: cursos técnicos, modalidades de estudio y certificados.",
  openGraph: {
    title: "CEMITEC",
    description:
      "Explora los espacios de capacitación técnica de Cemitec Perú.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Page() {
  return <Home />;
}
