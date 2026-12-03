import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Container, Grid, Typography, TextField, MenuItem, CircularProgress, Alert, Divider, Box, Snackbar } from '@mui/material';
import ClothingCard from '../components/ClothingCard';
import ClothingForm from '../components/ClothingForm';
import { getClothes, addItem, deleteItem } from '../api/threadstock-api';
import { CATEGORIES } from '../constants';
import { useContext } from 'react';
import { useLocation } from 'react-router';
import { FavouritesContext } from '../contexts/favouritesContext';
const ClothesPage = () => {
  const queryClient = useQueryClient();
  const [category, setCategory] = useState('');
  const [formKey, setFormKey] = useState(0); // changing the key resets the form
  const location = useLocation();
  const [deleted, setDeleted] = useState(!!location.state?.deleted); // also set when deleted from the details page
  const { isFavourite, toggleFavourite } = useContext(FavouritesContext);
  const { data: items, isPending, isError, error } = useQuery({
    queryKey: ['clothes', category],
    queryFn: () => getClothes(category),
  });

  const add = useMutation({
    mutationFn: addItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clothes'] });
      setFormKey(k => k + 1);
    },
  });

  const remove = useMutation({
    mutationFn: deleteItem,
    onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['clothes'] });
    queryClient.invalidateQueries({ queryKey: ['favourites'] });
    setDeleted(true);
},
  });

  return (
    <Container maxWidth="md">
      <Typography variant="h4" align="center" sx={{ mb: 2 }}>My clothes</Typography>

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
        <TextField
          select
          label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          sx={{ minWidth: 220 }}
          slotProps={{
            inputLabel: { shrink: true },
            select: { displayEmpty: true },
          }}
        >
          <MenuItem value="">All</MenuItem>
          {CATEGORIES.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
      </Box>

      {isPending && <CircularProgress />}
      {isError && <Alert severity="error">{error.message}</Alert>}
      {items && items.length === 0 && <Typography align="center">No items yet.</Typography>}

      <Grid container spacing={3} justifyContent="center">
        {items?.map(item => (
          <ClothingCard
            key={item._id}
            item={item}
            favourite={isFavourite(item._id)}
            onToggleFavourite={toggleFavourite}
            onDelete={(id) => remove.mutate(id)}
          />
        ))}
      </Grid>

      <Divider sx={{ my: 6 }} />
      <Typography variant="h5" align="center" sx={{ mb: 2 }}>Add an item</Typography>
      <ClothingForm
        key={formKey}
        submitLabel="Add item"
        onSubmit={(values) => add.mutate(values)}
        error={add.error?.message}
        loading={add.isPending}
      />

      <Snackbar
        open={deleted}
        autoHideDuration={3000}
        onClose={() => setDeleted(false)}
        message="Item deleted"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Container>
  );
};

export default ClothesPage;