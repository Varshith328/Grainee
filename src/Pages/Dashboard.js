import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user?.isAdmin) {
      axios.get('http://localhost:5000/api/orders')
        .then(res => setOrders(res.data))
        .catch(err => console.error(err));
    }
  }, [user]);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Admin Dashboard</h2>
      {user?.isAdmin ? (
        <table className="min-w-full bg-white shadow rounded">
          <thead>
            <tr>
              <th className="p-2">Order ID</th>
              <th className="p-2">Total (₹)</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o._id} className="border-t">
                <td className="p-2">{o._id}</td>
                <td className="p-2">{o.total}</td>
                <td className="p-2">{new Date(o.date).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>You are not authorized.</p>
      )}
    </div>
  );
};

export default Dashboard;
