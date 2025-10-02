import React from "react";
import "./fromAction.css";
const FromAction = () => {
  const handleFormAction = (formData) => {
    // console.log(formData.get("name"));
    // console.log(formData.get("email"));
    const data = formData.get("name");
    const email = formData.get("email");
    alert(`(User Name: ${data}) (Email Id: ${email})`);
    console.log(data);
    console.log(email);
  };

  return (
    <div>
      <form action={handleFormAction}>
        <input type="text" name="name" placeholder="name" />
        <br />
        <input type="email" name="email" id="" placeholder="Email" />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default FromAction;
