import React, { useState } from 'react'
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, ChartData } from 'chart.js';
import { Box, CircularProgress, FormControl, InputLabel, MenuItem, Select, SelectChangeEvent, TextField, Typography } from '@mui/material';
import { ExpenseCategory, IncomeCategory, Transaction, TransactionType } from '../types';
import { useTheme } from '@mui/material/styles';


ChartJS.register(ArcElement, Tooltip, Legend);

interface CategoryChartProps {
  monthlyTransactions: Transaction[];
  isLoading: boolean;
}

export default function CategoryChart({monthlyTransactions, isLoading}: CategoryChartProps) {
  const theme = useTheme();
  const [selectedType, setSelectedType] = useState<TransactionType>('expense');

  const handleChange = (e: SelectChangeEvent<TransactionType>) => {
    setSelectedType(e.target.value as TransactionType);
  }

  const categorySums = monthlyTransactions
  .filter
  ((transaction) => transaction.type === selectedType)
  .reduce<Record<IncomeCategory | ExpenseCategory, number>>((acc, transaction) => {
    if(!acc[transaction.category]) {
      acc[transaction.category] = 0;
    }
    acc[transaction.category] += transaction.amount;
    return acc;
  },{} as Record<IncomeCategory | ExpenseCategory, number>
  );

  const categoryLabels = Object.keys(categorySums) as (IncomeCategory | ExpenseCategory)[];
  const categoryValues = Object.values(categorySums);

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    };

    const incomeCategoryColors: Record<IncomeCategory, string> = {
      給与: theme.palette.incomeCategoryColor.給与,
      副収入: theme.palette.incomeCategoryColor.副収入,
      お小遣い: theme.palette.incomeCategoryColor.お小遣い,
      その他: theme.palette.incomeCategoryColor.その他,
    };
    const expenseCategoryColors: Record<ExpenseCategory, string> = {
      食費: theme.palette.expenseCategoryColor.食費,
      日用品: theme.palette.expenseCategoryColor.日用品,
      光熱費: theme.palette.expenseCategoryColor.光熱費,
      家賃: theme.palette.expenseCategoryColor.家賃,
      交際費: theme.palette.expenseCategoryColor.交際費,
      娯楽費: theme.palette.expenseCategoryColor.娯楽費,
      医療費: theme.palette.expenseCategoryColor.医療費,
      その他: theme.palette.expenseCategoryColor.その他,
      教育費: theme.palette.expenseCategoryColor.教育費,
      美容費: theme.palette.expenseCategoryColor.美容費,
      交通費: theme.palette.expenseCategoryColor.交通費,
    };

    const getCategoryColor = (category: IncomeCategory | ExpenseCategory) => {
      if(selectedType === 'income') {
        return incomeCategoryColors[category as IncomeCategory];
      } else {
      return expenseCategoryColors[category as ExpenseCategory];
      }
    }
  
  const data: ChartData<'pie'> = {
    labels: categoryLabels,
    datasets: [
      {
        data: categoryValues,
        backgroundColor: categoryLabels.map((category) => {
          return getCategoryColor(category);
        }),
        borderColor: categoryLabels.map((category) => {
          return getCategoryColor(category);
        }),
      },
    ],
  };
  return (
    <>
      {/* <TextField 
        label="収支の種類"
        select 
        fullWidth 
        value={selectedType} 
       onChange={handleChange}
      >
        <MenuItem value='income'>収入</MenuItem>
        <MenuItem value='expense'>支出</MenuItem>

      </TextField> */}

      <FormControl fullWidth>
        <InputLabel>収支の種類</InputLabel>
        <Select
          labelId='type-select-label'
          id='type-select'
          value={selectedType}
          onChange={handleChange}
        >
          <MenuItem value='income'>収入</MenuItem>
          <MenuItem value='expense'>支出</MenuItem>
        </Select>
      </FormControl>
      <Box 
       sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        flexGrow: 1,
       }}>
        {isLoading ? (
          <CircularProgress />
        ) : monthlyTransactions.length > 0 ?(
          <Pie data={data} options={options} />
        ) : (
          <Typography>
            データがありません
          </Typography>
        )}
      </Box>
    </>
  )
}
