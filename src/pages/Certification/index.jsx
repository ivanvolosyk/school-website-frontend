import { useEffect, useState } from 'react';
import ModalCertification from '../../components/ModalCertification';
import { Row } from '../../components/RowImage';
import { list } from '../../consts/consts';

import styles from './certification.module.css';

function Certification() {
  const [сertification, setCertification] = useState([]);
  const [error, setError] = useState(null);

  const fetchCertification = async () => {
    try {
      const response = await fetch('http://localhost:8080/attestation');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setCertification(data);
    } catch (error) {
      setError('Failed to fetch data');
      console.error(error);
    }
  };

  console.log(сertification);

  useEffect(() => {
    fetchCertification();
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <p className={styles.text}>Атестація</p>
        <ModalCertification
          type={'add'}
          fetchCertification={fetchCertification}
        />
      </div>
      <div className={styles.list}>
        {сertification.map((row) => (
          <Row
            fetchData={fetchCertification}
            row={row}
            key={row}
            height={'125px'}
            role={'admin'}
            type={'attestation'}
          />
        ))}
      </div>
    </section>
  );
}

export default Certification;
