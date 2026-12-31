import { Hero } from "@/views/hero";
import { LogoMarquee } from "@/views/logo-marquee";
import { About } from "@/views/about";
import { Showcase } from "@/views/showcase";
import { Works } from "@/views/works";
import { Agencia360 } from "@/views/agencia-360";
import { Eines } from "@/views/arrels";
import { CtaFranja } from "@/views/cta-franja";
import { ContactForm } from "@/views/contact-form";
import { SiteFooter } from "@/views/site-footer";
import { SiteNav } from "@/views/site-nav";
import { Reviews } from "@/views/reviews";
import { Team } from "@/views/team";
import { Diferencial } from "@/views/diferencial";
import { HomeFaq } from "@/views/home-faq";
import { Method } from "@/views/method";
import { methodContent } from "@/data/mocks/method";
import { contactContent, footerContent } from "@/data/mocks/contact";
import { homeContent, preloaderContent, type HomeContent } from "@/data/mocks/home";
import { Preloader } from "@/components/common/preloader";
import { RobotProvider, RobotView } from "@/components/common/robot-view";
import { getI18n } from "@/i18n/server";
import { VideoCinema } from "@/views/video-cinema";
import { HomeReferent } from "@/views/home-referent";

export interface HomeViewProps {
  content?: HomeContent;
  robot?: boolean;
}

export const HomeView = ({ content = homeContent, robot = false }: HomeViewProps) => {
  const { T, t } = getI18n();
  const { hero, logos, about, showcase, works, nav, team } = T(content);
  // Les ressenyes són paraules dels clients: es mostren tal com les van escriure
  const reviews = { ...T({ ...content.reviews, items: [] }), items: content.reviews.items };
  return (
    <RobotProvider robot={robot}>
      {robot && <RobotView />}
      <Preloader markSrc="/assets/altitud/simbol.svg" label={t("Carregant")} {...preloaderContent} />
      <SiteNav {...nav} navLabel={t("Principal")} />
      <main id="top" className="w-full bg-hero-page">
        <Hero content={hero} />
      <LogoMarquee content={logos} />
      <Reviews content={reviews} />
      <About content={about} labelId={about.labelId} />
      <Showcase content={showcase} />
      <CtaFranja titol="No saps per on començar?" text="Explica'ns què necessites en 1 minut. Et responem en menys de 24 h, sense compromís." />
      <Eines />
      <Diferencial />
      <VideoCinema fons="bg-white" />
      <Works content={works} />
      <CtaFranja titol="El pròxim projecte pot ser el teu." text="Et direm què faríem nosaltres i quant costaria, amb un pressupost clar." />
      <Method content={T(methodContent)} />
      <Agencia360 />
      <Team content={team} />
      <HomeReferent />
      <HomeFaq />
      <div className="relative">
        <ContactForm content={T(contactContent)} />
        <SiteFooter content={T(footerContent)} />
      </div>
      </main>
    </RobotProvider>
  );
};
