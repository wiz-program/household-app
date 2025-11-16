import FullCalendar from '@fullcalendar/react'
import React from 'react'
import dayGridPlugin from '@fullcalendar/daygrid'
import jaLocale from '@fullcalendar/core/locales/ja'
import '../../Calendar.css'
import { DatesSetArg, EventContentArg } from '@fullcalendar/core'
import { calculateDailyBalances } from '../../utils/financeCalculations'
import { Balance, CalendarContent, Transaction } from '../../types'
import { formatCurrency } from '../../utils/formatting'
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction';
import { useTheme } from '@mui/material';
import { isSameMonth } from 'date-fns'


interface CalenderProps {
  monthlyTransactions: Transaction[]
  setCurrentMonth: React.Dispatch<React.SetStateAction<Date>>
  currentDay: string
  setCurrentDay: React.Dispatch<React.SetStateAction<string>>
  today: string
  onDateClick: (dateInfo: DateClickArg) => void
}

export default function Calender({monthlyTransactions, setCurrentMonth, setCurrentDay, currentDay, today, onDateClick}: CalenderProps) {


  const theme = useTheme();

  // 日付ごとの収支を計算(オブジェクト形式)
  // {日付: {income: 収入, expense: 支出, balance: 残高}}
  const dailyBalances = calculateDailyBalances(monthlyTransactions);
  
  const createCalendarEvents = (dailyBalances: Record<string, Balance>): CalendarContent[]  => {
    return Object.keys(dailyBalances).map((date) => {
      const {income, expense, balance} = dailyBalances[date];
      return {
        start: date,
        income: formatCurrency(income),
        expense: formatCurrency(expense),
        balance: formatCurrency(balance)
      }
    })
  }

  const backgroundEvent = {
    start: currentDay,
    display: 'background',
    backgroundColor: theme.palette.incomeColor.light
  }

  // 日付順に作成したデータをカレンダーイベント用に変換
  const calendarEvents = createCalendarEvents(dailyBalances);
  console.log(calendarEvents);


  const renderEventContent = (eventInfo: EventContentArg) => {
    return (
      console.log(eventInfo.event.extendedProps.income),
      <div>
        <div className='money' id='event-income'>
          {eventInfo.event.extendedProps.income}
        </div>
        <div className='money' id='event-expense'>
          {eventInfo.event.extendedProps.expense}
        </div>
        <div className='money' id='event-balance'>
          {eventInfo.event.extendedProps.balance}
        </div>
      </div>
    )
  }

  // 月の設定
  const handleDateSet = (dateInfo: DatesSetArg) => {
    const currentMonth = dateInfo.view.currentStart
    setCurrentMonth(currentMonth);
    const todayDate = new Date();
    if(isSameMonth(todayDate, currentMonth)) {
    setCurrentDay(today);
    }
  }

  return (
    <FullCalendar
     locale={jaLocale}
     plugins={[dayGridPlugin, interactionPlugin]}
     initialView= 'dayGridMonth'
     events={[...calendarEvents, backgroundEvent]}
     eventContent={renderEventContent}
     datesSet={handleDateSet}
     dateClick={onDateClick}
     />
  )
}
