import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState("");
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const API = process.env.NEXT_PUBLIC_API_URL;

  const register = async () => {
    try {
      await axios.post(`${API}/auth/register`, {
        name,
        email,
        password
      });

      alert("Registered successfully  Now login");
      setIsLogin(true);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(`${API}/auth/login`, {
        email,
        password
      });

      setToken(res.data.token);
      fetchNotes(res.data.token);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const logout = () => {
    setToken("");
    setNotes([]);
    setTitle("");
    setContent("");
    setIsLogin(true);
  };

  const fetchNotes = async (jwt = token) => {
    try {
      const res = await axios.get(`${API}/notes`, {
        headers: { Authorization: jwt }
      });

      setNotes(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const addNote = async () => {
    try {
      await axios.post(
        `${API}/notes`,
        { title, content },
        { headers: { Authorization: token } }
      );

      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const updateNote = async (id) => {
    try {
      await axios.put(
        `${API}/notes/${id}`,
        { title: "Updated", content: "Updated content" },
        { headers: { Authorization: token } }
      );

      fetchNotes();
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(
        `${API}/notes/${id}`,
        { headers: { Authorization: token } }
      );

      fetchNotes();
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}> Notes App</h1>

      {!token && (
        <div style={styles.authBox}>
          <div style={styles.centerButtons}>
            <button style={styles.toggleBtn} onClick={() => setIsLogin(true)}>
              Login
            </button>

            <button style={styles.toggleBtn} onClick={() => setIsLogin(false)}>
              Register
            </button>
          </div>

          <br />

          {!isLogin && (
            <div style={styles.formBox}>
              <input style={styles.input} placeholder="Name" onChange={(e) => setName(e.target.value)} />
              <input style={styles.input} placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
              <input style={styles.input} placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
              <button style={styles.mainBtn} onClick={register}>Create Account</button>
            </div>
          )}

          {isLogin && (
            <div style={styles.formBox}>
              <input style={styles.input} placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
              <input style={styles.input} placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
              <button style={styles.mainBtn} onClick={login}>Login</button>
            </div>
          )}
        </div>
      )}

      {token && (
        <div style={styles.notesBox}>
          <h2> Your Notes</h2>

          <div style={styles.centerButtons}>
            <button style={styles.smallBtn} onClick={() => fetchNotes()}>
              Refresh
            </button>

            <button
              style={{ ...styles.smallBtn, backgroundColor: "#ff4d4d", color: "white" }}
              onClick={logout}
            >
              Logout
            </button>
          </div>

          <div style={styles.formBox}>
            <input style={styles.input} placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input style={styles.input} placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
            <button style={styles.mainBtn} onClick={addNote}>Add Note</button>
          </div>

          <hr />

          {notes.map((n, index) => (
            <div key={n._id} style={styles.noteCard}>
              <h3>{index + 1}. {n.title}</h3>
              <p>{n.content}</p>

              <div style={styles.buttonGroup}>
                <button style={styles.editBtn} onClick={() => updateNote(n._id)}>
                  Edit
                </button>

                <button style={styles.deleteBtn} onClick={() => deleteNote(n._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: 30,
    fontFamily: "Arial",
    textAlign: "center"
  },
  title: {
    marginBottom: 20
  },
  authBox: {
    marginTop: 30
  },
  centerButtons: {
    display: "flex",
    justifyContent: "center",
    gap: 20,
    marginBottom: 20
  },
  toggleBtn: {
    padding: "10px 20px",
    cursor: "pointer"
  },
  formBox: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    alignItems: "center"
  },
  input: {
    padding: 10,
    width: 250
  },
  mainBtn: {
    padding: "10px 20px",
    cursor: "pointer",
    marginTop: 10
  },
  smallBtn: {
    padding: "6px 12px",
    cursor: "pointer"
  },
  notesBox: {
    marginTop: 20
  },
  noteCard: {
    border: "1px solid #ccc",
    padding: 10,
    margin: "10px auto",
    width: 750,
    borderRadius: 5,
    textAlign: "left"
  },
  buttonGroup: {
    display: "flex",
    gap: 10,
    marginTop: 10
  },
  editBtn: {
    padding: "6px 12px",
    cursor: "pointer",
    color: "black",
    border: "none",
    borderRadius: 4
  },
  deleteBtn: {
    padding: "6px 12px",
    cursor: "pointer",
    color: "black",
    border: "none",
    borderRadius: 4
  }
};