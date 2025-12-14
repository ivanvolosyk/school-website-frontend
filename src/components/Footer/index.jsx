import React from "react";
import Map from "../../images/map.png";
import "./footer.css";
const Footer = () => {
  return (
    <React.Fragment>
      <div className="footer">
        <div>
          <div>
            <p className="title">Наші контакти:</p>
            <p>Телефон: (03652) 2-62-30</p>
            <p>Мобільний телефон: +380967800594</p>
            <p>E-mail: school1@ukr.net</p>
          </div>
          <div>
            <p className="title">Адреса:</p>
            <p style={{ width: "344px" }}>
              вулиця Василя Жука, 4, Здолбунів, Рівненська область, Україна,
              35704
            </p>
          </div>
          <div className="title">
            <p>Соціальні мережі:</p>
          </div>
        </div>
        <div className="map">
          <img src={Map} alt="" />
        </div>
      </div>
      <div className="copyright">
        <p>
          © 2024 Здолбунівський ліцей №1 Здолбунівської міської ради Рівненської
          області
        </p>
      </div>
    </React.Fragment>
  );
};

export default Footer;
