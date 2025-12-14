import { useEffect, useState } from 'react';
import styles from './styles.module.css';
import { apiFetch } from '../../services/api';
import ModalMessage from '../../components/ModalMessage';

function StudentDiary() {
  const [diary, setDiary] = useState([]);
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState(null);

  const fetchDiary = async () => {
    try {
      const response = await apiFetch('/student/diary');
      setDiary(response);
    } catch (error) {
      setError(error.message);
      console.error(error);
    }
  };

  const fetchMessages = async () => {
    try {
      const data = await apiFetch('/messages/inbox');
      setMessages(data);
    } catch (err) {
      setError('Не вдалося завантажити повідомлення');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDiary();
    fetchMessages();
  }, []);

  return (
    <section className={styles.container}>
      <p className={styles.title}>Щоденник</p>
      {error && <p className={styles.error}>{error}</p>}

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Предмет</th>
            <th>Дата</th>
            <th>Тема уроку</th>
            <th>Домашнє завдання</th>
            <th>Оцінка</th>
            <th>Вчитель</th>
          </tr>
        </thead>
        <tbody>
          {diary.length > 0 ? (
            diary.map((row, index) => (
              <tr key={index}>
                <td>{row.subject}</td>
                <td>{new Date(row.date).toLocaleDateString()}</td>
                <td>{row.topic}</td>
                <td>{row.homework}</td>
                <td>{row.grade}</td>
                <td>{row.teacherId?.email || '—'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">Дані відсутні</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Блок повідомлень */}
      <p className={styles.title} style={{ marginTop: '30px' }}>
        Повідомлення
      </p>

      <ModalMessage type="add" fetchMessages={fetchMessages} />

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
    </section>
  );
}

export default StudentDiary;
