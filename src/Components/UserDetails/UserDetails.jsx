import React from "react";
import { useLoaderData, useNavigate } from "react-router";
import "./userDetails.css";
const UserDetails = () => {
  const user = useLoaderData();
  const navigate = useNavigate();

  return (
    <div className="card">
      <h1>User Details</h1>
      <h3>Name: {user.name}</h3>
      <p>Phone: {user.phone}</p>
      <p>UserName: {user.username}</p>
      <button className="btn" onClick={() => navigate(-1)}>
        Go Back
      </button>
    </div>
  );
};

export default UserDetails;
