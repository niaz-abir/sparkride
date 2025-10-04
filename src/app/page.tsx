
import ContactUs from "@/components/ContactUs";
import Discount from "@/components/Discount";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import OurWork from "@/components/OurWork";
import Pricing from "@/components/Pricing";
import Process from "@/components/Process";
import Testimonial from "@/components/Testimonial";
import { Banner } from "@/components/banner";
import ChooseUs from "@/components/chooseUs";
import ConnectCompany from "@/components/connectCompany";
import Services from "@/components/services";

export default function Home() {
  return (
    <section className="pl-0 lg:pl-6">
      <Banner />
      <Services />
      <Pricing/>
      <Process/>
      <OurWork />
      <Testimonial />
      <Discount/>
      <ContactUs />
      <Footer />
    </section>
  );
}
