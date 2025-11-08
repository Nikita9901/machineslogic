import {BrowserRouter, Route, Routes} from "react-router-dom";
import {HOME, MACHINES, OBJECTS} from "./routes.ts";
import {Header} from "./components/Navigation/Header";
import {Provider} from "react-redux";
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

import store from "./storage/store.ts";
import Home from "./pages/Home";
import Objects from "./pages/Objects";
import {Box} from "@mui/material";
import Machines from "./pages/Machines";

const RoutesConfig = [
    {
        to: MACHINES,
        element: <Machines/>
    },
    {
        to: OBJECTS,
        element: <Objects/>
    },
    {
        to: HOME,
        element: <Home/>
    },
]

function App() {
    return (
        <>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <Provider store={store}>
                    <BrowserRouter>
                        <>
                            <Header/>
                            <Box sx={{mt: '25px'}}>
                                <Routes>
                                    {RoutesConfig.map(route => (<Route path={route.to} element={route.element}/>))}
                                </Routes>
                            </Box>

                        </>
                    </BrowserRouter>
                </Provider>
            </LocalizationProvider>
        </>
    )
}

export default App
