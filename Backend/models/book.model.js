import mongoose from "mongoose";

const bookSchema = mongoose.Schema({
    name: String,
    price: String,
    Category: String,
    Image: String,
    title: String,
});
const Book = mongoose.model("Book", bookSchema);

export default Book;