import { useEffect, useState } from 'react';
import styles from './exams.module.css';
import { Row } from '../../components/RowImage';
import ModalExams from '../../components/ModalExams';

function AdminExams() {
  const [exams, setExams] = useState([]);
  const [error, setError] = useState(null);

  const fetchExams = async () => {
    try {
      const response = await fetch('http://localhost:8080/exam');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setExams(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>ЗНО та ДПА</p>
        <ModalExams type={'add'} fetchExams={fetchExams} />
      </div>
      <div className={styles.list}>
        {exams.length &&
          exams.map((row) => (
            <Row
              key={row}
              row={row}
              height={'125px'}
              role={'admin'}
              type={'exam'}
              fetchData={fetchExams}
            />
          ))}
      </div>
    </section>
  );
}

export default AdminExams;
