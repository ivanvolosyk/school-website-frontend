import ModalYearStructure from '../ModalYearStructure';
import { Row } from '../RowImage';
import { useEffect, useState } from 'react';

import styles from './yearStructure.module.css';

const list = [
  {
    id: 1,
    name: 'І семестр – 01 вересня по 22 грудня 2023 року',
  },
  {
    id: 2,
    name: 'ІІ семестр – 08 січня по 31 травня 2024 року',
  },
  {
    id: 3,
    name: 'Осінні канікули -  з 28 жовтня по 03 листопада 2023 року',
  },
  {
    id: 4,
    name: 'Зимові канікули -  з 28 жовтня по 03 листопада 2023 року',
  },
];

function ComponentYearStructure({ role }) {
  const [list, setList] = useState([]);
  const [error, setError] = useState(null);

  const fetchList = async () => {
    try {
      const response = await fetch('http://localhost:8080/school-structure');
      if (!response.ok) {
        throw new Error('Failed to fetch list');
      }
      const data = await response.json();
      setList(data);
    } catch (error) {
      setError('Failed to fetch list');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <section
      className={styles.container}
      style={role === 'admin' ? {} : { padding: '0px' }}
    >
      <div className={styles.header}>
        <p
          className={styles.text}
          style={role === 'admin' ? {} : { fontSize: '24px' }}
        >
          Структура навчального року
        </p>
        {role === 'admin' && (
          <ModalYearStructure type={'add'} fetchList={fetchList} />
        )}
      </div>

      <div className={styles.list}>
        {list.map((row) => (
          <Row
            row={row}
            key={row}
            height={'61px'}
            role={role}
            type={'year_structure'}
            fetchData={fetchList}
          />
        ))}
      </div>
    </section>
  );
}

export default ComponentYearStructure;
