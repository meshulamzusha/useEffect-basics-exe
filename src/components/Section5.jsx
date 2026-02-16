import React, { useEffect, useState } from "react";

function Section5() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fullName, setFullName] = useState("");

  useEffect(() => {
    setFullName(firstName + lastName);
  }, [firstName, lastName]);

  const handelSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const formJson = Object.fromEntries(formData.entries());
    setFirstName(formJson.fname)
    setLastName(formJson.lname)
  };

  return (
    <div>
      <form onSubmit={handelSubmit}>
        <label htmlFor="fname">First Name:</label>
        <input
          type="text"
          name="fname"
        />
        <label htmlFor="lname">Last Name:</label>
        <input
          type="text"
          name="lname"
        />
        <input type="submit" value={"Submit"} />
      </form>
      <div>{fullName}</div>
    </div>
  );
}

export default Section5;
