import { useEffect, useState } from 'react';

import styles from './styles.module.css';
import ModalDiary from '../../components/ModalDiary';
import ModalMessage from '../../components/ModalMessage';

function TeacherClasses() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [diary, setDiary] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [messages, setMessages] = useState([]);

  const fetchMessages = async (classId = null) => {
    try {
      const query = classId ? `?classId=${classId}` : '';
      const response = await fetch(
        `http://localhost:8080/messages/inbox${query}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );
      if (!response.ok) throw new Error('Не вдалося завантажити повідомлення');
      const data = await response.json();
      setMessages(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await fetch('http://localhost:8080/teacher/classes', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      if (!response.ok) throw new Error('Не вдалося завантажити класи');
      const data = await response.json();
      setClasses(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchDiary = async (classId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/teacher/classes/${classId}/diary`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );
      if (!response.ok) throw new Error('Не вдалося завантажити щоденник');
      const data = await response.json();
      setDiary(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchMaterials = async (classId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/teacher/materials/${classId}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );
      if (!response.ok) throw new Error('Не вдалося завантажити матеріали');
      const data = await response.json();
      setMaterials(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file || !selectedClass) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('classId', selectedClass._id);

    try {
      const response = await fetch('http://localhost:8080/teacher/materials', {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: formData,
      });
      if (!response.ok) throw new Error('Помилка при завантаженні файлу');
      await fetchMaterials(selectedClass._id);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteMaterial = async (materialId) => {
    if (!window.confirm('Ви впевнені, що хочете видалити файл?')) return;

    try {
      const response = await fetch(
        `http://localhost:8080/teacher/materials/${materialId}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        }
      );
      if (!response.ok) throw new Error('Не вдалося видалити файл');
      fetchMaterials(selectedClass._id);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleClassClick = (cls) => {
    setSelectedClass(cls);
    fetchDiary(cls._id);
    fetchMaterials(cls._id);
    fetchMessages(cls._id);
  };

  const filteredMaterials = materials.filter((mat) =>
    mat.originalName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className={styles.container}>
      <p className={styles.title}>Ваші класи</p>
      {error && <p className={styles.error}>{error}</p>}

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '20px',
        }}
      >
        {classes.length > 0 ? (
          classes.map((cls) => (
            <button
              key={cls._id}
              style={{
                padding: '10px 15px',
                border: '1px solid #ddd',
                backgroundColor: '#f5f5f5',
                cursor: 'pointer',
                borderRadius: '5px',
                fontWeight: '500',
              }}
              onClick={() => handleClassClick(cls)}
            >
              {cls.name} ({cls.year})
            </button>
          ))
        ) : (
          <p>Класи відсутні</p>
        )}
      </div>

      {selectedClass && (
        <>
          <p className={styles.title}>Щоденник класу: {selectedClass.name}</p>

          <ModalDiary
            type="add"
            classId={selectedClass._id}
            fetchDiary={() => fetchDiary(selectedClass._id)}
          />

          <table className={styles.table}>
            <thead>
              <tr>
                <th>Учень</th>
                <th>Предмет</th>
                <th>Дата</th>
                <th>Тема уроку</th>
                <th>Домашнє завдання</th>
                <th>Оцінка</th>
                <th>Дії</th>
              </tr>
            </thead>
            <tbody>
              {diary.length > 0 ? (
                diary.map((row) => (
                  <tr key={row._id}>
                    <td>{row.studentId.email}</td>
                    <td>{row.subject}</td>
                    <td>{new Date(row.date).toLocaleDateString()}</td>
                    <td>{row.topic}</td>
                    <td>{row.homework}</td>
                    <td>{row.grade}</td>
                    <td>
                      <ModalDiary
                        type="edit"
                        diaryId={row._id}
                        classId={selectedClass._id}
                        fetchDiary={() => fetchDiary(selectedClass._id)}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">Дані відсутні</td>
                </tr>
              )}
            </tbody>
          </table>

          <p className={styles.title} style={{ marginTop: '30px' }}>
            Методичні матеріали ({selectedClass.name})
          </p>

          <input
            type="file"
            onChange={handleFileUpload}
            style={{ marginBottom: '10px' }}
          />

          <input
            type="text"
            placeholder="Пошук за назвою документа..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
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
                    <td>{mat.teacherId.email}</td>
                    <td>{new Date(mat.uploadedAt).toLocaleDateString()}</td>
                    <td
                      style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                      }}
                    >
                      <a
                        href={`http://localhost:8080/uploads/${mat.fileName}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: '5px 10px',
                          backgroundColor: '#1890ff',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '5px',
                          cursor: 'pointer',
                          minHeight: '34px',
                        }}
                      >
                        Завантажити
                      </a>
                      <button
                        onClick={() => handleDeleteMaterial(mat._id)}
                        style={{
                          padding: '5px 10px',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '5px',
                          cursor: 'pointer',
                          backgroundColor: '#ff4d4f',
                          minHeight: '34px',
                          fontSize: '15px',
                          fontFamily: 'Open Sans, Arial, sans-serif',
                        }}
                      >
                        Видалити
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

          <p className={styles.title} style={{ marginTop: '30px' }}>
            Повідомлення ({selectedClass.name})
          </p>

          <ModalMessage type="add" fetchMessages={fetchMessages} classId={selectedClass._id} />

          <table className={styles.table}>
            <thead>
              <tr>
                <th>Вміст</th>
                <th>Дата</th>
                <th>Відправник</th>
              </tr>
            </thead>
            <tbody>
              {messages.length > 0 ? (
                messages.map((msg) => (
                  <tr key={msg._id}>
                    <td>{msg.content}</td>
                    <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                    <td>{msg.sender?.email || '—'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3">Повідомлення відсутні</td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      )}
    </section>
  );
}

export default TeacherClasses;
