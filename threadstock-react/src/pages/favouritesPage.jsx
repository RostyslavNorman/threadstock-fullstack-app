import { useContext } from 'react';
import { Link } from 'react-router';
import { Container, Grid, Typography, Button } from '@mui/material';
import ClothingCard from '../components/ClothingCard';
import { FavouritesContext } from '../contexts/favouritesContext';

const FavouritesPage = () => {
    const { favourites, isFavourite, toggleFavourite } = useContext(FavouritesContext);

    return (
        <Container maxWidth="md">
            <Typography variant="h4" align="center" sx={{ mb: 3 }}>My favourites</Typography>

            {favourites.length === 0 && (
                <Typography align="center">
                    Nothing here yet. <Button component={Link} to="/clothes">Browse your clothes</Button>
                </Typography>
            )}

            <Grid container spacing={3} justifyContent="center">
                {favourites.map(item => (
                    <ClothingCard
                        key={item._id}
                        item={item}
                        favourite={isFavourite(item._id)}
                        onToggleFavourite={toggleFavourite}
                    />
                ))}
            </Grid>
        </Container>
    );
};

export default FavouritesPage;