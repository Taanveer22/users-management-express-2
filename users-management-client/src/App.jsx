import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const handleAddUser = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    // console.log(name, email);
    const user = { name, email };
    console.log(user);

    fetch("http://localhost:5000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("client post response ", data);
        // updated users in the ui
        const newUsers = [...users, data];
        setUsers(newUsers);
      });
  };

  return (
    <>
      <h1>client side output</h1>
      <h2>total users : {users.length}</h2>
      <form onSubmit={handleAddUser}>
        <input type="text" name="name" id="" /> <br /> <br />
        <input type="email" name="email" id="" /> <br /> <br />
        <input type="submit" value="Add User" id="" /> <br /> <br />
      </form>
      <div className="">
        {users.map((item) => (
          <li key={item.id}>
            {item.id}: {item.name} : {item.email}
          </li>
        ))}
      </div>
    </>
  );
}

export default App;
