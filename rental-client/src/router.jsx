import { createBrowserRouter } from "react-router-dom";
import MainLayouts from "./layouts/MainLayouts";
import NotFound from "./NotFound";
import Home from "./pages/Home";
import Listing from "./pages/Listing";


const router = createBrowserRouter([
    {
        path: '/',
        element:<MainLayouts></MainLayouts>,
        errorElement:<NotFound></NotFound>,

        children:[
            {
                index:true,
                element: <Home></Home>
            },

            {
                path: 'listing',
                element: <Listing></Listing>
            }
        ]
    }
])

export default router;