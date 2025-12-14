import React from "react";
import ModalLesson from "../ModalLesson";

export const RingsCard = ({ day, role, fetchSchedules }) => {
  const table = {
    display: "flex",
    flexDirection: "column",
    width: "32%",
    padding: "25px 25px 0",
    border: "1px solid #d9d9d9",
    borderRadius: "20px",
    marginBottom: "20px",
  };
  const table_title = {
    fontSize: "18px",
    marginBottom: "20px",
  };
  const table_row = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "16px",
  };
  const divider = {
    height: "1px",
    width: "calc(100% + 50px)",
    position: "relative",
    left: "-25px",
    backgroundColor: "#D9D9D9",
    marginTop: "auto",
  };
  const table_footer_edit = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "8px",
    fontSize: "16px",
    width: "50%",
  };

  const calculateBreak = (currentLessonEnd, nextLessonStart) => {
    const [currentEndHour, currentEndMinute] = currentLessonEnd
      .split(":")
      .map(Number);
    const [nextStartHour, nextStartMinute] = nextLessonStart
      .split(":")
      .map(Number);

    const currentEndTotalMinutes = currentEndHour * 60 + currentEndMinute;
    const nextStartTotalMinutes = nextStartHour * 60 + nextStartMinute;

    return nextStartTotalMinutes - currentEndTotalMinutes;
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/call-schedule/${day._id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete schedule");
      }

      fetchSchedules();
      console.log("Schedule deleted successfully");
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={table}>
      <p style={table_title}>{day.title}</p>
      {day.schedule.map((lesson, index) => (
        <div key={lesson._id} style={table_row}>
          <p style={{ fontSize: "18px" }}>{index + 1} урок</p>
          <p style={{ fontSize: "18px" }}>{lesson.start}</p> -
          <p style={{ fontSize: "18px" }}>{lesson.end}</p>
          {index < day.schedule.length - 1 ? (
            <p style={{ fontSize: "14px", color: "#757575" }}>
              Перерва{" "}
              {calculateBreak(lesson.end, day.schedule[index + 1].start)} хв
            </p>
          ) : (
            <p style={{ fontSize: "14px", color: "#757575" }}>останній урок</p>
          )}
        </div>
      ))}
      {role === "admin" && <div style={divider}></div>}
      {role === "admin" && (
        <div style={{ display: "flex" }}>
          <div
            style={{
              ...table_footer_edit,
            }}
          >
            <ModalLesson type={"edit"} id={day._id} fetchSchedules={fetchSchedules}/>
          </div>
          <button
            style={{
              ...table_footer_edit,
              borderLeft: "1px solid #D9D9D9",
              color: "#cb0000",
              cursor: "pointer",
              backgroundColor: "transparent",
            }}
            onClick={handleDelete}
          >
            Видалити
          </button>
        </div>
      )}
    </div>
  );
};
