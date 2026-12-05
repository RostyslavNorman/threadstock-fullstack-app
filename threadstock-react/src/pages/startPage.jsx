import { useContext } from "react";
import { AuthContext } from '../contexts/authContext';
import { Link } from "react-router";
import { Container, Typography, Button, Stack } from "@mui/material";

const StartPage = () => {
    const context = useContext(AuthContext);

    return (
    <Container sx={{ textAlign: 'center', mt: 8 }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>ThreadStock</Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Keep track of every piece in your wardrobe.
        </Typography>
        {context.isAuthenticated ? (
            <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
                <Button variant="contained" component={Link} to="/clothes">My clothes</Button>
                <Button variant="outlined" component={Link} to="/favourites">Favourites</Button>
            </Stack>
        ) : (
            <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
                <Button variant="contained" component={Link} to="/login">Log in</Button>
                <Button variant="outlined" component={Link} to="/signup">Sign up</Button>
            </Stack>
        )}
    </Container>
);
};

export default StartPage;
