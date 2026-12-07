import { About } from "../site/about";
import { Cta } from "../site/cta";
import { Experience } from "../site/experience";
import { Certificates } from "../site/certificates";
import { Footer } from "../site/footer";
import { Header } from "../site/header";
import { Hero } from "../site/hero";
import { Projects } from "../site/projects";
import { profileSchema } from "../lib/seo";

export function generateStaticParams() {
  return [{ locale: "pt" }, { locale: "en" }];
}

export default async function LocalePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw === "en" ? "en" : "pt";
  return (
    <div className="relative">
      <Header locale={locale} />
      <main id="conteudo" tabIndex={-1} className="pt-14">
        <Hero locale={locale} />
        <About locale={locale} />
        <Projects locale={locale} />
        <Experience locale={locale} />
        <Certificates locale={locale} />
        <Cta locale={locale} />
      </main>
      <Footer locale={locale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
