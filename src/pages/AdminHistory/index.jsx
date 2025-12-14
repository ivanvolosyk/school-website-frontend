import { useEffect, useState } from 'react';
import styles from './adminHistory.module.css';
import { Row } from '../../components/RowImage';
import ModalHistory from '../../components/ModalHistory';

function AdminHistory() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);

  const fetchHistory = async () => {
    try {
      const response = await fetch('http://localhost:8080/history');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>Історія закладу</p>
        <ModalHistory type={'add'} fetchHistory={fetchHistory} />
      </div>
      <div className={styles.list}>
        {history.length &&
          history.map((row) => (
            <Row
              row={row}
              key={row}
              height={'125px'}
              role={'admin'}
              type={'history'}
              fetchData={fetchHistory}
            />
          ))}
      </div>
    </section>
  );
}

export default AdminHistory;
