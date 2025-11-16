import React, { useState } from 'react'
import { Box, useMediaQuery, useTheme } from '@mui/material'
import MonthlySummery from '../components/MonthlySummary'
import Calender from '../components/common/Calender'
import TransactionMenu from '../components/common/TransactionMenu'
import TransactionForm from '../components/common/TransactionForm'
import { Transaction } from '../types'
import { format } from 'date-fns'
import { Schema } from '../validations/schema'
import { DateClickArg } from '@fullcalendar/interaction'

interface HomeProps {
  monthlyTransactions: Transaction[],
  setCurrentMonth: React.Dispatch<React.SetStateAction<Date>>
  onSaveTransaction: (transaction: Schema) => Promise<void>
  onDeleteTransaction: (transactionIds: string | readonly string[]) => Promise<void>
  onUpdateTransaction: (transaction: Schema, transactionId: string) => Promise<void>
}

export default function Home({monthlyTransactions, setCurrentMonth, onSaveTransaction, onDeleteTransaction, onUpdateTransaction}: HomeProps) {
  const today = format(new Date(), 'yyyy-MM-dd');
  const [currentDay, setCurrentDay] = useState(today);
  const [isEntryDrawerOpen, setIsEntryDrawerOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
const [isDialogOpen, setIsDialogOpen] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  // 日付ごとの取引履歴を取得
  const dailyTransactions = monthlyTransactions.filter((transaction) => {
    return transaction.date === currentDay;
  })


  // フォームを閉じる
  const closeForm = () => {
    setSelectedTransaction(null);
    setIsEntryDrawerOpen(!isEntryDrawerOpen);
    if (isMobile) {
      setIsDialogOpen(!isDialogOpen);
    } else {
      setIsEntryDrawerOpen(!isEntryDrawerOpen);
    }
  }

  // フォームを開閉処理
  const handleAddTransactionForm = () => {
    if (isMobile) {
      setIsDialogOpen(true);
    } else {
        if (selectedTransaction) {
          setSelectedTransaction(null);
        } else {
          setIsEntryDrawerOpen(!isEntryDrawerOpen);
      }
    }
  }

  // 取引履歴を選択
  const onSelectTransaction = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    if (isMobile) {
      setIsDialogOpen(true);
    } else {
        setIsEntryDrawerOpen(true);
    }
  }

  // モバイル用のDrawerを閉じる関数
  const handleCloseMobileDrawer = () => {
    setIsMobileDrawerOpen(false);
  }

    // 日付の設定
    const handleDateClick = (dateInfo: DateClickArg) => {
      setCurrentDay(dateInfo.dateStr)
      setIsMobileDrawerOpen(true);
    }
  
  return (
    <Box sx={{ display: 'flex' }}>
      {/* 左側コンテンツ */}
      <Box sx={{ flexGrow: 1 }}>
        <MonthlySummery monthlyTransactions={monthlyTransactions} />
        <Calender monthlyTransactions={monthlyTransactions} setCurrentMonth={setCurrentMonth} setCurrentDay={setCurrentDay} currentDay={currentDay} today={today} onDateClick={handleDateClick}/>
      </Box>

      {/* 右側コンテンツ */}
      <Box>
        <TransactionMenu dailyTransactions={dailyTransactions} currentDay={currentDay} onAddTransactionForm={handleAddTransactionForm} onSelectTransaction={onSelectTransaction} isMobile={isMobile} open={isMobileDrawerOpen} onClose={handleCloseMobileDrawer}/>
        <TransactionForm onCloseForm={closeForm} isEntryDrawerOpen={isEntryDrawerOpen} currentDay={currentDay} onSaveTransaction={onSaveTransaction} selectedTransaction={selectedTransaction} onDeleteTransaction={onDeleteTransaction} setSelectedTransaction={setSelectedTransaction} onUpdateTransaction={onUpdateTransaction} isMobile={isMobile} isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen}/>
      </Box>
    </Box>
  )
}
