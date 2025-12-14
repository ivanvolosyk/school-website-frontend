import { useEffect, useState } from 'react';
import ModalPsycho from '../../components/ModalPsycho';
import { Row } from '../../components/RowImage';
import { list } from '../../consts/consts';
import styles from './adminPsychologist.module.css';

function AdminPsychologist() {
  const [psychologist, setPsychologist] = useState([]);
  const [error, setError] = useState(null);

  const fetchPsychologist = async () => {
    try {
      const response = await fetch('http://localhost:8080/psychologist');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setPsychologist(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPsychologist();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>Кабінет психолога та соціального педагога</p>
        <ModalPsycho type={'add'} fetchPsychologist={fetchPsychologist} />
      </div>
      <div className={styles.list}>
        {psychologist.length &&
          psychologist.map((row) => (
            <Row
              row={row}
              key={row}
              height={'125px'}
              role={'admin'}
              type={'psychologist'}
              fetchData={fetchPsychologist}
            />
          ))}
      </div>
    </section>
  );
}

export default AdminPsychologist;
