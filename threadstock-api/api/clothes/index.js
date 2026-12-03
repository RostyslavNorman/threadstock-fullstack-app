import express from 'express';
import ClothingItem from './clothingItemModel';
import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';
import User from '../users/userModel';
const router = express.Router(); // eslint-disable-line

// Get a user's ClothingItems (optionally filtered)
router.get('/', asyncHandler(async (req, res) => {
    const filter = { userId: req.user._id };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.status) filter.status = req.query.status;

    const items = await ClothingItem.find(filter);
    res.status(200).json(items);
}));
// Get the user's favourites
router.get('/list', asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).populate('favourites');
    res.status(200).json(user.favourites);
}));

// Add an item to the user's favourites
router.post('/list', asyncHandler(async (req, res) => {
    const { itemId } = req.body;
    if (!mongoose.isValidObjectId(itemId)) {
        return res.status(400).json({ code: 400, msg: 'A valid itemId is required' });
    }
    const item = await ClothingItem.findOne({ _id: itemId, userId: req.user._id });
    if (!item) {
        return res.status(404).json({ code: 404, msg: 'Unable to find ClothingItem' });
    }
    await User.updateOne({ _id: req.user._id }, { $addToSet: { favourites: item._id } });
    res.status(201).json({ code: 201, msg: 'Added to favourites' });
}));
// Replace the user's favourites
router.put('/list', asyncHandler(async (req, res) => {
    const { itemIds } = req.body;
    if (!Array.isArray(itemIds) || !itemIds.every(id => mongoose.isValidObjectId(id))) {
        return res.status(400).json({ code: 400, msg: 'itemIds must be an array of valid ids' });
    }
    // Keep only ids that belong to this user
    const owned = await ClothingItem.find({ _id: { $in: itemIds }, userId: req.user._id });
    await User.updateOne(
        { _id: req.user._id },
        { favourites: owned.map(item => item._id) }
    );
    res.status(200).json({ code: 200, msg: 'Favourites updated' });
}));

// delete ClothingItem
// Remove one item from the user's favourites
router.delete('/list/:id', asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ code: 400, msg: 'A valid id is required' });
    }
    await User.updateOne(
        { _id: req.user._id },
        { $pull: { favourites: req.params.id } }
    );
    res.status(204).json();
}));
// Get one ClothingItem by id
router.get('/:id', asyncHandler(async (req, res) => {
    const item = await ClothingItem.findOne({ _id: req.params.id, userId: req.user._id });
    if (!item) {
        return res.status(404).json({ code: 404, msg: 'Unable to find ClothingItem' });
    }
    res.status(200).json(item);
}));



// create a ClothingItem
router.post('/', asyncHandler(async (req, res) => {
    const newClothingItem = req.body;
    newClothingItem.userId = req.user._id;
    const clothingItem = await ClothingItem(newClothingItem).save();
    res.status(201).json(clothingItem);
}));


// Update ClothingItem
router.put('/:id', asyncHandler(async (req, res) => {
    const item = await ClothingItem.findOne({ _id: req.params.id, userId: req.user._id });
    if (!item) {
        return res.status(404).json({ code: 404, msg: 'Unable to find ClothingItem' });
    }
    delete req.body._id;
    delete req.body.userId;
    item.set(req.body);
    await item.save();
    res.status(200).json(item);
}));
// delete ClothingItem
router.delete('/:id', asyncHandler(async (req, res) => {
    const result = await ClothingItem.deleteOne({
        _id: req.params.id,
        userId: req.user._id,
    });
    if (result.deletedCount) {
        await User.updateOne({ _id: req.user._id }, { $pull: { favourites: req.params.id } });
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find ClothingItem' });
    }
}));


export default router;
