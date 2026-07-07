import { sum } from './math'
test('sum works', () => {
  if (sum(1, 2) !== 3) throw new Error('fail')
})
