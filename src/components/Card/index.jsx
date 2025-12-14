import styles from "./card.module.css";
import { Link } from "../Link";
import { truncateText } from "../../consts/truncateText";
import { formatDate } from "../../consts/formatDate";

const Card = ({ card, url, type }) => {
  const imageUrl = getImageUrl();

  function getImageUrl() {
    if (card.mainPhoto) {
      return `http://localhost:8080/${type}/files/${card.mainPhoto}`;
    } else if (card.files && card.files.length > 0) {
      return `http://localhost:8080/${type}/files/${card.files[0]}`;
    } else {
      return null;
    }
  }

  const wordLimit = 20;
  const truncatedDescription = truncateText(card.description, wordLimit);
  const createdAt = formatDate(card.createdAt);
  return (
    <div className={styles.card}>
      <div
        className={styles.image}
        style={{ backgroundImage: `url(${imageUrl})` }}
      ></div>
      <div className={styles.content}>
        <div>
          <h3 className={styles.title}>{card.title}</h3>
          <p className={styles.description}>{truncatedDescription}</p>
        </div>
        <div>
          <p className={styles.date}>{createdAt}</p>
          <Link text={"Читати далі"} link={`/${url}/${card._id}`} />
        </div>
      </div>
    </div>
  );
};

export default Card;
