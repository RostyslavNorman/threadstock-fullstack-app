import { useState } from 'react';
import { Stack, TextField, MenuItem, Button, Alert } from '@mui/material';
import { CATEGORIES, CONDITIONS, STATUSES, SIZE_HINTS } from '../constants';

const EMPTY = {
    name: '', brand: '', size: '', category: 'tops',
    condition: 'good', status: 'in stock', imageUrl: ''
};

const ClothingForm = ({ initialValues, onSubmit, submitLabel = 'Save', error, loading }) => {
    const [form, setForm] = useState({ ...EMPTY, ...initialValues });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <Stack component="form" spacing={2} onSubmit={handleSubmit} sx={{ maxWidth: 420, mx: 'auto' }}>
            <TextField required name="name" label="Name" value={form.name} onChange={handleChange} />
            <TextField name="brand" label="Brand" value={form.brand} onChange={handleChange} />
            <TextField select name="category" label="Category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </TextField>
            <TextField
                required
                name="size"
                label="Size"
                value={form.size}
                onChange={handleChange}
                helperText={SIZE_HINTS[form.category]}
            />
            <TextField select name="condition" label="Condition" value={form.condition} onChange={handleChange}>
                {CONDITIONS.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </TextField>
            <TextField select name="status" label="Status" value={form.status} onChange={handleChange}>
                {STATUSES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </TextField>
            <TextField name="imageUrl" label="Image URL (optional)" value={form.imageUrl} onChange={handleChange} />
            {error && <Alert severity="error">{error}</Alert>}
            <Button type="submit" variant="contained" disabled={loading}>
                {submitLabel}
            </Button>
        </Stack>
    );
};

export default ClothingForm;