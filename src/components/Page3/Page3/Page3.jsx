
import Logo from "../../Logo/Logo";
import Header3 from "../Header/header";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./page3.module.css";
import { useState } from "react";
import Specification from "../Specifications/specification";
import Musician from "../Musician/musician";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import Footer from "../../Footer/Footer";

const GET_MODEL = gql`
  query GetModel($brandId: ID!, $modelId: ID!) {
    findUniqueModel(brandId: $brandId, modelId: $modelId) {
      id
      name
      type
      image
      description
      price
      specs {
        bodyWood
        neckWood
        fingerboardWood
        pickups
        tuners
        scaleLength
        bridge
      }
      musicians {
        name
        musicianImage
        bands
      }
    }
  }
`;

function Page3() {
  const navigate = useNavigate();
  const { brandId, modelId } = useParams();
  const [activeTab, setActiveTab] = useState("specification");

  const { data, loading, error } = useQuery(GET_MODEL, {
    variables: { brandId, modelId },
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const model = data?.findUniqueModel;

  return (
    <div > 
      <div className={styles.back} onClick={() => navigate(`/brand/${brandId}`)}>
        <img src="/back.png" alt="back" /> <p>Back To List</p>
      </div>
      <Logo />
      <Header3 model={model} />

      <div className={styles.twoclasses}>
        <div
          className={activeTab === "specification" ? styles.activeTab : ""}
          onClick={() => setActiveTab("specification")}>
          <h3>Specification</h3>
        </div>
        <div
          className={activeTab === "musician" ? styles.activeTab : ""}
          onClick={() => setActiveTab("musician")}
        >
          <h3>Who plays it?</h3>
        </div>
      </div>
{activeTab === "specification" && <Specification specs={model.specs} description={model.description} />}
{activeTab === "musician" && <Musician musicians={model.musicians} />}
    <Footer></Footer>
    </div>
  );
}


// function Page3(){
//     const navigate = useNavigate();
//     const brandId = useParams();
//     const [activeTab, setActiveTab] = useState("specification");

//     return <div>
//         <div className={styles.back} onClick={()=> navigate(`/brand/:brandId`)}><img src="/back.png"></img> <p>Back To List</p></div>
//         <Logo></Logo>
//         <Header3></Header3>
//         <div className={styles.twoclasses}>
//             <div className={styles.twoclasses}>
//                 <div onClick={() => setActiveTab("specification")}>Specification</div>
//                 <div onClick={() => setActiveTab("musician")}>Who plays it?</div>
//             </div>
//         </div>

//         {activeTab === "specification" && (
//         <div className={styles.specification}>
//             <Specification></Specification>
//         </div>
//       )}

//       {activeTab === "musician" && (
//         <div className={styles.musicians}>
//             <Musician></Musician>
//         </div>
//       )}

//     </div>

// }
 export default Page3;
