import React from "react";
import ModalAdminPerson from "../ModalAdminPerson";

export const AdminCard = ({ person, role, fetchAdministration }) => {
  const table = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "32%",
    padding: "20px 20px 0",
    border: "1px solid #d9d9d9",
    borderRadius: "20px",
    marginBottom: "20px",
  };
  const table_title = {
    fontSize: "16px",
    marginBottom: "20px",
    fontWeight: "700",
    textAlign: "center",
    marginTop: "10px",
  };
  const table_img = {
    width: "100%",
    maxWidth: '400px'
  };

  const table_name = {
    fontSize: "16px",
    marginBottom: "20px",
    fontWeight: "400",
    textAlign: "center",
    marginTop: "auto",
  };

  const divider = {
    height: "1px",
    width: "calc(100% + 40px)",
    position: "relative",
    backgroundColor: "#D9D9D9",
  };
  const table_footer_edit = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "8px",
    fontSize: "16px",
    width: "50%",
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/administration/${person._id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete data");
      }

      fetchAdministration();
      console.log("Data deleted successfully");
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={table}>
      <img
        src={`http://localhost:8080/administration/files/${person.files[0]}`}
        alt="Персона"
        style={table_img}
      />
      <p style={table_title}>{person.title}</p>
      <p style={table_name}>{person.name}</p>
      {role === "admin" && <div style={divider}></div>}
      {role === "admin" && (
        <div style={{ display: "flex", width: "100%" }}>
          <div
            style={{
              ...table_footer_edit,
            }}
          >
            <ModalAdminPerson
              type={"edit"}
              id={person._id}
              fetchAdministration={fetchAdministration}
            />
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
