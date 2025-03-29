import Hero from "@/components/Home/Hero";
import Destination from "@/components/Home/Destination";
import Featured from "@/components/Home/Featured";
import Why from "@/components/Home/Why";
import Plan from "@/components/Home/Plan";
import What from "@/components/Home/What";
import Subscribe from "@/components/Home/Subscribe";
import Faq from "@/components/Home/Faq";
import Own from "@/components/Home/Own";

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <Destination />
      <Featured />
      <Why />
      <Plan />
      <What />
      <Subscribe />
      <Faq />
      <Own />
    </div>
  );
}
