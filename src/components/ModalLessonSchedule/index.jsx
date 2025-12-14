import { useEffect, useState } from "react";
import { Button } from "../Button";
import { Fade, Modal } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";
import styles from "./styles.module.css";

export default function ModalLessonSchedule({ type, id, fetchSchedules }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setTitle("");
    setFile(null);
    setError(null);
  };

  useEffect(() => {
    if (type === "edit" && id) {
      fetch(`http://localhost:8080/lessons/${id}`)
        .then((response) => response.json())
        .then((data) => {
          const { title } = data;
          setTitle(title);
        })
        .catch((error) => {
          console.error("Error fetching admin details:", error);
        });
    }
  }, [type, id, open]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!title) {
      setError("Назва обов'язкова");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("files", file);

    try {
      const response = await fetch(
        type === "add"
          ? "http://localhost:8080/lessons"
          : `http://localhost:8080/lessons/${id}`,
        {
          method: type === "add" ? "POST" : "PUT",
          body: formData,
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      fetchSchedules();
      handleClose();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div>
      {type === "add" && <Button text={"Завантажити"} onClick={handleOpen} />}
      {type === "edit" && (
        <button
          style={{
            backgroundColor: "transparent",
            cursor: "pointer",
            fontSize: "16px",
          }}
          onClick={handleOpen}
        >
          Редагувати
        </button>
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
              <div className={styles.header}>Додати розклад</div>
              <div className={styles.content}>
                <input
                  type="text"
                  placeholder="Введіть назву..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={styles.name}
                />
                <button
                  className={styles.fileInput}
                  onClick={() => document.getElementById("fileInput").click()}
                >
                  <input
                    accept="image/*"
                    id="fileInput"
                    type="file"
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                  />
                  Завантажити файл
                </button>
                <div className={styles.fileNames}>
                  {file && (
                    <img
                      src={URL.createObjectURL(file)}
                      alt="Selected"
                      className={styles.previewImage}
                    />
                  )}
                </div>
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
