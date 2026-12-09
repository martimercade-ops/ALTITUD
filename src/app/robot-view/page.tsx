import { HomeView } from "@/views/home";

// Els cercadors veuen la mateixa portada: mateix títol, descripció, canònica i hreflang
export { metadata } from "@/app/page";

export default function RobotHome() {
  return <HomeView robot />;
}
