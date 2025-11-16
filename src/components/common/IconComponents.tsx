import React from 'react'
import { IncomeCategory, ExpenseCategory } from '../../types'
import FastfoodIcon from '@mui/icons-material/Fastfood'
import HomeIcon from '@mui/icons-material/Home'
import LightbulbIcon from '@mui/icons-material/Lightbulb'
import PeopleIcon from '@mui/icons-material/People'
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer'
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation'
import SchoolIcon from '@mui/icons-material/School'
import FaceIcon from '@mui/icons-material/Face'
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import WorkIcon from '@mui/icons-material/Work'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'

const IconComponents: Record<IncomeCategory | ExpenseCategory, React.JSX.Element> = {
  // 収入カテゴリ
  '給与': <WorkIcon fontSize='small'/>,
  '副収入': <AttachMoneyIcon fontSize='small'/>,
  'お小遣い': <AccountBalanceWalletIcon fontSize='small'/>,
  // 支出カテゴリ
  '食費': <FastfoodIcon fontSize='small'/>,
  '日用品': <HomeIcon fontSize='small'/>,
  '光熱費': <LightbulbIcon fontSize='small'/>,
  '家賃': <HomeIcon fontSize='small'/>,
  '交際費': <PeopleIcon fontSize='small'/>,
  '娯楽費': <SportsSoccerIcon fontSize='small'/>,
  '医療費': <MedicalInformationIcon fontSize='small'/>,
  '教育費': <SchoolIcon fontSize='small'/>,
  '美容費': <FaceIcon fontSize='small'/>,
  '交通費': <DirectionsBusIcon fontSize='small'/>,
  'その他': <MoreHorizIcon fontSize='small'/>
}

export default IconComponents
