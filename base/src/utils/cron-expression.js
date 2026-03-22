import Cb from 'cron-builder'

const buildCronExpression = values => {
  let cronExp = new Cb()
  switch (values.schedule) {
    case 'weekly': {
      cronExp.addValue('dayOfTheWeek', values.dayOfWeek)
      break
    }
    case 'monthly': {
      cronExp.addValue('dayOfTheMonth', values.dayOfMonth)
      break
    }
    case 'quarterly': {
      let month = Number(values.monthOfQuarter)
      while (month < 12) {
        cronExp.addValue('month', month.toString())
        month += 3
      }
      break
    }
    case 'semiannually': {
      let month = Number(values.monthOfSemianually)
      while (month < 12) {
        cronExp.addValue('month', month.toString())
        month += 6
      }
      break
    }
    case 'annually': {
      let month = Number(values.monthOfYear)
      cronExp.addValue('month', month.toString())
      break
    }
    default:
      break
  }
  return cronExp.build()
}

const parseCronExpression = expr => {
  let res = {
    schedule: '',
    dayOfWeek: '',
    dayOfMonth: '',
    monthOfQuarter: '',
    monthOfSemianually: '',
    monthOfYear: '',
  }
  const cronExp = new Cb(expr)
  const dayOfWeek = cronExp.get('dayOfTheWeek')
  if (dayOfWeek !== '*') {
    res.schedule = 'weekly'
    res.dayOfWeek = dayOfWeek
    return res
  }
  const dayOfTheMonth = cronExp.get('dayOfTheMonth')
  if (dayOfTheMonth !== '*') {
    res.schedule = 'monthly'
    res.dayOfMonth = dayOfTheMonth
    return res
  }
  const months = cronExp.get('month').split(',')
  if (months.length === 4) {
    res.schedule = 'quarterly'
    res.monthOfQuarter = months[0]
  } else if (months.length === 2) {
    res.schedule = 'semiannually'
    res.monthOfSemianually = months[0]
  } else if (months.length === 1 && months[0] !== '*') {
    res.schedule = 'annually'
    res.monthOfYear = months[0]
  }
  return res
}

export { buildCronExpression, parseCronExpression }
