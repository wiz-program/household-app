import {
  Box,
  Button,
  ButtonGroup,
  Dialog,
  DialogContent,
  FormControl,
  FormHelperText,
  IconButton,
  InputLabel,
  ListItemIcon,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close"; // 閉じるボタン用のアイコン
import FastfoodIcon from "@mui/icons-material/Fastfood"; //食事アイコン
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import HomeIcon from "@mui/icons-material/Home";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import PeopleIcon from "@mui/icons-material/People";
import SportsSoccerIcon from "@mui/icons-material/SportsSoccer";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import SchoolIcon from "@mui/icons-material/School";
import FaceIcon from "@mui/icons-material/Face";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import WorkIcon from "@mui/icons-material/Work";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { ExpenseCategory, IncomeCategory, Transaction } from "../../types";
import { Schema, transactionSchema } from "../../validations/schema";
import { zodResolver } from "@hookform/resolvers/zod";

interface TransactionFormProps {
  onCloseForm: () => void;
  isEntryDrawerOpen: boolean;
  currentDay: string;
  onSaveTransaction: (transaction: Schema) => Promise<void>;
  selectedTransaction: Transaction | null;
  onDeleteTransaction: (transactionId: string) => Promise<void>;
  setSelectedTransaction: (transaction: Transaction | null) => void;
  onUpdateTransaction: (transaction: Schema, transactionId: string) => Promise<void>;
  isMobile: boolean;
  isDialogOpen: boolean;
  setIsDialogOpen: (isDialogOpen: boolean) => void;
}

interface categoryItem {
  label: IncomeCategory | ExpenseCategory;
  icon: React.JSX.Element;
}

type IncomeExpenseToggle = 'income' | 'expense';
const TransactionForm = ({onCloseForm, isEntryDrawerOpen, currentDay, onSaveTransaction, selectedTransaction, onDeleteTransaction, setSelectedTransaction, onUpdateTransaction, isMobile, isDialogOpen, setIsDialogOpen}: TransactionFormProps) => {
  const formWidth = 320;


  const expenseCategories: categoryItem[] = [
    {label: '食費', icon: <FastfoodIcon fontSize='small' />},
    {label: '日用品', icon: <HomeIcon fontSize='small' />},
    {label: '光熱費', icon: <LightbulbIcon fontSize='small' />},
    {label: '家賃', icon: <HomeIcon fontSize='small' />},
    {label: '交際費', icon: <PeopleIcon fontSize='small' />},
    {label: '娯楽費', icon: <SportsSoccerIcon fontSize='small' />},
    {label: '医療費', icon: <MedicalInformationIcon fontSize='small' />},
    {label: '教育費', icon: <SchoolIcon fontSize='small' />},
    {label: '美容費', icon: <FaceIcon fontSize='small' />},
    {label: '交通費', icon: <DirectionsBusIcon fontSize='small' />},
    {label: 'その他', icon: <MoreHorizIcon fontSize='small' />},
  ]

  const incomeCategories: categoryItem[] = [
    {label: '給与', icon: <WorkIcon fontSize='small' />},
    {label: '副収入', icon: <AttachMoneyIcon fontSize='small' />},
    {label: 'お小遣い', icon: <AccountBalanceWalletIcon fontSize='small' />},
    {label: 'その他', icon: <MoreHorizIcon fontSize='small' />},
  ]

  const [categories, setCategories] = useState(expenseCategories);

  const {control, setValue, watch, formState:{errors}, handleSubmit, reset} = useForm<Schema>({
    defaultValues: {
      type: 'expense',
      date: currentDay,
      amount: 0,
      category: '',
      content: '',
    },
    resolver: zodResolver(transactionSchema),
  });

  // 収支タイプを切り替え
  const incomeExpenseToggle = (type: IncomeExpenseToggle) => {
    setValue('type', type); 
    setValue('category', '');
  }

  // 日付タイプを監視
  const currentType = watch('type');

  useEffect(() => {
    setValue('date', currentDay)
  }, [currentDay])

  // 収支タイプを監視
  useEffect(() => {
    const newCategories = currentType === 'expense' ? expenseCategories : incomeCategories;
    setCategories(newCategories);
  }, [currentType])

  useEffect(() => {
    // 選択肢が更新されたか確認
    if(selectedTransaction) {
      const categoryExists = categories.some((category) => category.label === selectedTransaction.category)
      setValue('category', categoryExists ? selectedTransaction.category : '');
    }
  }, [selectedTransaction, categories])

  // フォームを送信
  const onSubmit: SubmitHandler<Schema> = (data) => {
    if(selectedTransaction) {
      onUpdateTransaction(data, selectedTransaction.id)
      .then(() => {
        setSelectedTransaction(null);
        if (isMobile) {
          setIsDialogOpen(false);
        }
      })
      .catch((err) => {
        console.error('更新に失敗しました:', err);
      })
    } else {
      onSaveTransaction(data)
      .then(() => {
        setSelectedTransaction(null);
      })
      .catch((err) => {
        console.error('保存に失敗しました:', err);
      })
    }
    reset({ date: currentDay, type: 'expense', amount: 0, category: '', content: '' });
  }

  useEffect(() => {
    if(selectedTransaction) {
      setValue('type', selectedTransaction.type);
      setValue('category', selectedTransaction.category);
      setValue('amount', selectedTransaction.amount);
      setValue('content', selectedTransaction.content);
      setValue('date', selectedTransaction.date);
    } else {
      reset({ date: currentDay, type: 'expense', amount: 0, category: '', content: '' });
    }
  },[selectedTransaction])

  const handleDelete = () => {
    if(selectedTransaction) {
      onDeleteTransaction(selectedTransaction.id);
      if (isMobile) {
        setIsDialogOpen(false);
      }
      setSelectedTransaction(null);
    }
  }
  const formContent = (
    <>
          {/* 入力エリアヘッダー */}
          <Box display={"flex"} justifyContent={"space-between"} mb={2}>
        <Typography variant="h6">入力</Typography>
        {/* 閉じるボタン */}
        <IconButton
        onClick={onCloseForm}
          sx={{
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      {/* フォーム要素 */}
      <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          {/* 収支切り替えボタン */}
          <Controller 
          name='type'
          control={control}
          render={({field}) => (
            <ButtonGroup fullWidth>
            <Button 
              variant={field.value === 'expense' ? 'contained' : 'outlined'} 
              color="error" 
              onClick={() => incomeExpenseToggle('expense')}>
              支出
            </Button>
            <Button 
              variant={field.value === 'income' ? 'contained' : 'outlined'} 
              color='primary'
              onClick={() => incomeExpenseToggle('income')}>
                収入
            </Button>
          </ButtonGroup>
          )}
          />
          {/* 日付 */}
          <Controller 
          name='date'
          control={control}
          render={({field}) => (
            <TextField
            {...field}
            label="日付"
            type="date"
            InputLabelProps={{
              shrink: true,
            }}
          />
          )}
          />
          {/* カテゴリ */}
          <Controller 
          name='category'
          control={control}
          render={({field}) => (
            // <TextField 
            // {...field} 
            // id="カテゴリ" 
            // label="カテゴリ" 
            // select 
            // helperText={errors.category?.message} 
            // error={!!errors.category} 
            // InputLabelProps={{
            //   htmlFor: 'category',
            // }}
            // inputProps={{
            //   id: 'category',
            // }}
            // >
            // {categories.map((category) => {
            //   return (
            //     <MenuItem value={category.label}>
            //   <ListItemIcon>
            //     {category.icon}
            //   </ListItemIcon>
            //     {category.label}
            //   </MenuItem>
            // )
            // })}
            // </TextField>
            <FormControl fullWidth error={!!errors.category}>
            <InputLabel>カテゴリ</InputLabel>
            <Select
              {...field}
              labelId='category-select-label'
              id='category-select'
            >
            {categories.map((category, index) => {
              return (
                <MenuItem value={category.label} key={index}>
              <ListItemIcon>
                {category.icon}
              </ListItemIcon>
                {category.label}
              </MenuItem>
            )
            })}

            </Select>
            <FormHelperText>{errors.category?.message}</FormHelperText>
          </FormControl>
    
          )}
          />
          {/* 金額 */}
          <Controller 
          name='amount'
          control={control}
          render={({field}) => (
            <TextField 
            {...field} 
            value={field.value === 0 ? '' : field.value} 
            label="金額" 
            type="number" 
            error={!!errors.amount}
            onChange={(e) => {
              const newValue = parseInt(e.target.value, 10) || 0
              field.onChange(newValue)
            }}
            helperText={errors.amount?.message}
            />
          )}
          />
          {/* 内容 */}
          <Controller 
          name='content'
          control={control}
          render={({field}) => (
            <TextField 
            {...field} 
            label="内容" 
            type="text" 
            error={!!errors.content}
            helperText={errors.content?.message}
            />
          )}
          />
          {/* 保存ボタン */}
          <Button type="submit" variant="contained" color={currentType === 'income' ? 'primary' : 'error'} fullWidth>
            {selectedTransaction ? '更新' : '保存'}
          </Button>
          {/* 削除ボタン */}
          {selectedTransaction && (
            <Button onClick={handleDelete} variant="outlined" color="secondary" fullWidth>
                削除
              </Button>
          )}
        </Stack>
      </Box>
    </>
  )

  return (
    <>
    {isMobile ? (
      // mobile
      <Dialog 
        open={isDialogOpen} 
        onClose={onCloseForm} 
        fullWidth 
        maxWidth={'sm'}
        keepMounted={false}
      >
        <DialogContent>
          {formContent}
        </DialogContent>
      </Dialog>
    ) : (
      // pc
      <Box
      sx={{
        position: "fixed",
        top: 64,
        right: isEntryDrawerOpen ? formWidth : '-2%', // フォームの位置を調整
        width: formWidth,
        height: "100%",
        bgcolor: "background.paper",
        zIndex: (theme) => theme.zIndex.drawer - 1,
        transition: (theme) =>
          theme.transitions.create("right", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        p: 2, // 内部の余白
        boxSizing: "border-box", // ボーダーとパディングをwidthに含める
        boxShadow: "0px 0px 15px -5px #777777",
      }}
    >
      {formContent}
      </Box>
    )}
    </>
  );
};
export default TransactionForm;
