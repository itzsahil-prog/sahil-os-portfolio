import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays } from 'date-fns';

export function CalendarApp() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const onDateClick = (day: Date) => setSelectedDate(day);

  const renderHeader = () => {
    return (
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-red-500">
          {format(currentDate, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(currentDate);
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center font-semibold text-xs text-gray-400 py-2">
          {format(addDays(startDate, i), 'EEEEE')}
        </div>
      );
    }
    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = '';

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, 'd');
        const cloneDay = day;
        
        const isSelected = isSameDay(day, selectedDate);
        const isToday = isSameDay(day, new Date());
        const isCurrentMonth = isSameMonth(day, monthStart);

        days.push(
          <div
            key={day.toString()}
            onClick={() => onDateClick(cloneDay)}
            className={`flex justify-center items-center h-10 w-10 mx-auto rounded-full cursor-pointer text-sm transition-all
              ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-700'}
              ${isSelected && !isToday ? 'bg-gray-200 text-black font-bold' : ''}
              ${isToday ? 'bg-red-500 text-white font-bold shadow-md' : 'hover:bg-gray-100'}
            `}
          >
            <span>{formattedDate}</span>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7 gap-y-2" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div>{rows}</div>;
  };

  return (
    <div className="h-full w-full bg-white flex flex-col text-gray-800 p-6">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
      
      <div className="mt-8 pt-6 border-t border-gray-100 flex-1 overflow-y-auto">
        <h3 className="font-semibold text-gray-800 mb-4">
          {format(selectedDate, 'EEEE, MMMM do')}
        </h3>
        {isSameDay(selectedDate, new Date()) ? (
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
              <div className="text-xs text-blue-500 font-semibold mb-1">10:00 AM</div>
              <div className="text-sm font-medium text-gray-800">Review Portfolio Updates</div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-100">
              <div className="text-xs text-purple-500 font-semibold mb-1">2:00 PM</div>
              <div className="text-sm font-medium text-gray-800">Client Meeting</div>
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-400">No events scheduled for this day.</p>
        )}
      </div>
    </div>
  );
}
