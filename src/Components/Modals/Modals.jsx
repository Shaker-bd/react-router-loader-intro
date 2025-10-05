import React from "react";

const Modals = ({ dialogRef, user }) => {
  const { name, username, website } = user;
  return (
    <div>
      <dialog ref={dialogRef} id="my_modal_1" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Name:{name}</h3>
          <p className="py-4">User Name: {username}</p>
          <p className="py-4">Website: {website}</p>
          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default Modals;
