import { useState } from 'react';

export default function App3({ setOption3 }) {
  const [records, setRecords] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', lastName: '', age: '' });
  const [editingId, setEditingId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const handleNew = () => {
    setShowForm(true);
    setFormData({ name: '', lastName: '', age: '' });
    setEditingId(null);
  };

  const handleSave = () => {
    if (!formData.name || !formData.lastName || !formData.age) {
      alert("Por favor llena todos los campos");
      return;
    }

    if (editingId !== null) {
      setRecords(records.map(r => r.id === editingId ? { ...r, ...formData } : r));
    } else {
      setRecords([...records, { ...formData, id: Date.now() }]);
    }
    
    setShowForm(false);
    setFormData({ name: '', lastName: '', age: '' });
    setEditingId(null);
    setSelectedId(null);
  };

  const handleEdit = () => {
    if (selectedId === null) return;
    const recordToEdit = records.find(r => r.id === selectedId);
    if (recordToEdit) {
      setFormData({ name: recordToEdit.name, lastName: recordToEdit.lastName, age: recordToEdit.age });
      setEditingId(selectedId);
      setShowForm(true);
    }
  };

  const handleDelete = () => {
    if (selectedId === null) return;
    setRecords(records.filter(r => r.id !== selectedId));
    if (editingId === selectedId) {
      setShowForm(false);
      setEditingId(null);
    }
    setSelectedId(null);
  };

  return (
    <section id="App3" style={{ padding: '20px' }}>
      <h1>TODO List / Records</h1>
      
      <div style={{ marginBottom: '15px' }}>
        <button onClick={handleNew}>New</button>
        <button onClick={handleEdit} disabled={selectedId === null} style={{ marginLeft: '10px' }}>Edit</button>
        <button onClick={handleDelete} disabled={selectedId === null} style={{ marginLeft: '10px' }}>Delete</button>
      </div>

      {showForm && (
        <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
          <h3>{editingId ? 'Edit Record' : 'New Record'}</h3>
          <div style={{ marginBottom: '10px' }}>
            <label>Name: </label>
            <input 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Last Name: </label>
            <input 
              value={formData.lastName} 
              onChange={e => setFormData({...formData, lastName: e.target.value})} 
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label>Age: </label>
            <input 
              type="number"
              value={formData.age} 
              onChange={e => setFormData({...formData, age: e.target.value})} 
            />
          </div>
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setShowForm(false)} style={{ marginLeft: '10px' }}>Cancel</button>
        </div>
      )}

      <table border="1" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr>
            <th style={{ padding: '8px' }}>Select</th>
            <th style={{ padding: '8px' }}>N</th>
            <th style={{ padding: '8px' }}>Name</th>
            <th style={{ padding: '8px' }}>Last Name</th>
            <th style={{ padding: '8px' }}>Age</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record, index) => (
            <tr key={record.id} style={{ backgroundColor: selectedId === record.id ? '#ddd' : 'transparent', color: selectedId === record.id ? '#000' : 'inherit' }}>
              <td style={{ padding: '8px', textAlign: 'center' }}>
                <input 
                  type="radio" 
                  name="selectedRecord" 
                  checked={selectedId === record.id} 
                  onChange={() => setSelectedId(record.id)} 
                />
              </td>
              <td style={{ padding: '8px' }}>{index + 1}</td>
              <td style={{ padding: '8px' }}>{record.name}</td>
              <td style={{ padding: '8px' }}>{record.lastName}</td>
              <td style={{ padding: '8px' }}>{record.age}</td>
            </tr>
          ))}
          {records.length === 0 && (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '15px' }}>No records found</td>
            </tr>
          )}
        </tbody>
      </table>

      <br />
      <button onClick={() => setOption3(false)} style={{ marginTop: '20px' }}>return</button>
    </section>
  );
}
