import { useState, useEffect } from 'react';
import axios from 'axios';

export const Generals = () => {
  const [generals, setGenerals] = useState<any>({});
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [empire, setEmpire] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/general').then(res => setGenerals(res.data.Stored_Generals));
  }, []);

  const handleUpdate = () => {
    axios.put(`http://127.0.0.1:8000/general/update/${id}`, { name, empire, description })
      .then(() => axios.get('http://127.0.0.1:8000/general'))
      .then(res => setGenerals(res.data.Stored_Generals));
  };

  const handleRemove = () => {
    axios.delete(`/remove/${id}`)
      .then(() => axios.get('/'))
      .then(res => setGenerals(res.data.Stored_Generals));
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      
      {/* Table */}
      <div className="mb-8">
        <table className="w-full bg-gray-800">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Empire</th>
              <th className="p-3 text-left">Description</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(generals).map(([key, general]: any) => (
              <tr key={key} className="border-b border-gray-700">
                <td className="p-3">{key}</td>
                <td className="p-3">{general.name}</td>
                <td className="p-3">{general.empire}</td>
                <td className="p-3">{general.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Update Form */}
      <div className="bg-gray-800 p-6 max-w-2xl">
        <h2 className="text-xl mb-4">Update General</h2>
        
        <input
          placeholder="ID"
          value={id}
          onChange={e => setId(e.target.value)}
          className="w-full bg-gray-700 p-2 mb-3"
        />
        
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full bg-gray-700 p-2 mb-3"
        />
        
        <input
          placeholder="Empire"
          value={empire}
          onChange={e => setEmpire(e.target.value)}
          className="w-full bg-gray-700 p-2 mb-3"
        />
        
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="w-full bg-gray-700 p-2 mb-3 h-24"
        />
        
        <button onClick={handleUpdate} className="bg-blue-600 px-6 py-2">
          Update
        </button>
      </div>

    </div>
  );
};
