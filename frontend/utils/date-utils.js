import moment from 'moment'

// aux function to store the "real" moment.js
// because convertDateTimeToUnix is called as a callback from react-table
const momentAux = moment.bind(this)

function convertDateTimeToUnix(dateTime, inputFormat = 'DD-MMM-YYYY, HH:mm:ss') {
  const unixTime = momentAux(dateTime, inputFormat).unix()
  return unixTime
}

function convertUnixToDateTime(unixTimestamp, outputFormat = 'DD-MMM-YYYY, HH:mm:ss') {
  const dateTimeObject = moment.unix(unixTimestamp)
  if (dateTimeObject.isValid() && unixTimestamp > 0) {
    return dateTimeObject.utc().format(outputFormat)
  }
  return '-'
}

function renderDateColumn(timeCreated, highlightedKeyword, hover, hoverParentId, outputFormat) {
  return convertUnixToDateTime(timeCreated, outputFormat)
}

function sortByDate(a, b) {
  const unixA = a === '-' ? 0 : convertDateTimeToUnix(a)
  const unixB = b === '-' ? 0 : convertDateTimeToUnix(b)
  return unixA - unixB
}

export { convertDateTimeToUnix, convertUnixToDateTime, renderDateColumn, sortByDate }
