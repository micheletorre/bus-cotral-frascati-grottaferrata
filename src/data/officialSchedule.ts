// Orari ufficiali estratti dal feed GTFS Cotral (periodo 20261202)
export interface ScheduledTrip {
  dep: string;
  arr: string;
  dest: string;
  feriale: boolean;
  sabato: boolean;
  festivo: boolean;
}

export const OFFICIAL_FRASCATI_TO_GROTTAFERRATA: ScheduledTrip[] = [
  {
    "dep": "05:15",
    "arr": "05:24",
    "dest": "POMEZIA | Via del Mare Via Cavour",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "05:50",
    "arr": "05:59",
    "dest": "POMEZIA | Via del Mare Via Cavour",
    "feriale": true,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "05:55",
    "arr": "06:07",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "06:27",
    "arr": "06:36",
    "dest": "TORVAIANICA | Piazza Italia",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "06:50",
    "arr": "06:59",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "06:55",
    "arr": "07:04",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:06",
    "arr": "07:15",
    "dest": "ARICCIA | Palasport",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:20",
    "arr": "07:32",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:20",
    "arr": "07:32",
    "dest": "CIAMPINO | Liceo Volterra",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:25",
    "arr": "07:37",
    "dest": "CIAMPINO | Liceo Volterra",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:35",
    "arr": "07:47",
    "dest": "MARINO | Piazza Matteotti",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:35",
    "arr": "07:45",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "07:40",
    "arr": "07:52",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "08:10",
    "arr": "08:22",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "08:24",
    "arr": "08:36",
    "dest": "MARINO | Piazza Matteotti",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "08:25",
    "arr": "08:34",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "08:40",
    "arr": "08:52",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "08:45",
    "arr": "08:57",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "09:10",
    "arr": "09:22",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "09:35",
    "arr": "09:47",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "09:45",
    "arr": "09:54",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "09:50",
    "arr": "10:00",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "10:00",
    "arr": "10:09",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "10:15",
    "arr": "10:25",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "10:40",
    "arr": "10:50",
    "dest": "TORVAIANICA | Piazza Italia",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "10:45",
    "arr": "10:57",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "10:45",
    "arr": "10:54",
    "dest": "TORVAIANICA | Piazza Italia",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "11:05",
    "arr": "11:15",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "11:05",
    "arr": "11:14",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "11:25",
    "arr": "11:35",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "11:50",
    "arr": "12:00",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "12:02",
    "arr": "12:12",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "12:27",
    "arr": "12:37",
    "dest": "MARINO | Piazza Matteotti",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "12:40",
    "arr": "12:50",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "12:55",
    "arr": "13:04",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "13:25",
    "arr": "13:35",
    "dest": "ROCCA DI PAPA | Via Frascati Via Gelsomini",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "13:45",
    "arr": "13:55",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:15",
    "arr": "14:25",
    "dest": "TORVAIANICA | Piazza Italia",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:15",
    "arr": "14:25",
    "dest": "ARICCIA | Palasport",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:25",
    "arr": "14:34",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "14:30",
    "arr": "14:40",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:35",
    "arr": "14:45",
    "dest": "ROCCA DI PAPA | Piazza della Repubblica",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:50",
    "arr": "14:59",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "14:55",
    "arr": "15:05",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "15:00",
    "arr": "15:10",
    "dest": "ROCCA DI PAPA | Piazza della Repubblica",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "15:30",
    "arr": "15:40",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "15:35",
    "arr": "15:47",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "15:40",
    "arr": "15:49",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "15:45",
    "arr": "15:55",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "15:55",
    "arr": "16:05",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "16:35",
    "arr": "16:47",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "16:42",
    "arr": "16:52",
    "dest": "MARINO | Piazza Matteotti",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "16:53",
    "arr": "17:05",
    "dest": "MARINO | Piazza Matteotti",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "16:58",
    "arr": "17:10",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "16:59",
    "arr": "17:09",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "17:00",
    "arr": "17:12",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "17:05",
    "arr": "17:15",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "17:45",
    "arr": "17:57",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "17:55",
    "arr": "18:09",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "18:25",
    "arr": "18:39",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "18:25",
    "arr": "18:33",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "18:35",
    "arr": "18:47",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "18:40",
    "arr": "18:50",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "18:55",
    "arr": "19:08",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "19:00",
    "arr": "19:10",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "19:20",
    "arr": "19:32",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "19:20",
    "arr": "19:30",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "19:26",
    "arr": "19:36",
    "dest": "MARINO | Piazza Matteotti",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "19:40",
    "arr": "19:51",
    "dest": "VELLETRI | Stazione FS",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "19:55",
    "arr": "20:04",
    "dest": "VELLETRI | Stazione FS",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "21:02",
    "arr": "21:10",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "21:10",
    "arr": "21:20",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "21:15",
    "arr": "21:27",
    "dest": "ALBANO | Piazza Mazzini",
    "feriale": false,
    "sabato": false,
    "festivo": true
  }
];

