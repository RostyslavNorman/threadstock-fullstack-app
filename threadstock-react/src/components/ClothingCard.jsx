import { Link } from 'react-router';
import {
    Card, CardMedia, CardContent, CardActions, Typography, Chip, Button, IconButton, Grid, Box
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DeleteIcon from '@mui/icons-material/Delete';

const STATUS_COLOURS = { "in stock": "success", listed: "warning", sold: "default" };

const ClothingCard = ({ item, favourite, onToggleFavourite, onDelete }) => {
    return (
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {item.imageUrl && (
                    <CardMedia component="img" height="180" image={item.imageUrl} alt={item.name} />
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6">{item.name}</Typography>
                    <Typography color="text.secondary">{item.brand || 'No brand'}</Typography>
                    <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
                        <Chip size="small" label={`Size ${item.size}`} />
                        <Chip size="small" label={item.category} />
                        <Chip size="small" label={item.condition} variant="outlined" />
                        <Chip size="small" label={item.status} color={STATUS_COLOURS[item.status]} />
                    </Box>
                </CardContent>
                <CardActions sx={{ justifyContent: 'space-between' }}>
                    <Button size="small" component={Link} to={`/clothes/${item._id}`}>
                        Details
                    </Button>
                    <Box>
                        {onToggleFavourite && (
                            <IconButton onClick={() => onToggleFavourite(item._id)} color="error">
                                {favourite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                            </IconButton>
                        )}
                        {onDelete && (
                            <IconButton onClick={() => onDelete(item._id)}>
                                <DeleteIcon />
                            </IconButton>
                        )}
                    </Box>
                </CardActions>
            </Card>
        </Grid>
    );
};

export default ClothingCard;