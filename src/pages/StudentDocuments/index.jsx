import { useEffect, useState } from 'react';
import styles from './styles.module.css';
import { apiFetch } from '../../services/api';

function StudentDocuments() {
  const [materials, setMaterials] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchMaterials = async () => {
    try {
      const response = await apiFetch('/student/materials');
      setMaterials(response);
    } catch (err) {
      setError(err.message);
      console.error(err);
    }
  };

  const handleDownload = async (materialId, originalName) => {
    try {
      const response = await fetch(
        `http://localhost:8080/student/materials/file/${materialId}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );
      if (!response.ok) throw new Error('Не вдалося завантажити файл');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', originalName);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, []);

  const filteredMaterials = materials.filter((mat) =>
    mat.originalName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className={styles.container}>
      <p className={styles.title}>Методичні матеріали</p>
      {error && <p className={styles.error}>{error}</p>}

      <input
        type="text"
        placeholder="Пошук за назвою документа..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className={styles.searchInput}
        style={{
          marginBottom: '15px',
          padding: '8px',
          width: '100%',
          maxWidth: '250px',
        }}
      />

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Назва файлу</th>
            <th>Вчитель</th>
            <th>Дата</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {filteredMaterials.length > 0 ? (
            filteredMaterials.map((mat) => (
              <tr key={mat._id}>
                <td>{mat.originalName}</td>
                <td>{mat.teacherId?.email || '—'}</td>
                <td>{new Date(mat.uploadedAt).toLocaleDateString()}</td>
                <td
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <button
                    onClick={() => handleDownload(mat._id, mat.originalName)}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#1890ff',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                    }}
                  >
                    Завантажити
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">Матеріали відсутні</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}

export default StudentDocuments;
