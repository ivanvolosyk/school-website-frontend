import { useParams } from "react-router-dom";
import styles from "./municipalitySingle.module.css";
import { useEffect, useState } from "react";

function MunicipalitySingle() {
  const [article, setArticle] = useState();

  const { id } = useParams();

  const fetchArticle = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/selfgovernment/${id}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch article");
      }
      const data = await response.json();
      setArticle(data);
    } catch (error) {
      setArticle("Failed to fetch article");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchArticle();
  }, [id]);

  if (!article) return <div>Завантаження</div>;

  return (
    <section className={styles.container}>
      <h1 className={styles.title}>{article.title}</h1>
      <p className={styles.date}>{article?.updatedAt.slice(0, 10)}</p>
      <p className={styles.text}>{article.description}</p>
      <div className={styles.list}>
        {article.mainPhoto && (
          <div className={styles.img_box}>
            <img
              src={`http://localhost:8080/selfgovernment/files/${article.mainPhoto}`}
              alt="зображення"
              className={styles.img}
            />
          </div>
        )}
        {article?.files.map((img) => (
          <div className={styles.img_box}>
            <img
              src={`http://localhost:8080/selfgovernment/files/${img}`}
              alt="зображення"
              className={styles.img}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default MunicipalitySingle;
