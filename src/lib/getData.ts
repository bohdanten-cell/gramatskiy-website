import * as en from './data'
import * as ua from './data.ua'

type Locale = string

export function getData(locale: Locale) {
  return locale === 'ua' ? ua : en
}
