import { AdminCard } from "../AdminCard";
import ModalAdminPerson from "../ModalAdminPerson";
import styles from "./administration.module.css";
import { useEffect, useState } from "react";

function ComponentAdministration({ role }) {
  const [administration, setAdministration] = useState([]);
  const [error, setError] = useState(null);

  const fetchAdministration = async () => {
    try {
      const response = await fetch("http://localhost:8080/administration");
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setAdministration(data);
    } catch (error) {
      setError("Failed to fetch data");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAdministration();
  }, []);

  return (
    <section
      className={styles.container}
      style={role === "admin" ? {} : { padding: "0px" }}
    >
      <div className={styles.header}>
        <p
          className={styles.text}
          style={role === "admin" ? { fontSize: "24px" } : { fontSize: "36px" }}
        >
          Адміністрація
        </p>

        {role === "admin" && (
          <ModalAdminPerson
            fetchAdministration={fetchAdministration}
            type={"add"}
          />
        )}
      </div>
      {role !== "admin" && (
        <p className={styles.desc}>
          Адміністрація Здолбунівського ліцею N1 Здолбунівської міської ради
          Рівненської області
        </p>
      )}

      <div
        className={styles.list}
        style={role === "admin" ? {} : { marginBottom: "310px" }}
      >
        {error && <p className={styles.error}>{error}</p>}
        {administration.length > 0 ? (
          administration.map((person) => (
            <AdminCard
              key={person._id}
              person={person}
              role={role}
              fetchAdministration={fetchAdministration}
            />
          ))
        ) : (
          <p>Немає данних.</p>
        )}
      </div>
    </section>
  );
}

export default ComponentAdministration;
