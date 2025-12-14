import { useEffect, useState } from 'react';

import ModalClass from '../../components/ModalClass';
import { Row } from '../../components/RowImage';
import styles from './classes.module.css';
import { apiFetch } from '../../services/api';

function AdminClasses() {
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState(null);

  const fetchClasses = async () => {
    try {
      const data = await apiFetch('/classes');
      setClasses(data);
    } catch (err) {
      setError(err.message);
      console.error('Помилка при завантаженні класів:', err);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>Класи</p>
        <ModalClass type="add" fetchClasses={fetchClasses} />
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.list}>
        {classes.length > 0 ? (
          classes.map((row) => (
            <Row
              key={row._id || row}
              row={row}
              height="125px"
              role="admin"
              type="classes"
              fetchData={fetchClasses}
            />
          ))
        ) : (
          <p className={styles.empty}>Класи відсутні</p>
        )}
      </div>
    </section>
  );
}

export default AdminClasses;
