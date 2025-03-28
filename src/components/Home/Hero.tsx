import { HeroData } from "@/data/Home";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {


    return (
        <header className="max-w-7xl mx-auto px-6 py-4 sm:py-6 relative">
            <div className="grid grid-cols-2 gap-6 items-center">
                {HeroData.map((item) =>
                    item.image ? (
                        <div key={item.id} className="relative flex justify-center">
                            <Image
                                src={item.image}
                                alt="Hero"
                                width={558}
                                height={639}
                            />
                        </div>
                    ) : (
                        <div key={item.id} className="space-y-5">
                            <h3 className="font-plusjakarta text-[23px] font-semibold text-[#C3974C]">
                                {item.main}
                            </h3>
                            <h1 className="font-dmserif font-normal text-[72px] text-[#122B3F] leading-[5rem] max-w-xl">
                                {item.title}
                            </h1>
                            <div className="flex gap-4">
                                <Link href="/exploremore" className="bg-[#001B48] text-white cursor-pointer font-plusjakarta px-[24px] py-[8px] rounded-full font-extrabold text-[19px] block">
                                    {item.btn}
                                </Link>
                                <button className="border border-[#966738] cursor-pointer font-plusjakarta text-[#C3974C] px-[24px] py-[8px] rounded-full font-extrabold text-[19px]">
                                    {item.btnlist}
                                </button>
                            </div>
                        </div>
                    )
                )}
            </div>
            <div className="absolute right-0 bottom-0 cursor-pointer w-[52px] h-[52px] rounded-full bg-[#C3974C] flex items-center justify-center" style={{ boxShadow: "0px 4px 4px 0px #95959540" }}>
                <Image src="/images/Home/hero_vector.svg" alt="" width={30} height={30} />
            </div>
        </header>
    );
};

export default Hero;
