import { useEffect, useState } from "react";
import { Button } from "../Button";
import { Fade, Modal } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";
import styles from "./styles.module.css";

export default function ModalAchievements({ fetchAchivement, type, id }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState([]);
  const [mainPhoto, setMainPhoto] = useState(null);
  const [error, setError] = useState(null);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setTitle("");
    setDescription("");
    setFiles([]);
    setMainPhoto(null);
  };

  const fetchSchedule = async () => {
    try {
      const response = await fetch(`http://localhost:8080/achievements/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      if (data) {
        setTitle(data.title);
        setDescription(data.description);
      }
    } catch (error) {
      setError("Failed to fetch data");
      console.error(error);
    }
  };

  useEffect(() => {
    if (id && open) {
      fetchSchedule();
    }
  }, [id, open]);

  const handleFileChange = (e) => {
    setFiles([...files, ...Array.from(e.target.files)]);
  };

  const handleImageChange = (e) => {
    setMainPhoto(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!title) {
      setError("Назва обов'язкова");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("mainPhoto", mainPhoto);
    files.forEach((file) => {
      formData.append("files", file);
    });

    try {
      const response = await fetch(
        type === "add"
          ? "http://localhost:8080/achievements"
          : `http://localhost:8080/achievements/${id}`,
        {
          method: type === "add" ? "POST" : "PUT",
          body: formData,
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      fetchAchivement();
      handleClose();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div>
      {type === "add" && <Button text={"Створити"} onClick={handleOpen} />}
      {type === "edit" && (
        <button className={styles.table_footer_edit} onClick={handleOpen}>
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
              <div className={styles.header}>
                {type === "add" ? "Додати досягнення" : "Оновити досягнення"}
              </div>
              <div className={styles.content}>
                <input
                  type="text"
                  placeholder="Введіть назву..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={styles.name}
                />

                <textarea
                  placeholder="Введіть опис..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={styles.description}
                  rows={4}
                />

                <button
                  className={styles.fileInput}
                  onClick={() => document.getElementById("imageInput").click()}
                >
                  Завантажити фото на обкладинку
                </button>
                <input
                  id="imageInput"
                  type="file"
                  style={{ display: "none" }}
                  onChange={handleImageChange}
                  accept="image/*"
                />
                <div className={styles.fileNames}>
                  {mainPhoto && (
                    <img
                      src={URL.createObjectURL(mainPhoto)}
                      alt="Selected"
                      className={styles.previewImage}
                    />
                  )}
                </div>

                <button
                  className={styles.fileInput}
                  onClick={() => document.getElementById("filesInput").click()}
                >
                  Завантажити додаткові фото
                </button>
                <input
                  id="filesInput"
                  type="file"
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                  multiple
                />
                <div className={styles.fileNames}>
                  {files.map((file, index) => (
                    <div key={index}>{file.name}</div>
                  ))}
                </div>
              </div>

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
