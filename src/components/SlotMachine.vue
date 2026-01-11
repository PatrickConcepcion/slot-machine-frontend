<template>
  <section class="w-full max-w-3xl text-center font-sans">
    <div class="rounded-2xl bg-white p-6 shadow-lg">
      <h1 class="text-3xl font-semibold text-slate-800 drop-shadow-sm">Slot Machine</h1>

      <div class="mt-6">
        <label for="bet" class="mr-2 text-lg font-semibold text-slate-700">Bet Amount:</label>
        <input
          id="bet"
          v-model.number="bet"
          type="number"
          min="0.2"
          step="0.1"
          :disabled="isSpinning"
          class="h-11 w-32 rounded-md border-2 border-slate-700 px-3 text-lg font-semibold text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <div class="mx-auto mt-2 max-w-xl text-xs text-slate-500">
          Allowed: {{ allowedBets }}
        </div>
      </div>

      <div class="mt-8 flex flex-col items-center gap-5">
        <div
          v-if="result"
          class="rounded-xl border-[5px] border-slate-700 bg-gradient-to-br from-indigo-500 to-purple-600 p-4 shadow-lg"
        >
          <div class="space-y-1.5">
            <div v-for="(row, rowIndex) in displayGrid" :key="`row-${rowIndex}`" class="flex gap-1.5">
              <div
                v-for="(symbol, colIndex) in row"
                :key="`col-${colIndex}`"
                class="flex h-[85px] w-[85px] flex-col items-center justify-center rounded-lg border-[3px] border-slate-700 bg-gradient-to-br from-white to-slate-100 shadow-inner transition-transform duration-150 hover:scale-105"
              >
                <font-awesome-icon :icon="getIcon(symbol)" :class="['text-4xl', getIconClass(symbol)]" />
                <div class="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-800">
                  {{ symbol }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          v-else
          class="flex h-[280px] w-full max-w-[450px] items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-2xl font-bold text-white shadow-lg"
        >
          Press SPIN to play!
        </div>

        <button
          type="button"
          @click="spin"
          :disabled="isSpinDisabled"
          class="mt-1 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 px-12 py-4 text-xl font-bold uppercase tracking-[0.2em] text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none"
        >
          {{ spinLabel }}
        </button>
      </div>

      <div
        v-if="error"
        class="mt-5 rounded-md bg-red-100 px-4 py-2 text-sm font-semibold text-red-700"
      >
        {{ error }}
      </div>
    </div>

    <div v-if="allPaylines" class="mt-8 rounded-2xl bg-slate-50 p-6 shadow-lg">
      <h2 class="text-center text-xl font-semibold text-slate-700">All Paylines (Debug)</h2>

      <div class="mt-4 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-4 text-white">
        <h3 class="text-base font-semibold">Spin Summary</h3>
        <div class="mt-3 flex flex-wrap justify-center gap-4 text-sm font-semibold">
          <span>Total Mult: {{ totalMult }}</span>
          <span>Total Wild Mult: {{ totalWildMult }}</span>
          <span>Grand Total: {{ grandTotal }}</span>
        </div>
      </div>

      <div class="mt-5 space-y-4">
        <div
          v-for="(paylineData, index) in allPaylines"
          :key="index"
          class="rounded-xl border-2 border-slate-200 bg-white p-4 text-left"
        >
          <div class="flex flex-col gap-2 border-b border-slate-200 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <div class="text-base font-semibold text-slate-700">Payline {{ index + 1 }}</div>
            <div class="flex flex-wrap gap-3 text-xs font-semibold text-slate-500">
              <span>Count: {{ paylineData.count }}</span>
              <span>Bet/Line: {{ paylineData.betPerLine }}</span>
              <span>Mult: {{ paylineData.mult }}</span>
              <span>Wild Mult: {{ paylineData.wildMult }}</span>
              <span>Total: {{ paylineData.total }}</span>
            </div>
          </div>

          <div class="mt-3 flex flex-wrap justify-center gap-3">
            <div
              v-for="(symbol, symbolIndex) in paylineData.paylineCheck"
              :key="symbolIndex"
              class="flex flex-col items-center gap-1 rounded-lg border-2 border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600"
            >
              <font-awesome-icon :icon="getIcon(symbol)" :class="['text-2xl', getIconClass(symbol)]" />
              <span class="uppercase tracking-[0.2em]">{{ symbol }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import axios, { AxiosError } from 'axios'
import type {
  PaylineData,
  SpinResponse,
  SymbolGrid,
  SymbolId,
  ValidationErrorResponse
} from '../types/slot-machine'

const bet = ref(10)
const result = ref<SymbolGrid | null>(null)
const allPaylines = ref<PaylineData[] | null>(null)
const totalMult = ref(0)
const totalWildMult = ref(0)
const grandTotal = ref(0)
const isSpinning = ref(false)
const error = ref<string | null>(null)

const allowedBets = [
  '0.2',
  '0.4',
  '0.6',
  '0.8',
  '1',
  '1.2',
  '1.6',
  '2',
  '2.4',
  '2.8',
  '3.2',
  '3.6',
  '4',
  '5',
  '6',
  '8',
  '10',
  '14',
  '18',
  '24',
  '32',
  '40',
  '60',
  '80',
  '100',
  '110',
  '120',
  '130',
  '140',
  '150'
].join(', ')

const displayGrid = computed<SymbolGrid>(() => {
  if (!result.value) return []

  return [
    result.value.map((col) => col[0]),
    result.value.map((col) => col[1]),
    result.value.map((col) => col[2])
  ]
})

const isSpinDisabled = computed(() => isSpinning.value || bet.value < 0.2)
const spinLabel = computed(() => (isSpinning.value ? 'SPINNING...' : 'SPIN'))

const spin = async () => {
  isSpinning.value = true
  error.value = null

  try {
    const response = await axios.post<SpinResponse>('http://localhost:8000/api/v1/spin', {
      bet: bet.value
    })

    result.value = response.data.result
    allPaylines.value = response.data.allPaylines
    totalMult.value = response.data.mult
    totalWildMult.value = response.data.wildMult
    grandTotal.value = response.data.total
  } catch (err) {
    const errorResponse = err as AxiosError<ValidationErrorResponse>
    const response = errorResponse.response

    if (response?.status === 422 && response.data?.errors) {
      const errors = response.data.errors
      if (errors.bet) {
        error.value = `Invalid bet amount: ${errors.bet.join(', ')}`
      } else {
        error.value = `Validation error: ${Object.values(errors).flat().join(', ')}`
      }
    } else {
      error.value = response?.data?.message || 'An error occurred'
    }
    console.error('Spin error:', err)
  } finally {
    isSpinning.value = false
  }
}

const iconMap: Record<SymbolId, string> = {
  s1: 'gem',
  s2: 'star',
  s3: 'heart',
  s4: 'bell',
  s5: 'crown',
  s6: 'fire',
  s7: 'bolt',
  s8: 'trophy',
  s9: 'diamond',
  s10: 'coins',
  s11: 'clover',
  w1: 'dollar-sign',
  w2: 'circle'
}

const iconClassMap: Record<SymbolId, string> = {
  s1: 'text-cyan-500',
  s2: 'text-yellow-500',
  s3: 'text-pink-500',
  s4: 'text-orange-500',
  s5: 'text-purple-500',
  s6: 'text-red-500',
  s7: 'text-yellow-400',
  s8: 'text-yellow-500',
  s9: 'text-sky-500',
  s10: 'text-amber-600',
  s11: 'text-green-500',
  w1: 'text-green-500',
  w2: 'text-green-500'
}

const getIcon = (symbol: SymbolId) => iconMap[symbol] ?? 'circle'
const getIconClass = (symbol: SymbolId) => iconClassMap[symbol] ?? 'text-slate-400'
</script>
