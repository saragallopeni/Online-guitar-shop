import styles from "./models.module.css";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const GET_MODELS = gql`
  query GetBrandModels($id: ID!, $sortBy: sortBy!) {
  findBrandModels(id: $id, sortBy: $sortBy) {
    id
    name
    image
    price
  }
}

`;

function Models() {
  const { brandId } = useParams();
  const navigate = useNavigate();

  const { data, loading, error } = useQuery(GET_MODELS, {
    variables: { 
      id: brandId, 
      sortBy: { field: "name", order: "ASC" } 
    },
  });



  if (loading) return <p>Models are loading...</p>;
  if (error) return <p>Error : {error.message}</p>;

  const models = data?.findBrandModels || [];


  return (
    <div className={styles.models}>
      <h1>
        Check out the <span>Selection</span>
      </h1>
      <div>
        <input type="search" placeholder=" Search by name"></input>
      </div>
      <div className={styles.modeltree}>
        {models.map((model) => (
          <div key={model.id} className={styles.model} onClick={()=> navigate(`/brand/${brandId}/model/${model.id}`)}>
            <img src={model.image} alt={model.name} />
            <h2>{model.name}</h2>
            <p>$ {model.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Models;
