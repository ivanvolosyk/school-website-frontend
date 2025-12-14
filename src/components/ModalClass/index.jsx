import { useEffect, useState } from 'react';
import { Button } from '../Button';
import { Fade, Modal } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import styles from './styles.module.css';
import { apiFetch } from '../../services/api';

export default function ModalClass({ fetchClasses, type, id }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [year, setYear] = useState('');
  const [error, setError] = useState(null);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setName('');
    setYear('');
    setError(null);
  };

  const fetchData = async () => {
    try {
      const data = await apiFetch(`/classes/${id}`);

      if (data) {
        setName(data.name);
        setYear(data.year);
      }
    } catch (err) {
      console.error(err);
      setError('Не вдалося завантажити дані класу');
    }
  };

  useEffect(() => {
    if (id && open) fetchData();
  }, [id, open]);

  const handleSubmit = async () => {
    if (!name || !year) {
      setError("Поля 'Назва' та 'Рік' обов'язкові");
      return;
    }

    const body = { name, year };

    try {
      await apiFetch(type === 'add' ? '/classes' : `/classes/${id}`, {
        method: type === 'add' ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      fetchClasses();
      handleClose();
    } catch (err) {
      console.error(err);
      setError('Помилка при збереженні класу');
    }
  };

  return (
    <div>
      {type === 'add' && <Button text="Створити" onClick={handleOpen} />}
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
                {type === 'add' ? 'Додати клас' : 'Редагувати клас'}
              </div>
              <div className={styles.content}>
                <input
                  type="text"
                  placeholder="Назва класу"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={styles.name}
                />
                <input
                  type="text"
                  placeholder="Рік"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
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
                  text={type === 'add' ? 'Створити' : 'Оновити'}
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
