import { forwardRef } from "react";
// ID CARD GENERATOR FORM
const Idcom = forwardRef(function Idcom({ data }, ref) {
  return (
    <div className="id-card" ref={ref}>
      <div className="card-header">
        <h2>{data.companyName || "Company Name"}</h2>
        <p>{data.companySlogan || "Company Slogan"}</p>
      </div>
      <div className="card-body">
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Position:</strong> {data.position}</p>
        <p><strong>Mobile:</strong> {data.mobile}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Address:</strong> {data.address}</p>
      </div>
      <div className="card-footer"></div>
    </div>
  );
});

export default Idcom;
