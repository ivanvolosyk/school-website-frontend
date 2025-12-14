import { useEffect, useState } from "react";
import { Button } from "../Button";

import { Fade, Modal } from "@mui/material";
import Backdrop from "@mui/material/Backdrop";

import styles from "./styles.module.css";

export default function ModalYearStructure({ fetchList, type, id }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setTitle("");
  };

  const fetchListItem = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/school-structure/${id}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch list item");
      }
      const data = await response.json();
      if (data) {
        setTitle(data.title);
      }
    } catch (error) {
      setError("Failed to fetch list item");
      console.error(error);
    }
  };

  useEffect(() => {
    if (id && open) {
      fetchListItem();
    }
  }, [id, open]);

  const handleSubmit = async () => {
    setError(null);
    const payload = {
      title,
    };

    try {
      let response;
      if (type === "add") {
        response = await fetch("http://localhost:8080/school-structure", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
      }
      if (type === "edit") {
        response = await fetch(`http://localhost:8080/school-structure/${id}`, {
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
      console.log("Запис створено успішно", data);
      fetchList();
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
              <div className={styles.header}>Створити структуру</div>
              <div className={styles.content}>
                <input
                  type="text"
                  placeholder="Введіть назву..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={styles.name}
                />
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
