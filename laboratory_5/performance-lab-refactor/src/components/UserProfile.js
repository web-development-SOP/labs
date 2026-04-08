import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

function UserProfile() {
  const { state, dispatch } = useApp();
  const { user, cart } = state;

  const [isEditing, setIsEditing] = useState(false);
  const [tempUser, setTempUser] = useState(user);

  const stats = useMemo(() => ({
    totalItems: cart.length,
    totalValue: cart.reduce((sum, item) => sum + item.price, 0),
  }), [cart]);

  const handleSave = () => {
    dispatch({ type: 'UPDATE_USER', payload: tempUser });
    setIsEditing(false);
  };

  return (
    <div className="card">
      <h2>User Profile</h2>
      {isEditing ? (
        <div>
          <input
            value={tempUser.name}
            onChange={(e) => setTempUser({ ...tempUser, name: e.target.value })}
            placeholder="Name"
          />
          <input
            value={tempUser.email}
            onChange={(e) => setTempUser({ ...tempUser, email: e.target.value })}
            placeholder="Email"
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <div>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
      <div style={{ marginTop: '20px', fontSize: '14px' }}>
        <h3>Stats</h3>
        <p>Items in cart: {stats.totalItems}</p>
        <p>Cart value: ${stats.totalValue}</p>
      </div>
    </div>
  );
}

export default UserProfile;
