import { useEffect, useState } from 'react';
import styles from './adminAchivement.module.css';
import { Row } from '../../components/RowImage';
import ModalExams from '../../components/ModalExams';
import ModalAchievements from '../../components/ModalAchievements';

function AdminAchivement() {
  const [achievements, setAchievements] = useState([]);
  const [error, setError] = useState(null);

  const fetchAchivement = async () => {
    try {
      const response = await fetch('http://localhost:8080/achievements');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setAchievements(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAchivement();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>Досягнення</p>
        <ModalAchievements type={'add'} fetchAchivement={fetchAchivement} />
      </div>
      <div className={styles.list}>
        {achievements.length &&
          achievements.map((row) => (
            <Row
              row={row}
              key={row}
              height={'125px'}
              role={'admin'}
              type={'achievements'}
              fetchData={fetchAchivement}
            />
          ))}
      </div>
    </section>
  );
}

export default AdminAchivement;
