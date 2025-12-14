import { useEffect, useState } from 'react';
import styles from './selfgovernment.module.css';
import { Row } from '../../components/RowImage';
import ModalSelfgovernment from '../../components/ModalSelfgovernment';

function AdminSelfgovernment() {
  const [selfgovernment, setSelfgovernment] = useState([]);
  const [error, setError] = useState(null);

  const fetchSelfgovernment = async () => {
    try {
      const response = await fetch('http://localhost:8080/selfgovernment');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setSelfgovernment(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSelfgovernment();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>ЗНО та ДПА</p>
        <ModalSelfgovernment
          type={'add'}
          fetchSelfgovernment={fetchSelfgovernment}
        />
      </div>
      <div className={styles.list}>
        {selfgovernment.length &&
          selfgovernment.map((row) => (
            <Row
              row={row}
              key={row}
              height={'125px'}
              role={'admin'}
              type={'selfgovernment'}
              fetchData={fetchSelfgovernment}
            />
          ))}
      </div>
    </section>
  );
}

export default AdminSelfgovernment;
