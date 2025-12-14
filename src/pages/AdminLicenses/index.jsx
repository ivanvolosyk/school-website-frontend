import { useEffect, useState } from 'react';
import ModalLinenses from '../../components/ModalLicenses';
import { Row } from '../../components/RowImage';

import styles from './adminLicenses.module.css';

function AdminLicenses() {
  const [licenses, setLicenses] = useState([]);
  const [error, setError] = useState(null);

  const fetchLicenses = async () => {
    try {
      const response = await fetch('http://localhost:8080/licenses');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setLicenses(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLicenses();
  }, []);

  console.log(licenses);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>
          Ліцензії на проведення освітньої діяльності
        </p>
        <ModalLinenses type={'add'} fetchLicenses={fetchLicenses} />
      </div>
      <div className={styles.list}>
        {licenses.map((row) => (
          <Row
            row={row}
            key={row}
            height={'125px'}
            role={'admin'}
            type={'licenses'}
            fetchData={fetchLicenses}
          />
        ))}
      </div>
    </section>
  );
}

export default AdminLicenses;
