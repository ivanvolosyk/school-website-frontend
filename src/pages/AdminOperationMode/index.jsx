import { Link } from '../../components/Link';
import styles from './adminOperationMode.module.css';

const links = [
  {
    id: 1,
    name: 'Структура навчального року',
    link: '/admin-operation-mode/year',
  },
  {
    id: 2,
    name: 'Розклад дзвінків',
    link: '/admin-operation-mode/rings',
  },
  {
    id: 3,
    name: 'Розклад уроків',
    link: '/admin-operation-mode/lessons',
  },
];

function AdminOperationMode() {
  return (
    <section className={styles.container}>
      {links.map((link, idx) => (
        <div className={styles.item} key={idx}>
          <p className={styles.text}>{link.name}</p>
          <Link link={link.link} text={'Далі'} />
        </div>
      ))}
    </section>
  );
}

export default AdminOperationMode;
