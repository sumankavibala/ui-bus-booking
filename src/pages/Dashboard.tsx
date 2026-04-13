import { useState } from 'react';
import { useBooking } from '../context/BookingContext';

const Dashboard = () => {
  const { bookings, updateBooking, deleteBooking } = useBooking();
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState<{firstName?: string, lastName?: string, email?: string}>({});

  const handleEdit = (booking: {id?: number, firstName?: string, lastName?: string, email?: string}) => {
    setEditingId(booking.id);
    setEditFormData({ ...booking });
  };

  const handleSave = () => {
    updateBooking(editingId, editFormData);
    setEditingId(null);
  };

  return (
    <div>
      <header>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Passenger Dashboard</h2>
        </div>
      </header>

      <div className="card" style={{ padding: 0, overflow: 'auto', maxHeight: 'calc(100vh - 460px)' }}>
        <div>
          <table>
            <thead style={{position: 'sticky', top: 0, backgroundColor: 'white'}}>
              <tr>
                <th>Berth</th>
                <th>Passenger</th>
                <th>Email</th>
                <th>Booking Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length > 0 ? bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>
                    <span>{booking.seatNumber}</span>
                  </td>
                  
                  <td>
                    {editingId === booking.id ? (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <input 
                          style={{ padding: '0.4rem', width: '6rem' }}
                          className="input-field"
                          value={editFormData.firstName}
                          onChange={(e) => setEditFormData({...editFormData, firstName: e.target.value})}
                        />
                        <input 
                          style={{ padding: '0.4rem', width: '6rem' }}
                          className="input-field"
                          value={editFormData.lastName}
                          onChange={(e) => setEditFormData({...editFormData, lastName: e.target.value})}
                        />
                      </div>
                    ) : (
                      <div>
                         <span style={{ fontWeight: 500 }}>{booking.firstName} {booking.lastName}</span>
                      </div>
                    )}
                  </td>

                  <td>
                    {editingId === booking.id ? (
                      <input 
                        style={{ padding: '0.4rem' }}
                        className="input-field"
                        value={editFormData.email}
                        onChange={(e) => setEditFormData({...editFormData, email: e.target.value})}
                      />
                    ) : (
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{booking.email}</span>
                    )}
                  </td>

                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                      {new Date(booking.date).toLocaleDateString()}
                    </div>
                  </td>

                  <td>
                    <div>
                      {editingId === booking.id ? (
                        <div style={{display:'flex', justifyContent: 'flex-end', gap: '5px'}}>
                          <button style={{padding: '5px'}} onClick={handleSave} >
                            OK
                          </button>
                          <button style={{padding: '5px'}} onClick={() => setEditingId(null)} >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div style={{display:'flex', justifyContent: 'flex-end', gap: '5px', padding: '5px'}}>
                          <button style={{padding: '5px'}} onClick={() => handleEdit(booking)}>
                            Edit
                          </button>
                          <button style={{padding: '5px'}} onClick={() => deleteBooking(booking.id)} >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} style={{ padding: '5rem', textAlign: 'center' }}>
                    <div style={{ 
                      background: 'rgba(255,255,255,0.05)', 
                      width: '4rem', 
                      height: '4rem', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: '0 auto 1.5rem' 
                    }}>
                    </div>
                    <span style={{ color: 'var(--text-muted)' }}>
                      No reservations found yet.
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <div>
         <div className="card">
            <h4>Total Passengers</h4>
            <div>{bookings.length} / 40</div>
         </div>
         <div className="card" style={{ borderColor: 'rgba(200,67,67,0.2)' }}>
            <h4>Occupancy Rate</h4>
            <div>{Math.round((bookings.length / 40) * 100)}%</div>
            <div>
               <div style={{ width: `${(bookings.length / 40) * 100}%` }}></div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
