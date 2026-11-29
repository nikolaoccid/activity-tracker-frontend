import type { IconType } from 'react-icons';
import { PiCalendarCheck, PiChartBar, PiFileXls, PiHandCoins, PiSoccerBall, PiUsersThree } from 'react-icons/pi';

export const facts = ['In production since 2023', 'Croatian and English', 'Excel export of every record'];

export const features: { icon: IconType; title: string; text: string }[] = [
  {
    icon: PiCalendarCheck,
    title: 'School years',
    text: 'Everything is scoped to the selected year, so every cycle is tracked and compared on its own.',
  },
  {
    icon: PiUsersThree,
    title: 'Children and guardians',
    text: 'Enrol a child in a year, then in activities. Keep enrolment and withdrawal dates.',
  },
  {
    icon: PiSoccerBall,
    title: 'Clubs and activities',
    text: 'Group clubs by category and mark their activities free or paid, active or inactive.',
  },
  {
    icon: PiHandCoins,
    title: 'Purchase requests',
    text: 'Record what a child needs per activity. An admin approves or rejects it.',
  },
  {
    icon: PiChartBar,
    title: 'Statistics per year',
    text: 'Attendees by category, age group, gender and status, with estimated and real project value.',
  },
  {
    icon: PiFileXls,
    title: 'Excel export',
    text: 'Download every child, enrolment and attendance, one sheet per school year.',
  },
];

export const showcase = [
  {
    title: 'Every child, every year, in one place',
    text: 'Search the list, open a profile, enrol in a school year and in activities, and see the full history.',
    picture: '/landing-page/users.png',
  },
  {
    title: 'Clubs and their activities',
    text: 'Add clubs, sort them into categories and decide which activities are open and which are paid.',
    picture: '/landing-page/associates.png',
  },
  {
    title: 'Numbers ready for your report',
    text: 'Charts and tables per category and per year, plus an Excel export for funders.',
    picture: '/landing-page/statistics.png',
  },
];
