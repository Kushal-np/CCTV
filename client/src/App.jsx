import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

function App() {
  const [cameras, setCameras] = useState([]);
  const [agents, setAgents] = useState([]);
  const [events, setEvents] = useState([]);
  const [newCamera, setNewCamera] = useState({ name: '', location: '' });

  useEffect(() => {
    fetchCameras();
    fetchAgents();
    fetchEvents();
    const interval = setInterval(fetchEvents, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchCameras = async () => {
    const res = await axios.get(`${API_URL}/cameras`);
    setCameras(res.data.data);
  };

  const fetchAgents = async () => {
    const res = await axios.get(`${API_URL}/agents`);
    setAgents(res.data.data);
  };

  const fetchEvents = async () => {
    const res = await axios.get(`${API_URL}/events`);
    setEvents(res.data.data);
  };

  const addCamera = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/cameras/add-cameras`, newCamera);
    setNewCamera({ name: '', location: '' });
    fetchCameras();
  };

  const toggleStatus = async (id) => {
    await axios.patch(`${API_URL}/cameras/${id}/status`);
    fetchCameras();
  };

  const assignAgent = async (cameraId, agentId) => {
    await axios.patch(`${API_URL}/cameras/${cameraId}/assign-agent`, { agentId });
    fetchCameras();
  };

  const simulateEvent = async (camera) => {
    if (!camera.assignedAgent) return;
    
    const messages = [
      'Motion detected in zone A',
      'Face detected - ID unknown',
      'Intrusion alert triggered',
      'Suspicious activity detected'
    ];
    
    await axios.post(`${API_URL}/events/simulate`, {
      cameraId: camera._id,
      agentName: camera.assignedAgent.name,
      message: messages[Math.floor(Math.random() * messages.length)]
    });
    
    fetchEvents();
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-indigo-600 text-white py-6 shadow-md">
        <h1 className="text-3xl font-bold text-center">🎥 CCTV AI Management System</h1>
      </header>

      <main className="container mx-auto p-6 space-y-10">
        {/* Add Camera Form */}
        <section className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Add New Camera</h2>
          <form onSubmit={addCamera} className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Camera Name"
              value={newCamera.name}
              onChange={(e) => setNewCamera({ ...newCamera, name: e.target.value })}
              className="flex-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <input
              type="text"
              placeholder="Location"
              value={newCamera.location}
              onChange={(e) => setNewCamera({ ...newCamera, location: e.target.value })}
              className="flex-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition"
            >
              Add Camera
            </button>
          </form>
        </section>

        {/* Camera List */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Active Cameras ({cameras.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cameras.map((camera) => (
              <div key={camera._id} className="bg-white shadow-md rounded-lg p-4 flex flex-col space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{camera.name}</h3>
                  <span
                    className={`px-2 py-1 rounded text-sm font-medium ${
                      camera.status === 'online'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {camera.status}
                  </span>
                </div>

                <p className="text-gray-600">📍 {camera.location}</p>

                {camera.status === 'online' && camera.streamUrl && (
                  <video
                    src={camera.streamUrl}
                    controls
                    muted
                    className="w-full h-48 rounded-md object-cover"
                  />
                )}

                <div className="flex flex-col space-y-2">
                  <label className="font-medium">AI Agent:</label>
                  <select
                    value={camera.assignedAgent?._id || ''}
                    onChange={(e) => assignAgent(camera._id, e.target.value)}
                    className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  >
                    <option value="">No Agent</option>
                    {agents.map((agent) => (
                      <option key={agent._id} value={agent._id}>
                        {agent.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => toggleStatus(camera._id)}
                    className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 transition"
                  >
                    Toggle Status
                  </button>
                  {camera.assignedAgent && (
                    <button
                      onClick={() => simulateEvent(camera)}
                      className="flex-1 bg-yellow-400 text-white py-2 rounded-md hover:bg-yellow-500 transition"
                    >
                      Simulate Event
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Event Logs */}
        <section>
          <h2 className="text-xl font-semibold mb-4">🚨 Recent Events</h2>
          <div className="bg-white shadow-md rounded-lg p-4 space-y-3 max-h-96 overflow-y-auto">
            {events.map((event) => (
              <div
                key={event._id}
                className="flex flex-col md:flex-row md:justify-between bg-gray-50 p-3 rounded-md"
              >
                <span className="text-gray-500 text-sm">
                  {new Date(event.timestamp).toLocaleTimeString()}
                </span>
                <span className="font-medium">{event.cameraId?.name || 'Unknown'}</span>
                <span className="text-indigo-600">[{event.agentName}]</span>
                <span className="text-gray-700">{event.message}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
