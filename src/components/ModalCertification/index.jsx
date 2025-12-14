import { useEffect, useState } from "react";
import { Button } from "../Button";

import { Fade, Modal } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";

import styles from "./styles.module.css";

export default function ModalCertification({ fetchCertification, type, id }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState(null);

  useEffect(() => {
    if (type === "edit" && id) {
      fetch(`http://localhost:8080/attestation/${id}`)
        .then((response) => response.json())
        .then((data) => {
          const { description, title } = data;
          setTitle(title);
          setDescription(description);
        })
        .catch((error) => {
          console.error("Error fetching admin details:", error);
        });
    }
  }, [type, id, open]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setTitle("");
    setDescription("");
    setFiles(null);
  };

  const handleFileChange = (e) => {
    setFiles(e.target.files[0]);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (files) {
      formData.append("files", files);
    }

    try {
      const response = await fetch(
        type === "add"
          ? "http://localhost:8080/attestation"
          : `http://localhost:8080/attestation/${id}`,
        {
          method: type === "add" ? "POST" : "PUT",
          body: formData,
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      fetchCertification();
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
                {type === "add" ? "Нова атестація" : "Редагувати атестацію"}
              </p>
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
                />
              </div>
            </div>
          </div>
        </Fade>
      </Modal>
    </div>
  );
}
