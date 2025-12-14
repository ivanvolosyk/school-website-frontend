import { useEffect, useState } from "react";
import { Button } from "../Button";
import { Fade, Modal } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";
import styles from "./styles.module.css";

const initialEntries = [{ title: "", start: "", end: "" }];

export default function ModalLesson({ fetchSchedules, type, id }) {
  const [open, setOpen] = useState(false);
  const [schedule, setSchedule] = useState(initialEntries);
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null);

  const fetchSchedule = async () => {
    try {
      const response = await fetch(`http://localhost:8080/call-schedule/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch schedules");
      }
      const data = await response.json();
      if (data) {
        setTitle(data.title);
        setSchedule(data.schedule);
      }
    } catch (error) {
      setError("Failed to fetch schedules");
      console.error(error);
    }
  };

  useEffect(() => {
    if (id && open) {
      fetchSchedule();
    }
  }, [id, open]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setSchedule(initialEntries);
    setTitle("");
    setError(null);
  };

  const handleInputChange = (index, event) => {
    const values = [...schedule];
    values[index][event.target.name] = event.target.value;
    setSchedule(values);
  };

  const handleAddEntry = () => {
    setSchedule([...schedule, { title: "", start: "", end: "" }]);
  };

  const handleSubmit = async () => {
    setError(null);
    const payload = {
      title,
      schedule,
    };

    try {
      let response;
      if (type === "add") {
        response = await fetch("http://localhost:8080/call-schedule", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
      }
      if (type === "edit") {
        response = await fetch(`http://localhost:8080/call-schedule/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
      }

      if (!response.ok) {
        throw new Error("Помилка при створенні розкладу");
      }

      const data = await response.json();
      console.log("Розклад створено успішно", data);
      fetchSchedules();
      handleClose();
    } catch (error) {
      setError(error.message);
      console.error("Error:", error);
    }
  };

  return (
    <div>
      {type === "add" && <Button text={"Створити"} onClick={handleOpen} />}
      {type === "edit" && (
        <div className={styles.table_footer_edit} onClick={handleOpen}>
          Редагувати
        </div>
      )}

      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 1500,
        }}
      >
        <Fade in={open}>
          <div className={styles.modal}>
            <div className={styles.container}>
              <div className={styles.header}>Створити розклад</div>
              <div className={styles.content}>
                <input
                  type="text"
                  placeholder="Введіть назву..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={styles.time_title}
                />
                {schedule.map((entry, index) => (
                  <div key={index} className={styles.time_row}>
                    <input
                      type="text"
                      name="title"
                      placeholder={`${index + 1} урок`}
                      value={entry.title}
                      onChange={(event) => handleInputChange(index, event)}
                      className={styles.time_row_text}
                    />
                    <input
                      type="time"
                      name="start"
                      value={entry.start}
                      onChange={(event) => handleInputChange(index, event)}
                      className={styles.time_row_time}
                    />
                    <input
                      type="time"
                      name="end"
                      value={entry.end}
                      onChange={(event) => handleInputChange(index, event)}
                      className={styles.time_row_time}
                    />
                  </div>
                ))}
                <button onClick={handleAddEntry} className={styles.add_button}>
                  Додати ще
                </button>
              </div>

              {error && <p className={styles.error}>{error}</p>}

              <div className={styles.button_group}>
                <Button
                  text={"Відхилити"}
                  onClick={handleClose}
                  type={"outlined"}
                />
                {type === "add" && (
                  <Button text={"Створити"} onClick={handleSubmit} />
                )}
                {type === "edit" && (
                  <Button text={"Оновити"} onClick={handleSubmit} />
                )}
              </div>
            </div>
          </div>
        </Fade>
      </Modal>
    </div>
  );
}
