// Reyes Report: school district calendars.
// To add a district, copy one block, change the dates, and upload this file to GitHub.
//   start / end   first and last day students attend (YYYY-MM-DD)
//   off           single days off: 'YYYY-MM-DD':'Name'
//   recess        stretches off: ['first day','last day','Name'] (weekends are skipped)
//   qs            marking periods, or [] if unknown
//   check         optional: a short note shown on the page until you've confirmed this school's dates and colors.
//                 Delete the whole check:'...' line once it's verified.
window.RR_DISTRICTS = {
 necsd:{name:'Newburgh Enlarged City SD',short:'NECSD',state:'NY',zips:['12550','12551','12552','12553','12584'],edition:'Goldback Edition',
  start:'2026-09-03',end:'2027-06-25',
  off:{'2026-09-07':'Labor Day','2026-09-21':'Yom Kippur','2026-10-12':'Columbus Day','2026-11-11':'Veterans Day','2026-11-25':'Conf. Day','2026-11-26':'Thanksgiving','2026-11-27':'Thanksgiving','2027-01-18':'MLK Day','2027-03-10':'Eid al-Fitr','2027-04-23':'Conference Day','2027-05-31':'Memorial Day','2027-06-18':'Juneteenth','2027-03-26':'Spring Recess'},
  recess:[['2026-12-24','2027-01-01','Winter Recess'],['2027-02-15','2027-02-19','Mid-Winter Recess'],['2027-03-29','2027-04-02','Spring Recess']],
  qs:[{q:'Q1',a:'2026-09-03',b:'2026-11-06'},{q:'Q2',a:'2026-11-07',b:'2027-01-29'},{q:'Q3',a:'2027-01-30',b:'2027-04-16'},{q:'Q4',a:'2027-04-17',b:'2027-06-25'}],
  wc:['#cfd3da','#c9d2ee','#93a6d8','#4a67b8','#22398a','#0d1b4b'],offC:'#b89b5e',offInk:'#7a6328',ink:'#0d1b4b',card:'#0d1b4b',logo:'navy',
  src:'Source: NECSD 2026–27 calendar (BOE approved 3/24/2026). Half days and Regents days count as school days. Quarters (grades 6–12) from the district gradebook term dates.'},

 mw:{name:'Monroe-Woodbury CSD',short:'Monroe-Woodbury',state:'NY',zips:['10950','10949','10930','10917'],edition:'Crusaders Edition',
  start:'2026-09-02',end:'2027-06-25',
  off:{'2026-09-07':'Labor Day','2026-09-11':'Rosh Hashanah','2026-09-21':'Yom Kippur','2026-10-12':'Columbus Day','2026-11-03':'Conf. Day','2026-11-11':'Veterans Day','2027-01-18':'MLK Day','2027-03-26':'Conf. Day','2027-04-22':'Passover','2027-05-18':'Conf. Day','2027-05-31':'Memorial Day','2027-06-18':'Juneteenth'},
  recess:[['2026-11-25','2026-11-27','Thanksgiving'],['2026-12-24','2027-01-01','Winter Recess'],['2027-02-15','2027-02-19','Mid-Winter Break'],['2027-03-29','2027-04-02','Spring Recess']],
  qs:[],
  wc:['#cfd3da','#e0d5f0','#b9a0dc','#8a5cc0','#5b2d91','#2b1150'],offC:'#1a1a1a',offInk:'#1a1a1a',ink:'#2b1150',card:'#2b1150',logo:'purple',
  src:'Source: Monroe-Woodbury CSD 2026–27 student calendar (BOE approved 2/25/2026, revised 4/8/2026). Regents and Rating Day (6/25) count as school days. Quarter dates not added yet.'},

 beacon:{name:'Beacon City SD',short:'Beacon',state:'NY',zips:['12508'],edition:'Bulldogs Edition',
  start:'2026-09-08',end:'2027-06-24',
  off:{'2026-09-21':'Yom Kippur','2026-10-12':'Columbus Day','2026-11-03':'Supt. Conf. Day','2026-11-11':'Veterans Day','2027-01-18':'MLK Day','2027-02-15':'Presidents’ Day','2027-03-10':'Eid al-Fitr','2027-04-16':'No students','2027-05-28':'Memorial Day Recess','2027-05-31':'Memorial Day','2027-06-18':'Juneteenth'},
  recess:[['2026-11-25','2026-11-27','Thanksgiving'],['2026-12-24','2027-01-01','Winter Recess'],['2027-03-22','2027-03-26','Spring Recess']],
  qs:[],
  wc:['#cfd3da','#cfe0f5','#8fb5e3','#3f7cc4','#1d4f94','#0a2d5c'],offC:'#e0a80d',offInk:'#8a6500',ink:'#0a2d5c',card:'#0a2d5c',logo:'navy',
  check:'Dates come from a public calendar listing and haven’t been checked against Beacon’s official calendar yet.',
  src:'Source: Beacon City SD 2026–27 dates as listed on nyschoolcalendar.com; November checked against beaconk12.org. 182 student days. Half days count as school days. Quarter dates not added yet.'},

 arlington:{name:'Arlington Central SD',short:'Arlington',state:'NY',zips:['12603','12601','12540','12569','12578','12585','12538','12524','12564','12533'],edition:'Admirals Edition',
  start:'2026-09-08',end:'2027-06-24',
  off:{'2026-09-21':'Yom Kippur','2026-10-12':'Columbus Day','2026-11-03':'Supt. Conf. Day','2026-11-11':'Veterans Day','2027-01-18':'MLK Day','2027-02-15':'Presidents’ Day','2027-04-30':'Supt. Conf. Day','2027-05-31':'Memorial Day','2027-06-18':'Juneteenth'},
  recess:[['2026-11-25','2026-11-27','Thanksgiving'],['2026-12-24','2027-01-01','Winter Recess'],['2027-03-22','2027-03-29','Spring Recess'],['2027-05-28','2027-05-28','Memorial Day Recess']],
  qs:[],
  wc:['#cfd3da','#f0d6dc','#d998a6','#a8455a','#7a1f33','#4a0f1e'],offC:'#d4a017',offInk:'#7d5c00',ink:'#4a0f1e',card:'#4a0f1e',logo:'navy',
  src:'Source: Arlington CSD 2026–27 school calendar (BOE approved 3/24/2026), 182 student days. Half days and Regents days count as school days. Quarter dates not added yet.'},

 fprep:{name:'Fairfield College Preparatory School',short:'Fairfield Prep',state:'CT',zips:['06824','06825','06890'],edition:'Jesuits Edition',
  start:'2026-09-02',end:'2027-06-09',
  off:{'2026-09-04':'Fairfield U Move In','2026-09-07':'Labor Day','2026-10-12':'Fall Holiday','2026-11-23':'Parent Conf.','2026-11-24':'Faculty PD','2027-01-04':'Exam Makeup / PD','2027-01-18':'MLK Day','2027-03-26':'Good Friday','2027-03-29':'Easter Monday','2027-04-19':'Faculty PD','2027-05-28':'Graduation','2027-05-31':'Memorial Day'},
  recess:[['2026-11-25','2026-11-27','Thanksgiving'],['2026-12-21','2027-01-01','Christmas Break'],['2027-02-15','2027-02-19','February Vacation'],['2027-04-12','2027-04-16','April Vacation']],
  qs:[],
  wc:['#cfd3da','#f5d0d0','#e48f8f','#c8282e','#9b111e','#5c0a12'],offC:'#7d7d7d',offInk:'#4a4a4a',ink:'#5c0a12',card:'#5c0a12',logo:'navy',
  check:'Dates haven’t been double-checked against Fairfield Prep’s official calendar yet, and the school colors are a best guess.',
  src:'Source: Fairfield Prep 2026–27 Important Dates (updated 3/8/2026). Semester and final exam days count as school days; last day of classes 6/4, finals 6/7–6/9. Seniors finish 5/21. Junior Retreat (12/4, juniors only) not shown.'},

 ulsterboces:{name:'Ulster BOCES',short:'Ulster BOCES',state:'NY',zips:['12561','12401','12466'],edition:'Ulster County Edition',
  start:'2026-09-08',end:'2027-06-24',
  off:{'2026-09-21':'Yom Kippur','2026-10-12':'Columbus Day','2026-11-03':'Conf. Day','2026-11-11':'Veterans Day','2027-01-18':'MLK Day','2027-02-15':'Presidents’ Day','2027-04-30':'Conf. Day','2027-05-31':'Memorial Day'},
  recess:[['2026-11-25','2026-11-27','Thanksgiving'],['2026-12-24','2027-01-01','Winter Recess'],['2027-03-22','2027-03-26','Spring Recess']],
  qs:[],
  wc:['#cfd3da','#cdeae4','#86cbbd','#2f9c87','#16705f','#0b3f36'],offC:'#e0a80d',offInk:'#8a6500',ink:'#0b3f36',card:'#0b3f36',logo:'navy',
  check:'Dates haven’t been double-checked against Ulster BOCES’s official calendar yet, and the school colors are a best guess.',
  src:'Source: Ulster BOCES 2026–27 School Calendar (revised 3/25/2026). Half days, Regents and exam days count as school days. Holiday names added by Reyes Report (the calendar says only “School Closed”). Quarter dates not listed.'},

 poughkeepsie:{name:'Poughkeepsie City SD',short:'Poughkeepsie',state:'NY',zips:['12601'],edition:'Pioneers Edition',
  start:'2026-09-08',end:'2027-06-24',
  off:{'2026-10-12':'Columbus Day','2026-11-03':'Supt. Conf. Day','2026-11-11':'Veterans Day','2027-01-18':'MLK Day','2027-02-15':'Presidents’ Day','2027-04-16':'Supt. Conf. Day','2027-05-31':'Memorial Day','2027-06-18':'Juneteenth'},
  recess:[['2026-11-25','2026-11-27','Thanksgiving'],['2026-12-24','2027-01-01','Winter Recess'],['2027-03-22','2027-03-29','Spring Break']],
  qs:[],
  wc:['#cfd3da','#e3d9f2','#bda5e0','#8d62c7','#5e3398','#321657'],offC:'#e0a80d',offInk:'#8a6500',ink:'#321657',card:'#321657',logo:'purple',
  check:'Dates come from a public calendar listing (the district’s own PDF couldn’t be read) and haven’t been checked yet. School colors are a best guess.',
  src:'Source: Poughkeepsie City SD 2026–27 dates as listed on calendarstates.com. Half days and early-release days count as school days. Quarter dates not added yet.'},

 cornwall:{name:'Cornwall Central SD',short:'Cornwall',state:'NY',zips:['12518','12520','12553'],edition:'Dragons Edition',
  start:'2026-09-02',end:'2027-06-25',
  off:{'2026-09-07':'Labor Day','2026-09-21':'Yom Kippur','2026-10-12':'Indigenous Peoples’ Day','2026-11-03':'Supt. Conf. Day','2026-11-11':'Veterans Day','2026-11-24':'P/T Conf. Day','2027-01-18':'MLK Day','2027-04-22':'Passover','2027-06-18':'Juneteenth'},
  recess:[['2026-11-25','2026-11-27','Thanksgiving'],['2026-12-23','2027-01-01','Winter Recess'],['2027-02-15','2027-02-19','Winter Recess'],['2027-03-26','2027-04-02','Spring Recess'],['2027-05-28','2027-05-31','Memorial Day Wknd']],
  qs:[],
  wc:['#cfd3da','#d4ead8','#93c9a0','#3f9a57','#1c6b34','#0c3d1c'],offC:'#d4a017',offInk:'#7d5c00',ink:'#0c3d1c',card:'#0c3d1c',logo:'navy',
  src:'Source: Cornwall CSD 2026–27 Student Calendar (re-adopted by BOE 7/16/2026). 180 student days (184 including 4 conference days). Half days and Regents days count as school days. Quarter dates not listed.'},

 middletown:{name:'Middletown City SD',short:'Middletown',state:'NY',zips:['10940','10941'],edition:'Middie Bears Edition',
  start:'2026-09-03',end:'2027-06-25',
  off:{'2026-09-07':'Labor Day','2026-09-21':'Yom Kippur','2026-10-12':'Indigenous Peoples’ Day','2026-11-03':'Supt. Conf. Day','2026-11-11':'Veterans Day','2027-01-18':'MLK Day','2027-03-09':'Eid al-Fitr','2027-04-22':'Passover','2027-05-31':'Memorial Day','2027-06-18':'Juneteenth'},
  recess:[['2026-11-26','2026-11-27','Thanksgiving'],['2026-12-24','2027-01-01','Winter Recess'],['2027-02-15','2027-02-19','Mid-Winter Recess'],['2027-03-26','2027-04-02','Spring Recess']],
  qs:[{q:'Q1',a:'2026-09-03',b:'2026-11-13'},{q:'Q2',a:'2026-11-14',b:'2027-01-29'},{q:'Q3',a:'2027-01-30',b:'2027-04-16'},{q:'Q4',a:'2027-04-17',b:'2027-06-25'}],
  wc:['#cfd3da','#d3e2f7','#94b8ea','#3f7fd6','#1a54a8','#0b2c63'],offC:'#8a8f99',offInk:'#4a4f59',ink:'#0b2c63',card:'#0b2c63',logo:'navy',
  src:'Source: Middletown City SD 2026–27 Academic Calendar. 182 school days (185 including 3 conference days). Shortened sessions and Regents days count as school days. Quarters are the district’s marking periods.'},

 carmel:{name:'Carmel Central SD',short:'Carmel',state:'NY',zips:['10512'],edition:'Rams Edition',
  start:'2026-09-02',end:'2027-06-25',
  off:{'2026-09-07':'Labor Day','2026-09-21':'Yom Kippur','2026-10-12':'Indigenous Peoples’ Day','2026-11-11':'Veterans Day','2027-01-18':'MLK Day','2027-03-10':'Eid / Supt. Conf. Day','2027-05-31':'Memorial Day','2027-06-18':'Juneteenth'},
  recess:[['2026-11-26','2026-11-27','Thanksgiving'],['2026-12-24','2027-01-01','Holiday Recess'],['2027-02-15','2027-02-19','Winter Recess'],['2027-03-22','2027-03-26','Spring Recess'],['2027-04-22','2027-04-23','Passover']],
  qs:[],
  wc:['#cfd3da','#cfdcf3','#8fb0e6','#3a72d0','#034cb2','#022a66'],offC:'#cc0022',offInk:'#9a0019',ink:'#022a66',card:'#022a66',logo:'navy',
  src:'Source: Carmel CSD 2026–27 School Calendar (adopted 2/10/2026), 184 student days. Half days count as school days. Spring Recess may change, per the district. Quarter dates not listed.'},

 florida:{name:'Florida Union Free SD',short:'Florida UFSD',state:'NY',zips:['10921'],edition:'Spartans Edition',
  start:'2026-09-03',end:'2027-06-24',
  off:{'2026-09-07':'Labor Day','2026-09-21':'Yom Kippur','2026-10-12':'Columbus Day','2026-11-03':'Conf. Day','2026-11-11':'Veterans Day','2027-01-18':'MLK Day','2027-03-17':'Conf. Day','2027-05-31':'Memorial Day','2027-06-18':'Juneteenth'},
  recess:[['2026-11-26','2026-11-27','Thanksgiving'],['2026-12-23','2027-01-01','Winter Recess'],['2027-02-15','2027-02-19','Winter Break'],['2027-03-26','2027-04-02','Spring Recess']],
  qs:[],
  wc:['#cfd3da','#cfdcf3','#8fb0e6','#3a72d0','#1a4c9c','#0b2a5c'],offC:'#e8740c',offInk:'#a34a00',ink:'#0b2a5c',card:'#0b2a5c',logo:'navy',
  src:'Source: Florida UFSD 2026–27 Student Calendar (BOE adopted 2/19/2026), floridaufsd.org. Half days and Regents days count as school days. Make-up days, if needed, start 3/26. Quarter dates not listed.'},

 wappingers:{name:'Wappingers Central SD',short:'Wappingers',state:'NY',zips:['12590','12533','12524','12537','12512'],edition:'Wappingers Edition',
  start:'2026-09-08',end:'2027-06-24',
  off:{'2026-09-21':'Yom Kippur','2026-10-12':'Columbus Day','2026-11-03':'Supt. Conf. Day','2026-11-11':'Veterans Day','2027-01-18':'MLK Day','2027-02-15':'Presidents’ Day','2027-03-09':'Supt. Conf. Day','2027-06-18':'Juneteenth'},
  recess:[['2026-11-25','2026-11-27','Thanksgiving'],['2026-12-24','2027-01-01','Winter Recess'],['2027-03-22','2027-03-29','Spring Recess'],['2027-05-28','2027-05-31','Memorial Day Wknd']],
  qs:[],
  wc:['#cfd3da','#d3ddf0','#93a9d8','#4a67b0','#223f87','#0d1f4d'],offC:'#c8282e',offInk:'#8f1a1f',ink:'#0d1f4d',card:'#0d1f4d',logo:'navy',
  src:'Source: Wappingers CSD 2026–27 School Calendar (BOE approved 2/9/2026). 182 student days. Half days and Regents days count as school days. 4 emergency days built in; make-up days, if needed: 5/28, 3/29, 3/22, 3/23. Quarter dates not added yet.'},

 lisd:{name:'Lewisville ISD',short:'Lewisville ISD',state:'TX',zips:['75057','75067','75077','75022','75028','75056','75010'],edition:'LISD Edition',tz:'America/Chicago',tzName:'Central',
  start:'2026-08-12',end:'2027-05-21',
  off:{'2026-09-07':'Labor Day','2026-10-09':'Staff Day','2026-10-12':'Columbus Day','2026-11-03':'Staff Day','2027-01-04':'Staff Day','2027-01-18':'MLK Day','2027-02-15':'Staff Day','2027-03-26':'Holiday','2027-03-29':'Bad Weather Day'},
  recess:[['2026-11-23','2026-11-27','Thanksgiving Break'],['2026-12-21','2027-01-01','Winter Break'],['2027-03-15','2027-03-19','Spring Break']],
  qs:[{q:'Q1',a:'2026-08-12',b:'2026-10-08'},{q:'Q2',a:'2026-10-13',b:'2026-12-18'},{q:'Q3',a:'2027-01-05',b:'2027-03-12'},{q:'Q4',a:'2027-03-22',b:'2027-05-21'}],
  wc:['#cfd3da','#d3ddf0','#93a9d8','#4a67b0','#223f87','#0d1f4d'],offC:'#d4a017',offInk:'#7d5c00',ink:'#0d1f4d',card:'#0d1f4d',logo:'navy',
  check:'Dates are from the district’s official calendar. The colors and “LISD Edition” name are placeholders until a high school is picked.',
  src:'Source: Lewisville ISD 2026–27 Academic Calendar (lisd.net). 174 student days (84 first semester, 90 second). Early release days (12/18, 5/21) count as school days. 3/29 is a bad weather make-up day: school is in session only if snow days are used. Quarters are the district’s nine-week grading periods.'}
};
