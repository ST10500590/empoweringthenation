import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { SixMonthCourses } from "./pages/SixMonthCourses";
import { SixWeekCourses } from "./pages/SixWeekCourses";
import { FirstAid } from "./pages/courses/FirstAid";
import { Sewing } from "./pages/courses/Sewing";
import { Landscaping } from "./pages/courses/Landscaping";
import { LifeSkills } from "./pages/courses/LifeSkills";
import { ChildMinding } from "./pages/courses/ChildMinding";
import { Cooking } from "./pages/courses/Cooking";
import { GardenMaintenance } from "./pages/courses/GardenMaintenance";
import { CalculateFees } from "./pages/CalculateFees";
import { Contact } from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },
  {
    path: "/six-month-courses",
    element: (
      <Layout>
        <SixMonthCourses />
      </Layout>
    ),
  },
  {
    path: "/six-week-courses",
    element: (
      <Layout>
        <SixWeekCourses />
      </Layout>
    ),
  },
  {
    path: "/courses/first-aid",
    element: (
      <Layout>
        <FirstAid />
      </Layout>
    ),
  },
  {
    path: "/courses/sewing",
    element: (
      <Layout>
        <Sewing />
      </Layout>
    ),
  },
  {
    path: "/courses/landscaping",
    element: (
      <Layout>
        <Landscaping />
      </Layout>
    ),
  },
  {
    path: "/courses/life-skills",
    element: (
      <Layout>
        <LifeSkills />
      </Layout>
    ),
  },
  {
    path: "/courses/child-minding",
    element: (
      <Layout>
        <ChildMinding />
      </Layout>
    ),
  },
  {
    path: "/courses/cooking",
    element: (
      <Layout>
        <Cooking />
      </Layout>
    ),
  },
  {
    path: "/courses/garden-maintenance",
    element: (
      <Layout>
        <GardenMaintenance />
      </Layout>
    ),
  },
  {
    path: "/calculate-fees",
    element: (
      <Layout>
        <CalculateFees />
      </Layout>
    ),
  },
  {
    path: "/contact",
    element: (
      <Layout>
        <Contact />
      </Layout>
    ),
  },
]);