import { useEffect, useState } from 'react';
import ModalMetody from '../../components/ModalMetody';
import { Row } from '../../components/RowImage';
import styles from './metody.module.css';

function Metody() {
  const [metody, setMetody] = useState([]);
  const [error, setError] = useState(null);

  const fetchMetody = async () => {
    try {
      const response = await fetch('http://localhost:8080/methodica');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setMetody(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMetody();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>Методична робота</p>
        <ModalMetody type={'add'} fetchMetody={fetchMetody} />
      </div>
      <div className={styles.list}>
        {metody.length &&
          metody.map((row) => (
            <Row
              key={row}
              row={row}
              height={'125px'}
              role={'admin'}
              type={'methodica'}
              fetchData={fetchMetody}
            />
          ))}
      </div>
    </section>
  );
}

export default Metody;
