/* eslint-disable no-unused-vars */
// types/hijri-date.d.ts
declare module 'hijri-date' {
  class HijriDate {
    constructor(date?: Date | string | number);
    getDate(): number;
    getMonth(): number;
    getFullYear(): number;
    getDay(): number;
    getHours(): number;
    getMinutes(): number;
    getSeconds(): number;
    getMilliseconds(): number;
    getTime(): number;
    toGregorian(): Date;
    toString(): string;
    toLocaleString(): string;

    // Static methods
    static fromGregorian(date: Date | string | number): HijriDate;
    static today(): HijriDate;
  }

  export default HijriDate;
}
