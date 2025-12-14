import { useState, useEffect } from 'react';
import { Button } from '../Button';
import { Fade, Modal, Backdrop } from '@mui/material';
import styles from './styles.module.css';
import { apiFetch } from '../../services/api';

export default function ModalTeacherMessage({
  type = 'add',
  fetchMessages,
  classId = null,
}) {
  const [open, setOpen] = useState(false);
  const [receiverId, setReceiverId] = useState('');
  const [content, setContent] = useState('');
  const [recipients, setRecipients] = useState([]);
  const [error, setError] = useState(null);

  const handleOpen = () => {
    setOpen(true);
    fetchRecipients(classId);
  };

  const handleClose = () => {
    setOpen(false);
    setReceiverId('');
    setContent('');
    setError(null);
  };

  const fetchRecipients = async (classId = null) => {
    try {
      const query = classId ? `?classId=${classId}` : '';
      const data = await apiFetch(`/messages/recipients${query}`);
      setRecipients(data);
    } catch (err) {
      setError('Не вдалося завантажити список отримувачів');
    }
  };

  const handleSubmit = async () => {
    if (!receiverId || !content) {
      setError('Заповніть всі поля!');
      return;
    }

    try {
      await apiFetch('/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receiverId, content }),
      });
      fetchMessages();
      handleClose();
    } catch (err) {
      setError('Помилка при надсиланні повідомлення');
    }
  };

  return (
    <div>
      <Button
        text="Надіслати повідомлення"
        onClick={handleOpen}
        className={styles.sendButton}
      />

      <Modal
        open={open}
        onClose={handleClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{ timeout: 500 }}
      >
        <Fade in={open}>
          <div className={styles.modal}>
            <div className={styles.container}>
              <div className={styles.header}>Надіслати повідомлення</div>
              <div className={styles.content}>
                <select
                  value={receiverId}
                  onChange={(e) => setReceiverId(e.target.value)}
                  className={styles.name}
                >
                  <option value="">Оберіть отримувача</option>
                  {recipients.map((r) => (
                    <option key={r._id} value={r._id}>
                      {r.email}
                    </option>
                  ))}
                </select>
                <textarea
                  placeholder="Введіть текст повідомлення"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className={styles.message}
                  rows={20}
                />
                {error && <p style={{ color: 'red' }}>{error}</p>}
              </div>
              <div className={styles.button_group}>
                <Button
                  text="Відхилити"
                  onClick={handleClose}
                  type="outlined"
                />
                <Button text="Надіслати" onClick={handleSubmit} />
              </div>
            </div>
          </div>
        </Fade>
      </Modal>
    </div>
  );
}
