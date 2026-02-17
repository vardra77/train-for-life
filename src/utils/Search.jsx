export function Filter(data, text) {
  if (text !== '') {
    let tempData = data.filter(item => {
      return item.name.toLowerCase().indexOf(text.toLowerCase()) > -1
    })
    return tempData
  } else {
    return data
  }
}