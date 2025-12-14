import Ellipse from "../../images/ellipse.png";
import Mon from "../../images/mon.png";
import School from "../../images/school.png";
import WelcomesOne from "../../images/welcome_one.png";
import WelcomesTwo from "../../images/welcome_two.png";
import Geometric from "../../images/geometric.png";
import Pedagogue from "../../images/roomPedagogue.png";

import styles from "./home.module.css";
import { about } from "../../consts/consts";
import { Link as LinkButton } from "../../components/Link";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#about") {
      const aboutSection = document.getElementById("about");
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.intro}>
        <div className={styles.intro_left}>
          <img
            src={Mon}
            alt="Міністерство освіти і науки України"
            className={styles.intro_mon}
          />
          <img src={Ellipse} alt="кружечки" className={styles.intro_circle} />
          <p className={styles.intro_title}>Здолбунівський ліцей №1</p>
          <p className={styles.intro_subtitle}>
            Здолбунівської міської ради Рівненської області
          </p>
        </div>

        <img src={School} alt="Школа" className={styles.intro_right} />
      </div>

      <div className={styles.welcome}>
        <div className={styles.welcome_image}>
          <img
            src={WelcomesOne}
            alt="Вітаємо"
            className={styles.welcome_image_img}
            style={{ top: "0px", left: "0px", zIndex: "1" }}
          />
          <img
            src={WelcomesTwo}
            alt="Вітаємо"
            className={styles.welcome_image_img}
            style={{ bottom: "0px", right: "0px" }}
          />
        </div>
        <div className={styles.welcome_right}>
          <p className={styles.welcome_title}>Вітаємо, Вас на нашому сайті</p>
          <p className={styles.welcome_subtitle}>
            Тут Ви можете знайти всю акутальну інформацію на сьогоднішній день.
          </p>
        </div>
      </div>

      <div className={styles.about} id="about">
        <p className={styles.about_title}>Інформація про заклад</p>
        <div className={styles.about_cards}>
          {about ? (
            about.map((item) => {
              return (
                <Link key={item.id} to={item.url} className={styles.about_card}>
                  <div className={styles.about_card_overlay}></div>
                  <p className={styles.about_cards_title}>{item.title}</p>
                  <img
                    src={item.image}
                    alt=""
                    className={styles.about_cards_img}
                  />
                </Link>
              );
            })
          ) : (
            <div>loading</div>
          )}
        </div>
      </div>

      <img src={Geometric} alt="Полоса" className={styles.geometric_img} />

      <div className={styles.pedagogue}>
        <p className={styles.pedagogue_title}>
          Кабінет психолога та соціального педагога
        </p>
        <div className={styles.pedagogue_content}>
          <img
            src={Pedagogue}
            alt="Кабінет психолога"
            className={styles.pedagogue_image}
          />
          <div className={styles.pedagogue_info}>
            <p>
              Кабінет психолога та соціального педагога – це місце, де кожен
              учень може знайти підтримку та розуміння. Наші фахівці працюють з
              учнями, щоб допомогти їм подолати труднощі, зберегти психічне
              здоров'я та розвинути соціальні навички.
            </p>
            <LinkButton
              text={"Дізнатися більше"}
              link={"/psychologist"}
              width={"209px"}
              height={"46px"}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
