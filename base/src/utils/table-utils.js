import includes from 'lodash/includes'
import toLower from 'lodash/toLower'
import toString from 'lodash/toString'

const defaultFilterMethod = (filterObj, row) => {
  const id = filterObj.pivotId || filterObj.id
  return row[id] !== undefined
    ? includes(toLower(toString(row[id])), toLower(filterObj.value))
    : true
}

export { defaultFilterMethod }
