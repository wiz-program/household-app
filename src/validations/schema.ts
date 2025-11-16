import z from "zod";

export const transactionSchema = z.object({
  type: z.string().refine((val) => val === 'income' || val === 'expense', {
    message: '収入または支出を選択してください'
  }),
  date: z.string().min(1, {message: '日付は必須です'}),
  amount: z.number().min(1, {message: '金額は必須です'}),
  content: z
    .string()
    .min(1, {message: '内容は必須です'})
    .max(50, {message: '内容は50文字以内で入力してください'}),
  category: z.string().refine((val) => {
    const validCategories = [
      '食費', '日用品', '光熱費', '家賃', '交際費', '娯楽費', '医療費', '教育費', '美容費', '交通費', 'その他',
      '給与', '副収入', 'お小遣い'
    ];
    return val !== '' && validCategories.includes(val);
  }, {message: 'カテゴリは必須です'}),
})

export type Schema = z.infer<typeof transactionSchema>