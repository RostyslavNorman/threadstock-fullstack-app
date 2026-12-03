import express from 'express';
import ClothingItem from './clothingItemModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// Get a user's ClothingItems (optionally filtered)
router.get('/', asyncHandler(async (req, res) => {
    const filter = { userId: req.user._id };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.status) filter.status = req.query.status;

    const items = await ClothingItem.find(filter);
    res.status(200).json(items);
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
router.put('/:id', async (req, res) => {
    if (req.body._id) delete req.body._id;
    const result = await ClothingItem.updateOne({
        _id: req.params.id,
        userId: req.user._id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code: 200, msg: 'ClothingItem Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find ClothingItem' });
    }
});

// delete ClothingItem
router.delete('/:id', async (req, res) => {
    const result = await ClothingItem.deleteOne({
        _id: req.params.id,
        userId: req.user._id,
    });
    if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find ClothingItem' });
    }
});


export default router;
