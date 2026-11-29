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
    text: 'Enrol a child in four short steps, or bring last year’s children back in one go. Everything about a child sits on one page.',
    picture: '/landing-page/user-page.png',
  },
  {
    title: 'Clubs and their activities',
    text: 'Add clubs, sort them into categories and decide which activities are open and which are paid.',
    picture: '/landing-page/associate-page.png',
  },
  {
    title: 'Numbers ready for your report',
    text: 'Charts and tables per category and per year, plus an Excel export for funders.',
    picture: '/landing-page/statistics.png',
  },
];

export const faq = [
  {
    q: 'What is Activity Tracker?',
    a: 'A web app for non-profits. It records which children are enrolled in which school year, which club activities they attend, purchase requests and statistics per year. It has been in production since 2023 at a Croatian non-profit.',
  },
  {
    q: 'Who is it for?',
    a: 'Coordinators and administrators of non-profits that run activities for children, such as sports clubs and workshops, and need yearly reports for funders.',
  },
  {
    q: 'What can I track?',
    a: 'School years, children and guardians, clubs and categories, activities (free or paid, active or inactive), enrolment and withdrawal dates, purchase requests that an admin approves or rejects, and statistics by category, age group, gender and status.',
  },
  {
    q: 'Can I export the data?',
    a: 'Yes. One Excel file holds every child, enrolment and attendance, with one sheet per school year.',
  },
  {
    q: 'Is there a live demo?',
    a: 'Yes. Open the demo and click DEMO on the login page. The data is fictional and resets every 45 minutes.',
  },
  { q: 'Which languages does it support?', a: 'Croatian and English. You can switch at any time.' },
  { q: 'Is it open source?', a: 'Yes. The web client and the REST API are public on GitHub under the MIT licence.' },
];
