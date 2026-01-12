import { useState, useRef, useEffect } from 'react';
import { MdCalendarToday, MdChevronLeft, MdChevronRight } from 'react-icons/md';
import './DateRangePicker.css';

interface DateRangePickerProps {
  onDateChange?: (startDate: Date, endDate: Date) => void;
}

const DateRangePicker = ({ onDateChange }: DateRangePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Calculate dates: 3 months ago to today
  const today = new Date();
  const threeMonthsAgo = new Date();
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
  
  const [startDate, setStartDate] = useState<Date | null>(threeMonthsAgo);
  const [endDate, setEndDate] = useState<Date | null>(today);
  const [currentMonth, setCurrentMonth] = useState(new Date());  // Start at current month
  const [selectingStart, setSelectingStart] = useState(true);
  const pickerRef = useRef<HTMLDivElement>(null);

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);

    if (selectingStart) {
      setStartDate(selectedDate);
      setEndDate(null);
      setSelectingStart(false);
    } else {
      if (startDate && selectedDate < startDate) {
        setEndDate(startDate);
        setStartDate(selectedDate);
      } else {
        setEndDate(selectedDate);
      }
      setSelectingStart(true);
      
      if (onDateChange && startDate) {
        onDateChange(startDate, selectedDate);
      }
      
      setTimeout(() => setIsOpen(false), 300);
    }
  };

  const isDateInRange = (day: number) => {
    if (!startDate) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    if (!endDate) return date.getTime() === startDate.getTime();
    return date >= startDate && date <= endDate;
  };

  const isStartDate = (day: number) => {
    if (!startDate) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.getTime() === startDate.getTime();
  };

  const isEndDate = (day: number) => {
    if (!endDate) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.getTime() === endDate.getTime();
  };

  const formatDate = (date: Date) => {
    const day = date.getDate();
    const month = date.toLocaleString('en-US', { month: 'short' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const renderCalendar = () => {
    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day calendar-day--empty"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const inRange = isDateInRange(day);
      const isStart = isStartDate(day);
      const isEnd = isEndDate(day);

      days.push(
        <button
          key={day}
          className={`calendar-day ${inRange ? 'calendar-day--in-range' : ''} ${isStart ? 'calendar-day--start' : ''} ${isEnd ? 'calendar-day--end' : ''}`}
          onClick={() => handleDateClick(day)}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  return (
    <div className="date-range-picker" ref={pickerRef}>
      <button className="date-range-picker__trigger" onClick={() => setIsOpen(!isOpen)}>
        <MdCalendarToday />
        {startDate && endDate ? (
          <span>{formatDate(startDate)} - {formatDate(endDate)}</span>
        ) : startDate ? (
          <span>{formatDate(startDate)} - Select end date</span>
        ) : (
          <span>Select date range</span>
        )}
      </button>

      {isOpen && (
        <div className="date-range-picker__popup">
          <div className="calendar">
            <div className="calendar__header">
              <button className="calendar__nav" onClick={previousMonth}>
                <MdChevronLeft />
              </button>
              <div className="calendar__title">
                {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </div>
              <button className="calendar__nav" onClick={nextMonth}>
                <MdChevronRight />
              </button>
            </div>

            <div className="calendar__weekdays">
              {daysOfWeek.map((day) => (
                <div key={day} className="calendar__weekday">
                  {day}
                </div>
              ))}
            </div>

            <div className="calendar__days">
              {renderCalendar()}
            </div>

            <div className="calendar__footer">
              <button 
                className="calendar__clear"
                onClick={() => {
                  setStartDate(null);
                  setEndDate(null);
                  setSelectingStart(true);
                }}
              >
                Clear
              </button>
              <span className="calendar__hint">
                {selectingStart ? 'Select start date' : 'Select end date'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;