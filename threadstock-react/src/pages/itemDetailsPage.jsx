import { useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Container, Typography, Button, Stack, CircularProgress, Alert, IconButton, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ClothingForm from '../components/ClothingForm';
import { FavouritesContext } from '../contexts/favouritesContext';
import { getItem, updateItem, deleteItem } from '../api/threadstock-api';

const ItemDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { isFavourite, toggleFavourite } = useContext(FavouritesContext);

    const { data: item, isPending, isError, error } = useQuery({
        queryKey: ['item', id],
        queryFn: () => getItem(id),
    });

    const refreshAll = () => {
        queryClient.invalidateQueries({ queryKey: ['clothes'] });
        queryClient.invalidateQueries({ queryKey: ['favourites'] });
        queryClient.invalidateQueries({ queryKey: ['item', id] });
    };

    const update = useMutation({ mutationFn: updateItem, onSuccess: refreshAll });
    const remove = useMutation({
        mutationFn: deleteItem,
        onSuccess: () => {
            refreshAll();
            navigate('/clothes', { state: { deleted: true } });
        },
    });

    if (isPending) return <Container sx={{ textAlign: 'center' }}><CircularProgress /></Container>;
    if (isError) return (
        <Container maxWidth="sm">
            <Alert severity="error">{error.message}</Alert>
            <Button component={Link} to="/clothes" sx={{ mt: 2 }}>Back to clothes</Button>
        </Container>
    );

    return (
        <Container maxWidth="sm">
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2 }}>
                <Typography variant="h4">{item.name}</Typography>
                <IconButton color="error" onClick={() => toggleFavourite(item._id)}>
                    {isFavourite(item._id) ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </IconButton>
            </Box>

            {item.imageUrl && (
                <Box component="img" src={item.imageUrl} alt={item.name}
                    sx={{ width: '100%', maxHeight: 300, objectFit: 'cover', borderRadius: 1, mb: 2 }} />
            )}

            <Typography align="center" color="text.secondary" sx={{ mb: 3 }}>
                Added {new Date(item.createdAt).toLocaleDateString()}
            </Typography>

            <ClothingForm
                initialValues={item}
                submitLabel="Save changes"
                onSubmit={(values) => update.mutate({ ...values, _id: item._id })}
                error={update.error?.message}
                loading={update.isPending}
            />
            {update.isSuccess && <Alert severity="success" sx={{ mt: 2 }}>Saved</Alert>}

            <Stack direction="row" spacing={2} sx={{ mt: 3, justifyContent: 'center' }}>
                <Button component={Link} to="/clothes">Back</Button>
                <Button color="error" variant="outlined" onClick={() => remove.mutate(item._id)}>
                    Delete item
                </Button>
            </Stack>
        </Container>
    );
};

export default ItemDetailsPage;