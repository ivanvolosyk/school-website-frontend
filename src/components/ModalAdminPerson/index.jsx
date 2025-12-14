import { useState, useEffect } from "react";
import { Button } from "../Button";
import { Fade, Modal } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";

import styles from "./styles.module.css";

export default function ModalAdminPerson({ type, id, fetchAdministration }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (type === "edit" && id) {
      fetch(`http://localhost:8080/administration/${id}`)
        .then((response) => response.json())
        .then((data) => {
          const { name, title } = data;
          setName(name);
          setTitle(title);
        })
        .catch((error) => {
          console.error("Error fetching admin details:", error);
        });
    }
  }, [type, id, open]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setName("");
    setTitle("");
    setFile(null);
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("title", title);
    if (file) {
      formData.append("files", file);
    }

    try {
      const response = await fetch(
        type === "add"
          ? "http://localhost:8080/administration"
          : `http://localhost:8080/administration/${id}`,
        {
          method: type === "add" ? "POST" : "PUT",
          body: formData,
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      fetchAdministration();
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
                {type === "add"
                  ? "Додати адміністрацію"
                  : "Редагувати адміністрацію"}
              </div>
              <div className={styles.content}>
                <input
                  type="text"
                  placeholder="Введіть посаду"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={styles.name}
                />

                <input
                  placeholder="Введіть ПІБ"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={styles.name}
                  type="text"
                />

                <button
                  className={styles.fileInput}
                  onClick={() => document.getElementById("fileInput").click()}
                >
                  Завантажити фото
                </button>
                <input
                  id="fileInput"
                  type="file"
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                  accept="image/*"
                />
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

              <div className={styles.button_group}>
                <Button
                  text={"Відхилити"}
                  onClick={handleClose}
                  type={"outlined"}
                />
                <Button
                  text={type === "add" ? "Створити" : "Оновити"}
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
