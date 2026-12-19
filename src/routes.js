import { index, layout, route } from '@react-router/dev/routes';

export default [
  layout('components/layout/Layout.jsx', [
    index('pages/landing-page/LandingPage.jsx'),
    route('user-story/:slug', 'pages/user-story-page/StoryPage.jsx'),
    route('case-studies', 'pages/case-studies-page/CaseStudiesPage.jsx'),
    route('case-studies/:slug', 'pages/case-study-page/CaseStudyPage.jsx'),
    route('map', 'pages/map-page/MapPage.jsx'),
    route('all', 'pages/all-stories-page/All.jsx'),
    route('*', 'pages/not-found-page/NotFoundPage.jsx'),
  ]),
];
