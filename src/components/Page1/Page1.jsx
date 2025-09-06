import VibeStrings from "./Vibe Strings/vibestrings";
import FeatureBrands from "./Feature Brands/featurebrands";
import GuitarAdd from "./Guitar Add/guitaradd";
import Header from "../Header/Header";
import Logo from "../Logo/Logo";
import Footer from "../Footer/Footer";

function Page1(){
    return <div>
    <Logo></Logo>
    <Header></Header>
    <FeatureBrands></FeatureBrands>
    <VibeStrings></VibeStrings>
    <GuitarAdd></GuitarAdd>
     <Footer></Footer>
    </div>

}
export default Page1;