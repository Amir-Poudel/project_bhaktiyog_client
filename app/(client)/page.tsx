import Hero from "@/components/client/Hero/hero";
import Navbar from "@/components/client/layout/navbar";
import Footer from "@/components/client/layout/footer";
import AboutUsPage from "./about-us/page";
import ContactUs from "./contact-us/page";
import Mission from "@/components/client/mission/mission";
// export default function Home() {
//   return (
//    <main>
//       <section className="min-h-[80vh]">
//         <Navbar />
//         <Hero />

//       </section>
//     </main>
//   );
// }

export default function HomePage() {
  return (
    <>
      {/* <Navbar /> */}

      <main>
        <Hero />

        <section id="about">
          <AboutUsPage />
        </section>

        <section id="mission">
          <Mission />
        </section>

        <section id="programs">{/* Programs section */}</section>

        <section id="gallery">{/* Gallery section */}</section>

        {/* <section id="contact-us">
          <ContactUs />
        </section> */}
      </main>

      {/* <Footer /> */}
    </>
  );
}
