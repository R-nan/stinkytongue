import { lazy, Suspense } from "react";
import { type RouteObject } from "react-router-dom";
import EventList from "./pages/eventList";

const Index = lazy(() => import("@/pages/index"));
const About = lazy(() => import("@/pages/about"));
const ResearchRecipes = lazy(() => import("@/pages/research_recipes"));
const Event = lazy(() => import("@/pages/event"));
const Pantry = lazy(() => import("@/pages/pantry"));
const PantryItem = lazy(() => import("@/pages/pantryItems/pantryItem"));
const Archive = lazy(() => import("@/pages/archive"));
const ArchiveItem = lazy(() => import("@/pages/archiveItem"));
const Notfound = lazy(() => import("@/pages/404"));

export const routes: Array<RouteObject> = [
  {
    index: true,
    element: (
      <Suspense>
        <Index />
      </Suspense>
    ),
  },
  {
    path: "about",
    element: (
      <Suspense>
        <About language={"en"} />
      </Suspense>
    ),
  },
  {
    path: "events",
    element: (
      <Suspense>
        <EventList language={"en"} />
      </Suspense>
    ),
  },
  {
    path: "events/:slug",
    element: (
      <Suspense>
        <Event language={"en"} />
      </Suspense>
    ),
  },
  // {
  //   path: "research-recipes",
  //   element: (
  //     <Suspense>
  //       <ResearchRecipes language={"en"} />
  //     </Suspense>
  //   ),
  // },
  {
    path: "pantry",
    element: (
      <Suspense>
        <Pantry language={"en"} />
      </Suspense>
    ),
  },
  {
    path: "pantry/:slug",
    element: (
      <Suspense>
        <PantryItem language={"en"} />
      </Suspense>
    ),
  },
  {
    path: "archives",
    element: (
      <Suspense>
        <Archive />
      </Suspense>
    ),
  },
  {
    path: "archives/:slug",
    element: (
      <Suspense>
        <ArchiveItem />
      </Suspense>
    ),
  },
  {
    path: "*",
    element: (
      <Suspense>
        <Notfound />
      </Suspense>
    ),
  },
];

export default routes;
