const mongoose = require("mongoose");
const URL = process.env.MONGODB_URI;
mongoose.set("strictQuery", false);
mongoose
  .connect(URL, { family: 4 })
  .then((result) => console.log("Connected to MongoDB"))
  .catch((error) => console.log("Error connecting to MongoDB", error.message));
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: 3,
    required: [true, "Name required"],
  },
  number: {
    type: String,
    validate: {
      validator: (v) => /^\d{2,3}-\d{6,}$/.test(v),
      message: (props) => {
        // console.log("ERROR PROPS:", props);
        return `${props.value} is not a valid phone number.`;
      },
      required: [true, "Phone number required"],
    },
  },
});
mongoose.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});
module.exports = mongoose.model("Person", personSchema);
