import { hover } from "@testing-library/user-event/dist/hover";
import Footer from "../Footer/Footer";
import Logo from "../Logo/Logo";
import Header2 from "./Header/header";
import Models from "./Models/models";
import { useNavigate } from "react-router-dom";

function Page2(){
    const navigate = useNavigate();

    return <div>
        <div style={{width: '15vw',height: '8vh', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '2vh'}} onClick={()=> navigate(`/`)}><img src="/back.png"></img> <p>Back to Home</p></div>
        <Logo></Logo>
        <Header2></Header2>
        <Models></Models>
        <Footer></Footer>
    </div>
}
export default Page2;