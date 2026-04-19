import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Crud from "./Projects/00-CRUD/Crud";
import NotFound from "./components/NotFound";
import SmartTasksTracker from "./Projects/01-Smart-Tasks-Tracker/SmartTasksTracker";
import SmartNoteManager from "./Projects/02-Smart-Note-Manager/SmartNoteManager";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/crud",
        element: <Crud />
      },
      {
        path: "/smart-tasks-tracker",
        element: <SmartTasksTracker />
      },
      {
        path: "/smart-note-manager",
        element: <SmartNoteManager />
      },
      {
        path: "*",
        element: <NotFound />
      }
    ]
  }
]);

export default router;