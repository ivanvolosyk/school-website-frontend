import ModalLesson from "../ModalLesson";
import { RingsCard } from "../RingsCard";
import styles from "./ringSchedule.module.css";
import { useEffect, useState } from "react";

function ComponentRingSchedule({ role }) {
  const [schedules, setSchedules] = useState([]);
  const [error, setError] = useState(null);

  const fetchSchedules = async () => {
    try {
      const response = await fetch("http://localhost:8080/call-schedule");
      if (!response.ok) {
        throw new Error("Failed to fetch schedules");
      }
      const data = await response.json();
      setSchedules(data);
    } catch (error) {
      setError("Failed to fetch schedules");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  return (
    <section
      className={styles.container}
      style={role === "admin" ? {} : { padding: "0px" }}
    >
      <div className={styles.header}>
        <p
          className={styles.text}
          style={role === "admin" ? {} : { fontSize: "24px" }}
        >
          Розклад дзвінків
        </p>
        {role === "admin" && (
          <ModalLesson fetchSchedules={fetchSchedules} type={"add"} />
        )}
      </div>

      <div className={styles.list}>
        {error && <p className={styles.error}>{error}</p>}
        {schedules.length > 0 ? (
          schedules.map((day) => (
            <RingsCard
              key={day._id}
              day={day}
              role={role}
              fetchSchedules={fetchSchedules}
            />
          ))
        ) : (
          <p>Розклад не знайдено.</p>
        )}
      </div>
    </section>
  );
}

export default ComponentRingSchedule;
