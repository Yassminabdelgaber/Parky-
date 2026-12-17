import Hero from "../../components/Hero/Hero.jsx";
import AboutParky from "../../components/AboutParky.jsx";
import OwnerOverview from "../../components/OwnerOverview.jsx";
import Partner from "../../components/Partner/Partner.jsx";
import DownloadApp from "../../components/DownloadApp/DownloadApp.jsx";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutParky />
      <OwnerOverview />
      <Partner />
      <DownloadApp />
    </main>
  );
}