export const OFFICIAL_GROTTAFERRATA_TO_FRASCATI: ScheduledTrip[] = [
  {
    "dep": "07:05",
    "arr": "07:29",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "07:06",
    "arr": "07:16",
    "dest": "ROMA | Anagnina (Metro A)",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "07:07",
    "arr": "07:17",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:08",
    "arr": "07:18",
    "dest": "ROMA | Anagnina (Metro A)",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:23",
    "arr": "07:34",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:29",
    "arr": "07:40",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:45",
    "arr": "07:56",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:51",
    "arr": "08:25",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "07:54",
    "arr": "08:05",
    "dest": "ROMA | Anagnina (Metro A)",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:54",
    "arr": "08:05",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "07:57",
    "arr": "08:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "08:03",
    "arr": "08:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "08:52",
    "arr": "09:02",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "08:57",
    "arr": "09:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "08:59",
    "arr": "09:25",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "09:08",
    "arr": "09:20",
    "dest": "ROMA | Anagnina (Metro A)",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "09:13",
    "arr": "09:23",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "09:19",
    "arr": "09:29",
    "dest": "ROMA | Anagnina (Metro A)",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "09:43",
    "arr": "10:00",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "09:50",
    "arr": "10:00",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "09:54",
    "arr": "10:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "10:32",
    "arr": "10:45",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "10:43",
    "arr": "11:05",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "10:45",
    "arr": "10:54",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "11:24",
    "arr": "11:34",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "11:49",
    "arr": "12:05",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "11:57",
    "arr": "12:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "12:28",
    "arr": "12:38",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "12:44",
    "arr": "12:55",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "12:57",
    "arr": "13:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "13:11",
    "arr": "13:22",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "13:13",
    "arr": "13:24",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "13:17",
    "arr": "13:39",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "13:31",
    "arr": "13:42",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "13:38",
    "arr": "13:49",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:05",
    "arr": "14:23",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "14:06",
    "arr": "14:16",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:26",
    "arr": "14:36",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:39",
    "arr": "14:49",
    "dest": "ROMA | Anagnina (Metro A)",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:52",
    "arr": "15:02",
    "dest": "ROCCA PRIORA | Largo Pallotti",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:53",
    "arr": "15:03",
    "dest": "ROMA | Anagnina (Metro A)",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "14:57",
    "arr": "15:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "15:20",
    "arr": "15:30",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "15:21",
    "arr": "15:40",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "15:23",
    "arr": "15:33",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "15:37",
    "arr": "15:50",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "15:46",
    "arr": "15:56",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "16:17",
    "arr": "16:43",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "16:38",
    "arr": "16:50",
    "dest": "ROMA | Anagnina (Metro A)",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "16:42",
    "arr": "17:00",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "16:42",
    "arr": "16:54",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "16:44",
    "arr": "16:56",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "16:57",
    "arr": "17:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "17:02",
    "arr": "17:30",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "17:33",
    "arr": "17:44",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "17:47",
    "arr": "18:05",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "18:04",
    "arr": "18:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "18:37",
    "arr": "18:48",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "18:38",
    "arr": "19:05",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "18:42",
    "arr": "18:53",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "19:07",
    "arr": "19:18",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "19:12",
    "arr": "19:30",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "19:26",
    "arr": "19:55",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "19:37",
    "arr": "19:47",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "20:44",
    "arr": "20:55",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": true,
    "festivo": false
  },
  {
    "dep": "21:02",
    "arr": "21:15",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  },
  {
    "dep": "21:27",
    "arr": "21:36",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "22:07",
    "arr": "22:16",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": true,
    "sabato": false,
    "festivo": false
  },
  {
    "dep": "22:12",
    "arr": "22:30",
    "dest": "FRASCATI | Piazza Marconi",
    "feriale": false,
    "sabato": false,
    "festivo": true
  }
];
