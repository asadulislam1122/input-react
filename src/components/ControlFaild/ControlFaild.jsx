import { useState } from "react";

const ControlFaild = () => {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [error1, setError1] = useState("");

  const [error, setError] = useState("");
  const handleSubmite = (e) => {
    e.preventDefault();
    alert("✔ Submit Suscfull");
    // console.log("asadullah");
  };
  const hanndlePAssword = (e) => {
    console.log(e.target.value);
    setPassword(e.target.value);
    if (password.length < 6) {
      setError("Minimam 6 later");
    } else {
      setError("");
    }
  };
  // Email
  const handleEmail = (e) => {
    console.log(e.target.value);
    setEmail(e.target.value);

    if (email.length < 12) {
      setError1(
        "ইমেইল অন্তত 12 অক্ষরের হতে হবে এবং ছোট হাতের অক্ষর, সংখ্যা, @, ও .com থাকতে হবে"
      );
    } else {
      setError1("");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmite}>
        <input
          type="email"
          name=""
          id=""
          placeholder="Email"
          onChange={handleEmail}
          // defaultValue={email}
          required
        />
        <br />
        <input
          type="password"
          name=""
          id=""
          placeholder="Password"
          onChange={hanndlePAssword}
          defaultValue={password}
          required
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
      <p style={{ color: "red" }}>
        <small>{error}</small>
      </p>
      <p style={{ color: "red" }}>
        <small>{error1}</small>
      </p>
    </div>
  );
};

export default ControlFaild;
