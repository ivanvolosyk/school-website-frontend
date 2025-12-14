import { useEffect, useState } from "react";
import ModalLessonSchedule from "../../components/ModalLessonSchedule";
import { Row } from "../../components/RowImage";
import styles from "./lessonSchedule.module.css";

function LessonSchedule() {
  const [list, setList] = useState([]);
  const [error, setError] = useState(null);

  const fetchSchedules = async () => {
    try {
      const response = await fetch("http://localhost:8080/lessons");
      if (!response.ok) {
        throw new Error("Failed to fetch schedules");
      }
      const data = await response.json();
      setList(data);
    } catch (error) {
      setError("Failed to fetch schedules");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>Розклад уроків</p>
        <ModalLessonSchedule type={"add"} fetchSchedules={fetchSchedules} />
      </div>
      <div className={styles.list}>
        {error && <p className={styles.error}>{error}</p>}
        {list.map((row) => (
          <Row
            key={row}
            row={row}
            height={"125px"}
            role={'admin'}
            type={"lessons"}
            fetchData={fetchSchedules}
          />
        ))}
      </div>
    </section>
  );
}

export default LessonSchedule;
