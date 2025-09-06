import styles from "./specification.module.css";
function Specification( {specs, description}){
    return <div className={styles.spc} >
        <div className={styles.specification}>
        <p>{description}</p>
    <ul>
      <li>Body Wood: {specs.bodyWood}</li>
      <li>Neck Wood: {specs.neckWood}</li>
      <li>Fingerboard Wood: {specs.fingerboardWood}</li>
      <li>Pickups: {specs.pickups}</li>
      <li>Tuners: {specs.tuners}</li>
      <li>Scale Length: {specs.scaleLength}</li>
      <li>Bridge: {specs.bridge}</li>
    </ul>
    </div>
    </div>
}

export default Specification;