import ComponentAdministration from "../../components/ComponentAdministration";
import styles from "./administration.module.css";

function AdminAdministration() {

  return (
    <section className={styles.container}>
      <ComponentAdministration role={'admin'}/>
    </section>
  );
}

export default AdminAdministration;
