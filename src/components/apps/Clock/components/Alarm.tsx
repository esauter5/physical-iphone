import React, { useState } from 'react';

interface AlarmItem {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
}

const Alarm: React.FC = () => {
  const [alarms, setAlarms] = useState<AlarmItem[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);
  const [isPM, setIsPM] = useState(false);
  const [label, setLabel] = useState('Alarm');

  const handleAddAlarm = () => {
    const hours24 = isPM && hour !== 12 ? hour + 12 : (!isPM && hour === 12 ? 0 : hour);
    const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')} ${isPM ? 'PM' : 'AM'}`;
    
    const newAlarm: AlarmItem = {
      id: Date.now().toString(),
      time: timeString,
      label,
      enabled: true,
    };

    setAlarms([...alarms, newAlarm]);
    setShowAddForm(false);
    setHour(12);
    setMinute(0);
    setIsPM(false);
    setLabel('Alarm');
  };

  const toggleAlarm = (id: string) => {
    setAlarms(alarms.map(alarm => 
      alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm
    ));
  };

  const deleteAlarm = (id: string) => {
    setAlarms(alarms.filter(alarm => alarm.id !== id));
  };

  return (
    <div className="alarm-container">
      {!showAddForm && (
        <div className="alarm-toolbar">
          <button
            className="alarm-toolbar-button"
            onClick={() => setShowAddForm(true)}
          >
            New Alarm
          </button>
        </div>
      )}

      {alarms.length === 0 && !showAddForm && (
        <div className="alarm-empty-state">
          <p>No Alarms</p>
          <p className="alarm-empty-hint">Tap New Alarm to create one</p>
        </div>
      )}
      
      {showAddForm && (
        <div className="alarm-add-form">
          <div className="alarm-time-picker">
            <div className="alarm-time-input-group">
              <div className="alarm-time-input">
                <label>Hour</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={hour}
                  onChange={(e) => setHour(Math.max(1, Math.min(12, parseInt(e.target.value) || 1)))}
                />
              </div>
              <div className="alarm-time-separator">:</div>
              <div className="alarm-time-input">
                <label>Minute</label>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={minute}
                  onChange={(e) => setMinute(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                />
              </div>
            </div>
            <div className="alarm-ampm-toggle">
              <button
                className={!isPM ? 'active' : ''}
                onClick={() => setIsPM(false)}
              >
                AM
              </button>
              <button
                className={isPM ? 'active' : ''}
                onClick={() => setIsPM(true)}
              >
                PM
              </button>
            </div>
          </div>
          <div className="alarm-label-input">
            <label>Label</label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Alarm"
            />
          </div>
          <div className="alarm-form-actions">
            <button className="alarm-cancel-btn" onClick={() => setShowAddForm(false)}>
              Cancel
            </button>
            <button className="alarm-save-btn" onClick={handleAddAlarm}>
              Save
            </button>
          </div>
        </div>
      )}

      {!showAddForm && (
        <div className="alarm-list">
          {alarms.map((alarm) => (
            <div key={alarm.id} className="alarm-item">
              <div className="alarm-item-info">
                <div className="alarm-item-time">{alarm.time}</div>
                <div className="alarm-item-label">{alarm.label}</div>
              </div>
              <div className="alarm-item-actions">
                <label className="alarm-toggle-switch">
                  <input
                    type="checkbox"
                    checked={alarm.enabled}
                    onChange={() => toggleAlarm(alarm.id)}
                  />
                  <span className="alarm-toggle-slider"></span>
                </label>
                <button
                  className="alarm-delete-btn"
                  onClick={() => deleteAlarm(alarm.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Alarm;

