import Carousel from "../components/carousel/Carousel";
import Layout from "../components/Layout";
import NewArrival from "../components/NewArrivals/NewArrival";
import Subscribe from "../components/Subscribe";
import Welcome from "../components/Welcome";


function Home() {
    return (
        <>
        <Layout>
            <Welcome />
            <Carousel />
            <NewArrival/>
            <Subscribe/>
        </Layout>
        </>
    )
}
export default Home