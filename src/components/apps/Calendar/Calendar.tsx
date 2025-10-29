import React, { useState } from 'react';
import './Calendar.css';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
}

interface CalendarProps {
  onClose?: () => void;
}

const Calendar: React.FC<CalendarProps> = ({ onClose }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Get first day of the month and last day
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  // Generate calendar days
  const calendarDays: CalendarDay[] = [];

  // Days from previous month
  const prevMonth = new Date(year, month - 1, 0);
  const daysInPrevMonth = prevMonth.getDate();
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    const date = new Date(year, month - 1, daysInPrevMonth - i);
    const dayToCompare = new Date(date);
    dayToCompare.setHours(0, 0, 0, 0);
    calendarDays.push({
      date,
      isCurrentMonth: false,
      isToday: dayToCompare.getTime() === today.getTime()
    });
  }

  // Days in current month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayToCompare = new Date(date);
    dayToCompare.setHours(0, 0, 0, 0);
    calendarDays.push({
      date,
      isCurrentMonth: true,
      isToday: dayToCompare.getTime() === today.getTime()
    });
  }

  // Days from next month to fill the grid (6 rows × 7 columns = 42 days)
  const remainingDays = 42 - calendarDays.length;
  for (let day = 1; day <= remainingDays; day++) {
    const date = new Date(year, month + 1, day);
    const dayToCompare = new Date(date);
    dayToCompare.setHours(0, 0, 0, 0);
    calendarDays.push({
      date,
      isCurrentMonth: false,
      isToday: dayToCompare.getTime() === today.getTime()
    });
  }

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  return (
    <div className="calendar-screen">
      <div className="calendar-app">
        <div className="calendar-header">
          <button className="calendar-nav-button" onClick={goToPreviousMonth}>
            ‹
          </button>
          <h1 className="calendar-title">
            {monthNames[month]} {year}
          </h1>
          <button className="calendar-nav-button" onClick={goToNextMonth}>
            ›
          </button>
        </div>

        <div className="calendar-body">
          <div className="calendar-day-names">
            {dayNames.map((day) => (
              <div key={day} className="calendar-day-name">
                {day}
              </div>
            ))}
          </div>

          <div className="calendar-grid">
            {calendarDays.map((day, index) => (
              <div
                key={`${day.date.getFullYear()}-${day.date.getMonth()}-${day.date.getDate()}-${index}`}
                className={`calendar-day ${
                  !day.isCurrentMonth ? 'calendar-day-other-month' : ''
                } ${day.isToday ? 'calendar-day-today' : ''}`}
              >
                {day.date.getDate()}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;

