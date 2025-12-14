import { useEffect, useState } from "react";
import Card from "../../components/Card";
import { cards } from "../../consts/consts";
import styles from "./achievement.module.css";

function Achievement() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:8080/achievements");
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
      <p className={styles.title}>Досягнення</p>
      <div className={styles.list}>
        {data.map(card => (
          <Card key={card.title} card={card} type={"achievements"} url={'achievement'}/>
        ))}
      </div>
    </section>
  );
}

export default Achievement;
