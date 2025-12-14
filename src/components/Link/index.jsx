import React from "react";
import { NavLink } from "react-router-dom";

export const Link = ({ width, height, text, link, disabled }) => {
  const style = {
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: "600",
    padding: "12px 30px",
    borderRadius: "20px",
    width: width || "auto",
    height: height || "auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <>
      {disabled ? (
        <div style={{ ...style, background: "#919191" }}>{text}</div>
      ) : (
        <NavLink to={link} style={{ ...style, background: "#0683d7" }}>
          {text}
        </NavLink>
      )}
    </>
  );
};
