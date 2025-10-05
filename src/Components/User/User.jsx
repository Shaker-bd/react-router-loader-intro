import React, { useRef } from "react";
import { Link } from "react-router";
import Modals from "../Modals/Modals";

const User = ({ user }) => {
  const {
    id,
    name,
    address: { city: address },
    phone,
  } = user;

  const dialogRef = useRef();
  const handleModal = () => {
    dialogRef.current.showModal();
  };
  return (
    <div className="border-2 border-purple-400 p-5 m-5 rounded-lg">
      <h3 className="font-bold text-blue-700">Name: {name}</h3>
      <p>Phone:{phone}</p>
      <p>
        <small>Address:{address}</small>
      </p>
      <div className="flex flex-col gap-2">
        <Link className="btn" to={`/users/${id}`}>
          Show more
        </Link>
        <button onClick={handleModal} className="btn btn-primary">
          Modal Show
        </button>
      </div>
      <Modals dialogRef={dialogRef} user={user} />
    </div>
  );
};

export default User;
