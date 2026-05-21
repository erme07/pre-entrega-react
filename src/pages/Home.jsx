import Carousel from "../components/carousel/Carousel";
import Layout from "../components/Layout";
import Subscribe from "../components/Subscribe";
import Welcome from "../components/Welcome";

function Home() {
    return (
        <>
        <Layout>
            <Welcome />
            <Carousel />
            <Subscribe/>
        </Layout>
        </>
    )
}
export default Home