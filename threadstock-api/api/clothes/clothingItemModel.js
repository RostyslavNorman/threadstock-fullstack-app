import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const ClothingItemSchema = new Schema({
  name: { type: String, required: true },
  brand: String,
  size: {type:String, required:true},
  status: { type: String, enum: ["in stock", "listed", "sold"], default: "in stock" },
  category: { type: String, enum: ["tops", "bottoms", "outerwear", "footwear", "accessories"], required: true },
  condition: { type: String, enum: ["excellent", "good", "satisfactory", "well-worn"], required: true },
  created_at: Date,
  updated_at: Date,
  imageUrl: String,
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },

});

const LETTER_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const sizeValidator = function (size) {
  switch (this.category) {
    case "tops":
    case "outerwear":
      return LETTER_SIZES.includes(size.toUpperCase());

    case "footwear": {
      const eu = Number(size);
      return Number.isInteger(eu) && eu >= 35 && eu <= 50;
    }

    case "bottoms": {
      const eu = Number(size);
      return Number.isInteger(eu) && eu >= 26 && eu <= 40;
    }
    case "accessories":
      return true; // any size, e.g. "one size"

    default:
      return false;
  }
};
ClothingItemSchema.path("size").validate(sizeValidator, "Size is not valid for this category");


export default mongoose.model('ClothingItem', ClothingItemSchema);
