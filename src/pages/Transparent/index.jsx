import { Link } from "../../components/Link";
import styles from "./transparent.module.css";

function Transparent() {
  const links = [
    {
      id: 1,
      name: "Атестація",
      link: "/transparent/certification",
      disabled: false,
    },
    // {
    //   id: 2,
    //   name: "Річний план робіт",
    //   link: "/transparent",
    //   disabled: true,
    // },
    {
      id: 3,
      name: "Статут закладу освіти",
      link: "/transparent/statut",
      disabled: false,
    },
    {
      id: 4,
      name: "Ліцензії на проведення освітньої діяльності",
      link: "/transparent/licenses",
      disabled: false,
    },
    {
      id: 5,
      name: "Кадровий склад згідно ліцензійними умовами",
      link: "/transparent",
      disabled: true,
    },
    {
      id: 6,
      name: "Замовлення підручників",
      link: "/transparent",
      disabled: true,
    },
    // {
    //   id: 7,
    //   name: "Правила прийому до закладу освіти",
    //   link: "/transparent",
    //   disabled: false,
    // },
  ];

  return (
    <section className={styles.container}>
      {links.map((link) => (
        <div className={styles.item} key={link.id}>
          <p className={styles.text}>{link.name}</p>
          <Link link={link.link} text={"Далі"} disabled={link.disabled} />
        </div>
      ))}
    </section>
  );
}

export default Transparent;
