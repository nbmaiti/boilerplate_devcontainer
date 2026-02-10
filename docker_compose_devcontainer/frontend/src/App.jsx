import { useState, useEffect } from 'react'

const API_URL = "/items"

function App() {
  const [items, setItems] = useState([])
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(API_URL)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setItems(data || [])
    } catch (error) {
      console.error("Error fetching items:", error)
      setError("Failed to connect to the backend. Please check if the Go server is running.")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name) return

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name })
      })
      if (response.ok) {
        setName("")
        fetchItems()
      }
    } catch (error) {
      console.error("Error adding item:", error)
    }
  }

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      })
      if (response.ok) {
        fetchItems()
      }
    } catch (error) {
      console.error("Error deleting item:", error)
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Items Management</h1>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Enter item name"
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <button type="submit" style={{ padding: "5px 10px" }}>Add</button>
      </form>

      <div style={{ marginTop: "20px" }}>
        {loading && <p>Loading items...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        
        {!loading && !error && (
          <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
                <th style={{ padding: "10px", textAlign: "left" }}>Name</th>
                <th style={{ padding: "10px", textAlign: "center" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan="3" style={{ padding: "10px", textAlign: "center" }}>No items found</td>
                </tr>
              ) : items.map(item => (
                <tr key={item.id}>
                  <td style={{ padding: "10px" }}>{item.id}</td>
                  <td style={{ padding: "10px" }}>{item.name}</td>
                  <td style={{ padding: "10px", textAlign: "center" }}>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      style={{ background: "#cc0000", color: "white", border: "none", padding: "5px 10px", cursor: "pointer", borderRadius: "4px" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default App
