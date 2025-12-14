import { useEffect, useState } from "react";
import { Button } from "../Button";

import { Fade, Modal } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";

import styles from "./styles.module.css";

export default function ModalStatut({ type, fetchStatut, id }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [files, setFiles] = useState(null);

  useEffect(() => {
    if (type === "edit" && id) {
      fetch(`http://localhost:8080/statut/${id}`)
        .then((response) => response.json())
        .then((data) => {
          const { title } = data;
          setTitle(title);
        })
        .catch((error) => {
          console.error("Error fetching statut details:", error);
        });
    }
  }, [type, id, open]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setTitle("");
    setFiles(null);
  };

  const handleFileChange = (e) => {
    setFiles(e.target.files[0]);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("files", files);

    try {
      const response = await fetch(
        type === "add"
          ? "http://localhost:8080/statut"
          : `http://localhost:8080/statut/${id}`,
        {
          method: type === "add" ? "POST" : "PUT",
          body: formData,
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      fetchStatut();
      handleClose();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div>
      {type === "add" && <Button text={"Створити"} onClick={handleOpen} />}
      {type === "edit" && (
        <button className={styles.button} onClick={handleOpen}>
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
              <p className={styles.header}>
                {type === "add" ? "Додати статут" : "Редагувати статут"}
              </p>{" "}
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
                    id="fileInput"
                    type="file"
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                    multiple
                  />
                  Завантажити файли
                </button>
                <div className={styles.fileNames}>
                  {files && (
                    <img
                      src={URL.createObjectURL(files)}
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
                />{" "}
              </div>
            </div>
          </div>
        </Fade>
      </Modal>
    </div>
  );
}
