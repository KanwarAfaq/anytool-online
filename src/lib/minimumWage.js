// Ministry of Labor, Taiwan. The 2027 rate applies from 00:00 in Taipei.
export const wageRates = Object.freeze({
  2026: Object.freeze({ monthly: 29500, hourly: 196 }),
  2027: Object.freeze({ monthly: 30900, hourly: 205 })
})
export const wageYearAt = (date = new Date()) =>
  date.getTime() >= Date.parse('2027-01-01T00:00:00+08:00') ? 2027 : 2026
