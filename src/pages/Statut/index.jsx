import { useEffect, useState } from 'react';
import ModalStatut from '../../components/ModalStatut';
import { Row } from '../../components/RowImage';
import { list } from '../../consts/consts';

import styles from './statut.module.css';

function Statut() {
  const [statut, setStatut] = useState([]);
  const [error, setError] = useState(null);

  const fetchStatut = async () => {
    try {
      const response = await fetch('http://localhost:8080/statut');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setStatut(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStatut();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>Статут закладу освіти</p>
        <ModalStatut type={'add'} fetchStatut={fetchStatut} />
      </div>
      <div className={styles.list}>
        {statut.map((row) => (
          <Row
            row={row}
            key={row}
            height={'125px'}
            role={'admin'}
            type={'statut'}
            fetchData={fetchStatut}
          />
        ))}
      </div>
    </section>
  );
}

export default Statut;
