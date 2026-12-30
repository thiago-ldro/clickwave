import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "./style.css";
import "./company.css";
export const metadata = {
  title: "CLICKWAVE DIGITAL — Agência Digital",
  description:
    "Sites, branding, tráfego pago e automação. Conheça as soluções da CLICKWAVE e conte sobre seu próximo projeto.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
