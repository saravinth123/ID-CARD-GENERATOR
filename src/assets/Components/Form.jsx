import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import Idcom from "./idcom";
import "./Twowaybind.css";

function Form() {
  const [data, setData] = useState({
    companyName: "", companySlogan: "", name: "", position: "",
    mobile: "", email: "", website: "", address: "", photo: ""
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo" && files[0]) {
      setData({ ...data, photo: URL.createObjectURL(files[0]) });
    } else {
      setData({ ...data, [name]: value });
    }
  };

  const cardRef = useRef();

  const handleSave = () => {
    html2canvas(cardRef.current).then(canvas => {
      const link = document.createElement("a");
      link.download = `${data.companyName || "idcard"}.png`;
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  const handleReset = () =>
    setData({ companyName: "", companySlogan: "", name: "", position: "", mobile: "", email: "", website: "", address: "", photo: "" });

  const fields = [
    ["Company Name", "companyName"], ["Company Slogan", "companySlogan"],
    ["Name", "name"], ["Position", "position"], ["Mobile", "mobile"],
    ["Email", "email"], ["Website", "website"], ["Address", "address"],
  ];

  return (
    <div className="page">
      <h1 className="title">Company Details Form</h1>
      <div className="layout">
        <div className="form-section">
          {fields.map(([label, key]) => (
            <div className="field" key={key}>
              <label>{label}</label>
              <input name={key} value={data[key]} onChange={handleChange} />
            </div>
          ))}
          <button className="reset-btn" onClick={handleReset}>Reset</button>
        </div>
        <div className="card-actions">
          <Idcom data={data} ref={cardRef} />
          <button className="save-btn" onClick={handleSave}>⬇ Save ID Card</button>
        </div>
      </div>
    </div>
  );
}

export default Form;
