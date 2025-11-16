import { createTheme, PaletteColor, PaletteColorOptions } from "@mui/material";
import { blue, brown, cyan, green, grey, lightBlue, lightGreen, orange, pink, purple, red, yellow } from "@mui/material/colors";
import { ExpenseCategory, IncomeCategory } from "../types";

declare module '@mui/material/styles' {
  interface Palette {
    incomeColor: PaletteColor;
    expenseColor: PaletteColor;
    balanceColor: PaletteColor;
    incomeCategoryColor: Record<IncomeCategory, string>;
    expenseCategoryColor: Record<ExpenseCategory, string>;
  }

  interface PaletteOptions {
    incomeColor: PaletteColorOptions;
    expenseColor: PaletteColorOptions;
    balanceColor: PaletteColorOptions;
    incomeCategoryColor?: Record<IncomeCategory, string>;
    expenseCategoryColor?: Record<ExpenseCategory, string>;
  }
}

export const theme = createTheme({
  typography: {
    fontFamily: 'Noto Sans JP, Roboto, Helvetica, Arial, sans-serif',
    fontWeightBold: 700,
    fontWeightMedium: 500,
    fontWeightRegular: 400,
  },

  palette: {
    incomeColor: {
      main: blue[500],
      light: blue[100],
      dark: blue[700]
    },

    expenseColor: {
      main: red[500],
      light: red[100],
      dark: red[700]
    },
    balanceColor: {
      main: green[500],
      light: green[100],
      dark: green[700]
    },

    incomeCategoryColor: {
      給与: lightBlue[600],
      副収入: cyan[200],
      お小遣い: lightGreen['A700'],
      その他: grey[500],
    },
    expenseCategoryColor: {
      食費: red[500],
      日用品: pink[500],
      光熱費: blue[500],
      家賃: green[500],
      交際費: purple[500],
      娯楽費: orange[500],
      医療費: brown[500],
      その他: grey[500],
      教育費: yellow[500],
      美容費: pink[500],
      交通費: cyan[500],
    }
  }
});