import { createBrowserRouter } from "react-router-dom";
import PostManager from "../pages/PostManager";

const router = createBrowserRouter([
    {path: "/list-post", element: <PostManager/>},
])

export default router