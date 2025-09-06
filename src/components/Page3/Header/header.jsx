import SecondLogo from "../../Logo/secondlogo";
import styles from "./header.module.css"
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "react-router-dom";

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

function Header3() {
  const { brandId, modelId } = useParams();

  const { data, loading, error } = useQuery(GET_MODEL, {
    variables: { brandId, modelId },
  });

  if (loading) return <p>The model is loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const model = data?.findUniqueModel;

  if (!model) return <p>Model was not found</p>;

  return (
    <div className={styles.header}>
      <div className={styles.splitheader}>
        <div className={styles.headertext}>
          <h1>{model.name}</h1>
        </div>

        <div className={styles.headerimage}>
          <img src={model.image} />
          <div style={{ position: "absolute", top: "65vh", left: "15vw" }}>
            <SecondLogo />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header3;
