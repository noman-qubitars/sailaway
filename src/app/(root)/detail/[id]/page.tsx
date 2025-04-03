
import Hero from "@/components/Detail/Hero";
import About from "@/components/Detail/About";

const DetailPage = async ({
    params,
}: {
    params: Promise<{ id: string | number }>
}) => {

    const { id } = await params

    return (
        <div className="bg-white">
            <Hero id={id}  />
            <About id={id} />
        </div>
    );
};

export default DetailPage;
