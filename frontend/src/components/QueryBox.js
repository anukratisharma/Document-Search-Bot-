import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function QueryBox() {
  const { user } = useContext(AuthContext);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askQuery = async () => {
    const res = await axios.post("http://localhost:5000/api/query", 
      { question }, 
      { headers: { Authorization: user.token } }
    );
    setAnswer(res.data.answer);
  };

  return (
    <div>
      <h2>Ask a Question</h2>
      <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Enter question..." />
      <button  className="query-btn"  onClick={askQuery}>submit</button>
      <p><strong>Answer:</strong> {answer}</p>
    </div>
  );
}