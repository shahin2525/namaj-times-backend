// import HijriDate from 'hijri-date'; // npm package 'hijri-date'

// import moment from 'moment-timezone';

// /**
//  * Convert a JS date to Hijri using 'hijri-date' library,
//  * and return English month and Bangla month labels.
//  */
// export function toHijri(date: Date) {
//   // HijriDate expects a Date in UTC/local — give it the date directly
//   const hd = new (HijriDate as any)(date);

//   const day = hd.getDate(); // day number in Hijri
//   const monthIndex = hd.getMonth(); // 0-based index for Hijri month
//   const year = hd.getFullYear(); // Hijri year

//   const monthEnList = [
//     'Muharram',
//     'Safar',
//     "Rabi' al-awwal",
//     "Rabi' al-thani",
//     'Jumada al-awwal',
//     'Jumada al-thani',
//     'Rajab',
//     "Sha'ban",
//     'Ramadan',
//     'Shawwal',
//     'Dhu al-Qadah',
//     'Dhu al-Hijjah',
//   ];

//   const monthBnList = [
//     'মুহররম',
//     'সফর',
//     'রবিউল আউয়াল',
//     'রবিউস সানি',
//     'জুমাদাল উল্যা',
//     'জুমাদাল তা’খিরা',
//     'রজব',
//     'শাবান',
//     'রমজান',
//     'শাওয়াল',
//     'জিলকদ',
//     'জিলহজ্জ',
//   ];

//   const monthEn = monthEnList[monthIndex] || monthEnList[0];
//   const monthBn = monthBnList[monthIndex] || monthBnList[0];

//   return { day, monthEn, monthBn, year };
// }
import HijriDate from 'hijri-date';

const MONTH_EN_LIST = [
  'Muharram',
  'Safar',
  "Rabi' al-awwal",
  "Rabi' al-thani",
  'Jumada al-awwal',
  'Jumada al-thani',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  'Dhu al-Qadah',
  'Dhu al-Hijjah',
];

const MONTH_BN_LIST = [
  'মুহররম',
  'সফর',
  'রবিউল আউয়াল',
  'রবিউস সানি',
  'জুমাদাল উল্যা',
  'জুমাদাল তা’খিরা',
  'রজব',
  'শাবান',
  'রমজান',
  'শাওয়াল',
  'জিলকদ',
  'জিলহজ্জ',
];

interface HijriDateResult {
  day: number;
  monthEn: string;
  monthBn: string;
  year: number;
}

/**
 * Convert a JS date to Hijri using 'hijri-date' library,
 * and return English month and Bangla month labels.
 */
export function toHijri(date: Date): HijriDateResult {
  const hd = new HijriDate(date);
  const monthIndex = hd.getMonth();

  // Use modulo to ensure index is always valid
  const safeMonthIndex = ((monthIndex % 12) + 12) % 12;

  return {
    day: hd.getDate(),
    monthEn: MONTH_EN_LIST[safeMonthIndex],
    monthBn: MONTH_BN_LIST[safeMonthIndex],
    year: hd.getFullYear(),
  };
}
