import mongoose from "mongoose";

const LoadSchema = new mongoose.Schema({
  load_id: { type: Number, required: true, unique: true },
  trip_id: { type: Number, required: true, unique: true },
  vehicle_number: { type: String, required: true },
  vehicle_type: { type: String, required: true },
  transporter_name: { type: String, required: true },
  dispatch_point: { type: String, required: true },
  customer_name: { type: String, required: true },
  distribution_channel: { type: String, required: true },
  material_type: { type: String, required: true },
  material_quantity: { type: Number, required: true },
  shipment_cost: { type: Number, required: true },
  freight_cost: { type: Number, required: true },
  dispatch_date: { type: Date, required: true },
  delivery_date: { type: Date, required: true },
});

const Load = mongoose.model("Load", LoadSchema);

export default Load;
