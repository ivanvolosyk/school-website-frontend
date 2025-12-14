import { useEffect, useState } from "react";
import Card from "../../components/Card";
import styles from "./exams.module.css";

function Exams() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:8080/exam");
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setData(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className={styles.container}>
      <p className={styles.title}>ЗНО та ДПА</p>
      <div className={styles.list}>
        {data.map((card) => (
          <Card key={card.title} card={card} type={"exam"} url={"exams"} />
        ))}
      </div>
    </section>
  );
}

export default Exams;
