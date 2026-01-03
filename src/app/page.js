import Projects from "@/components/site/Projects-section/Projects-container";
import Footer from "@/components/site/Footer/footer-component";
import Header from "@/components/site/Header/Head-component";
export const metadata = { title: "Home" };
export default function Home() {
  return (
    <>
      <div className="bg-purple-50 text-purple-800">
        <Header />
        <Projects />
        <Footer />
      </div>
    </>
  );
}
