
import Hero from "@/components/Detail/Hero";

const DetailPage = async ({
    params,
}: {
    params: Promise<{ id: string | number }>
}) => {

    const { id } = await params

    return (
        <div>
            <Hero id={id} />
        </div>
    );
};

export default DetailPage;
