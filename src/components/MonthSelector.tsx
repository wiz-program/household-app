import { Box, Button, } from '@mui/material'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { addMonths } from 'date-fns';
import { ja } from 'date-fns/locale';

import React from 'react'

interface MonthSelectorProps {
  currentMonth: Date;
  setCurrentMonth: React.Dispatch<React.SetStateAction<Date>>;
}


export default function MonthSelector({currentMonth, setCurrentMonth}: MonthSelectorProps) {
  // 先月の選択
  const handlePreviousMonth = () => {
    const previousMonth = addMonths(currentMonth, -1);
    setCurrentMonth(previousMonth);
  }
  // 来月の選択
  const handleNextMonth = () => {
    const nextMonth = addMonths(currentMonth, 1);
    setCurrentMonth(nextMonth);
  }

  const handleDateChange = (newDate: Date | null) => {
    if (newDate) {
      setCurrentMonth(newDate);
    }
  }
  
  return (
    <LocalizationProvider 
      dateAdapter={AdapterDateFns} 
      adapterLocale={ja}
      dateFormats={{year: 'yyyy年', month: 'MM月'}}
      >
      <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
        <Button onClick={handlePreviousMonth} color='error' variant='contained'>先月</Button>
        <DatePicker 
          onChange={handleDateChange}
          label='年月を選択'
          sx={{mx: 2, background: 'white'}}
          views={['year', 'month']}
          format='yyyy/MM'
          value={currentMonth}
          slotProps={{
            toolbar: {
              toolbarFormat: 'yyyy年MM月'
            },
          }}
          />
        <Button onClick={handleNextMonth} color='primary' variant='contained'>来月</Button>
      </Box>
    </LocalizationProvider>
  )
}
