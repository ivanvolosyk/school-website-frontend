import { useEffect, useState } from 'react';
import { Row } from '../../components/RowImage';
import styles from './metody.module.css';
import ModalAchievement from '../../components/ModalAchievement';

function AdminAchievement() {
  const [achievement, setAchievement] = useState([]);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:8080/achievement');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setAchievement(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>Методична робота</p>
        <ModalAchievement type={'add'} fetchAchievement={fetchData} />
      </div>
      <div className={styles.list}>
        {achievement.length &&
          achievement.map((row) => (
            <Row
              row={row}
              key={row}
              height={'125px'}
              role={'admin'}
              type={'achievement'}
              fetchData={fetchData}
            />
          ))}
      </div>
    </section>
  );
}

export default AdminAchievement;
