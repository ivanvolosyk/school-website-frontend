import { useEffect } from "react";
import ComponentAdministration from "../../components/ComponentAdministration";
import styles from "./administration.module.css";

function Administration() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    
    <section className={styles.container}>
      <ComponentAdministration />
    </section>
  );
}

export default Administration;
