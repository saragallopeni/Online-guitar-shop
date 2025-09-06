import SecondLogo from "../../Logo/secondlogo";
import styles from "./header.module.css"
import { useParams } from 'react-router-dom';
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";


const GET_BRAND = gql`
query GetBrand($id: ID!) {
  findUniqueBrand(id: $id) {
    id
    name
    image
    origin
    categories
    models {
      id
      name
      image
      description
    }
  }
}
`;

function Header2() {
  const { brandId } = useParams();
  const { data, loading, error } = useQuery(GET_BRAND, {
    variables: { id: brandId },
  });

  if (loading) return <p>The brand is loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

const brand = data?.findUniqueBrand;
  const brandDescription = brand.models?.[0]?.description || "No description available.";

  return (
    <div className={styles.header}>
      <div className={styles.splitheader}>
        <div className={styles.headertext}>
          <h1>Play like a <span>Rock star</span></h1>
          <p>{brandDescription}</p> 
        </div>

        <div className={styles.headerimage}>
          <img src={brand.image} alt={brand.name} />
          <div style={{ position: "absolute", top: "65vh", left: "15vw" }}>
            <SecondLogo />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Header2;
