import { useEffect, useState } from 'react';
import { Button } from '../Button';
import { Fade, Modal } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import styles from './styles.module.css';
import { apiFetch } from '../../services/api';

export default function ModalDiary({ type, classId, diaryId, fetchDiary }) {
  const [open, setOpen] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [students, setStudents] = useState([]);
  const [subject, setSubject] = useState('');
  const [date, setDate] = useState('');
  const [topic, setTopic] = useState('');
  const [homework, setHomework] = useState('');
  const [grade, setGrade] = useState('');
  const [error, setError] = useState(null);

  const handleOpen = () => {
    setOpen(true);
    fetchStudents();
  };

  const handleClose = () => {
    setOpen(false);
    setStudentId('');
    setSubject('');
    setDate('');
    setTopic('');
    setHomework('');
    setGrade('');
    setError(null);
  };

  // Завантажуємо список учнів класу
  const fetchStudents = async () => {
    console.log(classId);
    
    if (!classId) return;
    try {
      const data = await apiFetch(`/teacher/classes/${classId}/students`);
      setStudents(data);
    } catch (err) {
      console.error(err);
      setError('Не вдалося завантажити учнів');
    }
  };

  // Завантажуємо дані для редагування
  const fetchDiaryEntry = async () => {
    if (!diaryId || !open) return;
    try {
      const data = await apiFetch(`/teacher/diary/${diaryId}`);
      setStudentId(data.studentId._id);
      setSubject(data.subject);
      setDate(new Date(data.date).toISOString().slice(0, 10));
      setTopic(data.topic);
      setHomework(data.homework);
      setGrade(data.grade);
    } catch (err) {
      console.error(err);
      setError('Не вдалося завантажити запис');
    }
  };

  useEffect(() => {
    if (diaryId && open) fetchDiaryEntry();
  }, [diaryId, open]);

  const handleSubmit = async () => {
    if (!studentId || !subject || !date || !topic) {
      setError('Заповніть необхідні поля!');
      return;
    }

    const body = { studentId, subject, date, topic, homework, grade };

    try {
      if (type === 'add') {
        await apiFetch('/teacher/diary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...body, classId }),
        });
      } else {
        await apiFetch(`/teacher/diary/${diaryId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
      }
      fetchDiary();
      handleClose();
    } catch (err) {
      console.error(err);
      setError('Помилка при збереженні запису');
    }
  };

  return (
    <div>
      {type === 'add' && <Button text="Додати запис" onClick={handleOpen} />}
      {type === 'edit' && (
        <button className={styles.table_footer_edit} onClick={handleOpen}>
          Редагувати
        </button>
      )}

      <Modal
        open={open}
        onClose={handleClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 1500 }}
      >
        <Fade in={open}>
          <div className={styles.modal}>
            <div className={styles.container}>
              <div className={styles.header}>
                {type === 'add' ? 'Додати запис' : 'Редагувати запис'}
              </div>
              <div className={styles.content}>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className={styles.name}
                >
                  <option value="">Оберіть учня</option>
                  {students.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.email}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Предмет"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={styles.name}
                />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={styles.name}
                />
                <input
                  type="text"
                  placeholder="Тема уроку"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={styles.name}
                />
                <input
                  type="text"
                  placeholder="Домашнє завдання"
                  value={homework}
                  onChange={(e) => setHomework(e.target.value)}
                  className={styles.name}
                />
                <input
                  type="number"
                  placeholder="Оцінка"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  min={1}
                  max={12}
                  className={styles.name}
                />
                {error && <p style={{ color: 'red' }}>{error}</p>}
              </div>
              <div className={styles.button_group}>
                <Button
                  text="Відхилити"
                  onClick={handleClose}
                  type="outlined"
                />
                <Button
                  text={type === 'add' ? 'Додати' : 'Оновити'}
                  onClick={handleSubmit}
                />
              </div>
            </div>
          </div>
        </Fade>
      </Modal>
    </div>
  );
}
