import ComponentRingSchedule from "../../components/ComponentRingSchedule";
import ComponentYearStructure from "../../components/ComponentYearStructure";
import styles from "./operationMode.module.css";

import Lessons from "../../images/lessons.png";
import { useEffect, useState } from "react";

function OperationMode() {
  const [list, setList] = useState([]);

  const fetchSchedules = async () => {
    try {
      const response = await fetch("http://localhost:8080/lessons");
      if (!response.ok) {
        throw new Error("Failed to fetch schedules");
      }
      const data = await response.json();
      setList(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  return (
    <section className={styles.container}>
      <ComponentRingSchedule />
      <ComponentYearStructure />
      {list.map((item) => (
        <div className={styles.schedule} key={item._id}>
          <p className={styles.schedule_title}>Розклад занять {item.title}</p>
          <img
            src={`http://localhost:8080/lessons/files/${item.files[0]}`}
            alt="розклад"
            className={styles.schedule_img}
          ></img>
        </div>
      ))}
    </section>
  );
}

export default OperationMode;
