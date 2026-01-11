export type SymbolId =
  | 's1'
  | 's2'
  | 's3'
  | 's4'
  | 's5'
  | 's6'
  | 's7'
  | 's8'
  | 's9'
  | 's10'
  | 's11'
  | 'w1'
  | 'w2'

export type SymbolGrid = SymbolId[][]

export type PaylineData = {
  count: number
  betPerLine: number
  mult: number
  wildMult: number
  total: number
  paylineCheck: SymbolId[]
}

export type SpinResponse = {
  result: SymbolGrid
  allPaylines: PaylineData[]
  mult: number
  wildMult: number
  total: number
}

export type ValidationErrorResponse = {
  errors?: Record<string, string[]>
  message?: string
}
