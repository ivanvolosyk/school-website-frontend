import { useEffect, useState } from "react";
import Card from "../../components/Card";
import { cards } from "../../consts/consts";
import styles from "./psychologist.module.css";

function Psychologist() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:8080/psychologist");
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
      <p className={styles.title}>Кабінет психолога та соціального педагога</p>
      <div className={styles.list}>
        {data.map((card) => (
          <Card key={card.title} card={card} type={"psychologist"} url={"psychologist"} />
        ))}
      </div>
    </section>
  );
}

export default Psychologist;
