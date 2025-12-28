import React, { useState } from "react";

const AddProduct = () => {
  const [productData, setProductData] = useState({
    name: "",
    price: "",
    image: null,
    description: "",
  });
  const [previewImage, setPreviewImage] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [imageURL, setImageURL] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setProductData({ ...productData, [e.target.name]: e.target.value });
  };

  // Handle file select (drag or click)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setProductData({ ...productData, image: file });
      setPreviewImage(URL.createObjectURL(file));
      setImageURL(""); // Clear URL if file selected
    }
  };

  // Drag & Drop Handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };
  const handleDragLeave = () => setDragActive(false);
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setProductData({ ...productData, image: file });
      setPreviewImage(URL.createObjectURL(file));
      setImageURL("");
    }
  };

  // Handle URL input change
  const handleURLChange = (e) => {
    const url = e.target.value;
    setImageURL(url);
    setPreviewImage(url);
    setProductData({ ...productData, image: null });
  };

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Product Added:", productData, "Image URL:", imageURL);
    alert("Check console for product data!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-white flex items-center justify-center px-4 py-10">

      {/* Card */}
      <div className="max-w-2xl w-full backdrop-blur-xl bg-white/70 shadow-2xl border border-white/30 rounded-3xl p-10">

        {/* Title */}
        <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-3 tracking-tight">
          Add New Product
        </h2>
        <p className="text-center text-gray-500 mb-8">
          Fill in the details to add a new item to your store.
        </p>

        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>

          {/* Product Name */}
          <div>
            <label className="block font-semibold text-gray-700 mb-1">🛍️ Product Name</label>
            <input
              type="text"
              name="name"
              value={productData.name}
              onChange={handleChange}
              placeholder="e.g. Stylish Sneakers"
              className="w-full px-5 py-3 rounded-xl border border-gray-300 bg-white focus:ring-4 focus:ring-black/20 shadow-sm"
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block font-semibold text-gray-700 mb-1">💰 Price (₹)</label>
            <input
              type="number"
              name="price"
              value={productData.price}
              onChange={handleChange}
              placeholder="e.g. 1499"
              className="w-full px-5 py-3 rounded-xl border border-gray-300 bg-white focus:ring-4 focus:ring-black/20 shadow-sm"
              required
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block font-semibold text-gray-700 mb-2">🖼️ Product Image</label>

            {/* Drag & Drop Box */}
            <div
              className={`w-full p-6 border-2 border-dashed rounded-2xl cursor-pointer transition 
                ${dragActive ? "border-yellow-500 bg-yellow-50" : "border-gray-300 bg-white/60"}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => document.getElementById("file-input").click()}
            >
              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-full h-52 object-contain rounded-xl"
                />
              ) : (
                <div className="text-center">
                  <p className="text-gray-600 font-medium">Drag & Drop Image Here</p>
                  <p className="text-gray-400 text-sm">or click to browse</p>
                </div>
              )}
            </div>

            {/* Hidden File Input */}
            <input
              type="file"
              id="file-input"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* OR Image URL Input */}
            <input
              type="text"
              value={imageURL}
              onChange={handleURLChange}
              placeholder="Or paste image URL here..."
              className="mt-3 w-full px-5 py-3 rounded-xl border border-gray-300 bg-white focus:ring-4 focus:ring-black/20 shadow-sm"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold text-gray-700 mb-1">✏️ Description</label>
            <textarea
              name="description"
              value={productData.description}
              onChange={handleChange}
              placeholder="Write about the product..."
              rows="4"
              className="w-full px-5 py-3 rounded-xl border border-gray-300 bg-white focus:ring-4 focus:ring-black/20 shadow-sm"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 mt-2 rounded-xl bg-black text-white text-lg font-semibold shadow-lg hover:bg-gray-900 transition-all active:scale-95"
          >
            Upload Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
