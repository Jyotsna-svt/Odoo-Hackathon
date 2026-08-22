import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/")
      .then((response) => {
        setMessage(response.data);
      })
      .catch((error) => {
        console.log(error);
        setMessage("Backend connection failed");
      });
  }, []);

  return (
    <div>
      <h1>Employee Management System</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;