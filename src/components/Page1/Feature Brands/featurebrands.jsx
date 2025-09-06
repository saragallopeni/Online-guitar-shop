import { Link } from "react-router-dom";
import React from "react";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import styles from "./featurebrands.module.css";
import { useNavigate } from 'react-router-dom';


const GET_BRANDS = gql`
  query GetAllBrands {
    findAllBrands {
      id
      name
      image
      categories
      models{
      name
      image
      price
      }
    }
  }
`;

function FeatureBrands() {
  const { data, loading, error } = useQuery(GET_BRANDS);
  const navigate = useNavigate();


  if (loading) return <p>Images are loading...</p>;
  if (error) return <p>Error : {error.message}</p>;

  const brands = data?.findAllBrands || [];

  return (
    <div className={styles.featurebrands}>
      <h1>Featuring the <span>Best Brands</span></h1>
      <p>Select your preferred brand and explore our exquisite collection.</p>

      <div className={styles.brands}>
        {brands.map((brand) => (
          <div
            key={brand.id}
            className={styles.brandcolumn}
            onClick={() => navigate(`/brand/${brand.id}`)}
            style={{ cursor: 'pointer' }}
          >
            <div className={styles.brandImage}>
              <img src={brand.image} alt={brand.name} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeatureBrands;
