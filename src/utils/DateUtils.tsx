import moment from "moment"

class DateUtils {
  /**
   * Get Formatted Date Time DD-MMM-YYYY hh:mm A
   * @param dateTime - Date and time to format
   * @returns Formatted Date Time String DD-MMM-YYYY hh:mm A
   */
  static getDatetime(dateTime: string | undefined): string {
    return moment(dateTime).format("MM/DD/YYYY hh:mm A");
  }

  /**
   * Get Formatted Time hh:mm A
   * @param dateTime - Date and time to format
   * @returns Formatted Time String hh:mm A
   */
  static getTime(dateTime: string): string {
    return moment(dateTime).format("hh:mm A");
  }

  /**
   * Get Formatted Date Time DD-MMM-YYYY
   * @param dateTime - Date and time to format
   * @returns Formatted Date Time String DD-MMM-YYYY hh:mm A
   */
  static getDate(dateTime: string | undefined): string {
    return moment(dateTime).format("MM/DD/YYYY");
  }
}

export default DateUtils;
