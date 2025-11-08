import {type ReactElement, useState} from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    useMediaQuery,
    Box
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import {useNavigate} from "react-router-dom";
import {useMachinesObjects} from "../../../hooks/use.tsx";

export function Header(): ReactElement {
    const navigate = useNavigate();
    const {machineObjects} = useMachinesObjects();
    const [drawerOpen, setDrawerOpen] = useState(false);

    const isMobile = useMediaQuery('(max-width:600px)');

    const menuItems = [
        {label: 'All', path: '/'},
        {label: 'Manage Types', path: '/types'},
        ...machineObjects.map(el => ({label: el.title, path: `/type/${el.id}`}))
    ];

    const handleNavigate = (path: string) => {
        navigate(path);
        setDrawerOpen(false);
    };

    return (
        <>
            <AppBar position="static">
                <Toolbar disableGutters sx={{gap: '20px', px: 2}}>
                    {isMobile ? (
                        <>
                            <IconButton
                                color="inherit"
                                edge="start"
                                onClick={() => setDrawerOpen(true)}
                            >
                                <MenuIcon/>
                            </IconButton>
                            <Typography variant="h6" sx={{flexGrow: 1}}>
                                Menu
                            </Typography>
                        </>
                    ) : (
                        menuItems.map((item, i) => (
                            <Button key={i} onClick={() => handleNavigate(item.path)}>
                                <Typography color="white">{item.label}</Typography>
                            </Button>
                        ))
                    )}
                </Toolbar>
            </AppBar>

            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
            >
                <Box sx={{width: 250}} role="presentation">
                    <List>
                        {menuItems.map((item, i) => (
                            <ListItem key={i} disablePadding>
                                <ListItemButton onClick={() => handleNavigate(item.path)}>
                                    <ListItemText primary={item.label}/>
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </>
    );
}
