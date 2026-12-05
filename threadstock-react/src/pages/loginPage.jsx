import { useContext, useState } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { Link } from "react-router";
import { Container, Typography, TextField, Button, Stack, Alert, Paper, Avatar } from "@mui/material";
import CheckroomIcon from '@mui/icons-material/Checkroom';

const LoginPage = () => {
    const context = useContext(AuthContext);

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const login = async () => {
        setError("");
        try {
            const result = await context.authenticate(userName, password);
            if (!result.token) setError(result.msg);
        } catch {
            setError("Cannot reach the server. Please try again later.");
        }
    };

    let location = useLocation();

    // Set 'from' to path where browser is redirected after a successful login - either / or the protected path user requested
    const { from } = location.state ? { from: location.state.from.pathname } : { from: "/" };

    if (context.isAuthenticated === true) {
        return <Navigate to={from} />;
    }

    return (
        <Container maxWidth="xs" sx={{ mt: 8 }}>
            <Paper elevation={4} sx={{ p: 4 }}>
                <Stack
                    component="form"
                    spacing={2}
                    sx={{ alignItems: 'center' }}
                    onSubmit={(e) => { e.preventDefault(); login(); }}
                >
                    <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                        <CheckroomIcon />
                    </Avatar>
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>ThreadStock</Typography>
                    <Typography color="text.secondary">Log in to manage your wardrobe</Typography>

                    <TextField fullWidth id="username" label="User name"
                        onChange={e => setUserName(e.target.value)} />
                    <TextField fullWidth id="password" label="Password" type="password"
                        onChange={e => setPassword(e.target.value)} />

                    {error && <Alert severity="error" sx={{ width: '100%' }}>{error}</Alert>}

                    <Button fullWidth type="submit" variant="contained" size="large">
                        Log in
                    </Button>

                    <Typography>
                        Not registered? <Link to="/signup">Sign up!</Link>
                    </Typography>
                </Stack>
            </Paper>
        </Container>
    );
};

export default LoginPage;
