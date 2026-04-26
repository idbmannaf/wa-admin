import { DateFormat, DatePickerSelectionMode } from "@/constants/date";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import localeData from "dayjs/plugin/localeData";
import relativeTime from "dayjs/plugin/relativeTime";
import utc from "dayjs/plugin/utc";
import weekday from "dayjs/plugin/weekday";

// Load all necessary dayjs plugins
dayjs.extend(utc);
dayjs.extend(advancedFormat);
dayjs.extend(relativeTime);
dayjs.extend(weekday);
dayjs.extend(localeData);

export class UtilDateHelper {
  static dateFormatHandler(date: dayjs.Dayjs | null, type: string) {
    if (!date) return dayjs().utc().local().format(DateFormat.DATE);

    switch (type) {
      case DatePickerSelectionMode.DATE:
        return dayjs(date).utc().local().format(DateFormat.DATE);
      case DatePickerSelectionMode.MONTH:
        return dayjs(date).utc().local().format(DateFormat.MONTH_YEAR);
      case DatePickerSelectionMode.YEAR:
        return dayjs(date).utc().local().format(DateFormat.YEAR);
      default:
        return dayjs(date).utc().local().format(DateFormat.DATE);
    }
  }

  static fromNowHandler(date: dayjs.Dayjs | null) {
    if (!date) return;
    return dayjs(date).utc().local().fromNow();
  }

  static utcDayStart(date: string | dayjs.Dayjs) {
    const startDate = new Date(
      dayjs(date).format(DateFormat.DATE_TIME)
    ).setUTCHours(0, 0, 0, 0);
    return new Date(startDate).toISOString();
  }

  static utcDayEnd(date: string | dayjs.Dayjs) {
    const endDate = new Date(
      dayjs(date).format(DateFormat.DATE_TIME)
    ).setUTCHours(23, 59, 59, 599);
    return new Date(endDate).toISOString();
  }

  static utcFormatDate(date: string | dayjs.Dayjs) {
    return dayjs(date).toISOString();
  }

  static utcStartEndDate(startDate: dayjs.Dayjs, endDate: dayjs.Dayjs) {
    const fromDate = new Date(
      dayjs(startDate).format(DateFormat.DATE_TIME)
    ).setUTCHours(0, 0, 0, 0);

    const toDate = new Date(
      dayjs(endDate).format(DateFormat.DATE_TIME)
    ).setUTCHours(23, 59, 59, 599);

    return {
      fromDate: new Date(fromDate).toISOString(),
      toDate: new Date(toDate).toISOString(),
    };
  }

  static fromToDate(date: dayjs.Dayjs, type: string) {
    if (!date) return { fromDate: null, toDate: null };

    if (type === DatePickerSelectionMode.DATE) {
      const { fromDate, toDate } = this.utcStartEndDate(date, date);

      return {
        fromDate,
        toDate,
      };
    }
    if (type === DatePickerSelectionMode.MONTH) {
      const { fromDate, toDate } = this.utcStartEndDate(
        dayjs(date).startOf("month"),
        dayjs(date).endOf("month")
      );

      return {
        fromDate,
        toDate,
      };
    }
  }

  static fullDataTimeHandler(date: dayjs.Dayjs | null) {
    if (!date) return;
    return dayjs(date).utc().local().format(DateFormat.DATE_TIME_FULL);
  }

  static shortDataTimeHandler(date: dayjs.Dayjs | null) {
    if (!date) return;
    return dayjs(date).utc().local().format(DateFormat.DATE_TIME_SHORT);
  }
  static shortTimeHandler(date: dayjs.Dayjs | null) {
    if (!date) return;
    return dayjs(date).utc().local().format(DateFormat.TIME_SHORT);
  }

  static getHour(date: dayjs.Dayjs | string) {
    if (!date) return;
    return dayjs(date).format(DateFormat.HOUR);
  }
}
