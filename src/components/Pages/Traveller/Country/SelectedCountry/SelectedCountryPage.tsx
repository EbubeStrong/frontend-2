import Footer from "@/components/Layout/Footer/Footer";
import SelectedCountryHomepage from "./SelectedCountryHomepage";
import { ChatIcon } from "@/assets/svgImages";
import Header from "@/components/Layout/Header/Header";

export default function SelectedCountryPage() {
  return (
    <>
      <Header />
      <SelectedCountryHomepage />
      <ChatIcon className="fixed right-10 z-199 bottom-10" />
      <Footer />
    </>
  );
}
