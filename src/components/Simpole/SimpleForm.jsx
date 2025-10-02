import React from "react";

const SimpleForm = () => {
  const handleClick = (e) => {
    e.preventDefault();
    let name = e.target.name.value;
    let email = e.target.email.value;
    alert(`✅ Welcome ${name} Email ID: ${email}  `);
  };

  return (
    <div>
      <form onSubmit={handleClick}>
        <input type="text" name="name" placeholder="Your Name" />
        <br />
        <input type="email" name="email" id="" placeholder="Your Email" />

        <br />

        <br />
        <input
          style={{
            backgroundColor: "blue",
            color: "white",
            border: "2px solid green",
            borderRadius: "20px",
          }}
          type="Submit"
          value="Submite"
        />
      </form>
    </div>
  );
};

export default SimpleForm;
