import React, { useState } from "react";
import "./App.css";

const App = () => {
  const today = new Date();

  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const firstDay = new Date(selectedYear, selectedMonth, 1).getDay();
  const totalDays = new Date(selectedYear, selectedMonth + 1, 0).getDate();

  const years = [];
  for (let year = 2000; year <= 2035; year++) {
    years.push(year);
  }

  const renderDates = () => {
    const dates = [];

    // Empty spaces before month starts
    for (let i = 0; i < firstDay; i++) {
      dates.push(<div key={`empty-${i}`} className="empty"></div>);
    }

    // Month dates
    for (let day = 1; day <= totalDays; day++) {
      const isToday =
        day === today.getDate() &&
        selectedMonth === today.getMonth() &&
        selectedYear === today.getFullYear();

      dates.push(
        <div key={day} className={isToday ? "date today" : "date"}>
          {day}
        </div>
      );
    }

    return dates;
  };

  return (
    <div className="calendar-container">
      <div className="calendar">
        <div className="header">
          
          {/* Month Select */}
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
          >
            {months.map((month, index) => (
              <option key={index} value={index}>
                {month}
              </option>
            ))}
          </select>

          {/* Year Select */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

        </div>

        <div className="days">
          {days.map((day, index) => (
            <div key={index} className="day-name">
              {day}
            </div>
          ))}
        </div>

        <div className="dates">{renderDates()}</div>
      </div>
    </div>
  );
};

export default App;