import Home from './pages/home/Home';
import MainLayout from './Layouts/mainLayout/MainLayout';
import Users from './pages/users/Users';
import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
{
    path : '/',
    element : <MainLayout />,
    children : [
        {
             index:true,
            element : <Home />,
        },
        {
                path : 'users',
                element : <Users />
        }
    ]

}
]);
export default router;