/**
 * DatePicker Selection Mode
 * @readonly
 * @enum {string}
 */
export enum DatePickerSelectionMode {
  HOUR = "hour",
  DATE = "date",
  WEEK = "week",
  MONTH = "month",
  YEAR = "year",
  PICKER = "picker",
}

/** DateP Format
 * @readonly
 * @enum {string}
 */
export enum DateFormat {
  HOUR = "HH",
  DATE = "ddd, D MMM, YYYY",
  DATE_TIME = "ddd, D MMM, YYYY h:mm A",
  DATE_TIME_FULL = "dddd, MMMM D, YYYY h:mm A",
  DATE_TIME_SHORT = "MMM DD, YYYY h:mm A",
  TIME_SHORT = "h:mm:ss A",
  MONTH_YEAR = "MMMM, YYYY",
  YEAR = "YYYY",
  API_FORMAT = "D-M-YY",
}
