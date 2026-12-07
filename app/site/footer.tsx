import { profile } from "../data/profile";
import { Meta } from "../components/badge";
import { BrandLogo } from "../components/brand-logo";
import type { Locale } from "../i18n";
import { getTranslations } from "../i18n";

export const Footer = ({ locale = "pt" }: { locale?: Locale }) => {
  const t = getTranslations(locale);
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="frame flex flex-col gap-2 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <span aria-hidden="true">
            <BrandLogo variant="mark" />
          </span>
          <p className="text-xs text-muted">
            © {year} {profile.name} · {t.rights}
          </p>
        </div>
        <Meta>São Paulo, BR · UTC-3</Meta>
      </div>
    </footer>
  );
};
