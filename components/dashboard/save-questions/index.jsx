"use client";
import Image from "next/image";
import React, { useState, useRef } from "react";
import {
  FaBold,
  FaItalic,
  FaUnderline,
  FaStrikethrough,
  FaAlignLeft,
  FaAlignCenter,
  FaAlignRight,
  FaUndo,
  FaRedo,
  FaImage,
  FaCode,
  FaFont,
  FaHighlighter,
  FaTimes,
} from "react-icons/fa";

export default function SaveQuestions() {
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const [title, setTitle] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Select Category");
  const [imageUrl, setImageUrl] = useState("");
  const [textColor, setTextColor] = useState("#000000");
  const colorPickerRef = useRef(null);
  const categories = ["DSA", "Full Stack Development", "UI"];
  const [textSize, setTextSize] = useState("16px");
  const [imageSize, setImageSize] = useState({ width: 200, height: 200 });
  const [customSize, setCustomSize] = useState(false);
  const [showTextarea, setShowTextarea] = useState(false);
  const [code, setCode] = useState("");
  const textareaRef = useRef(null);

  // Editor Actions
  const handleEditorAction = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  // Increase Text Size
  const increaseTextSize = () => {
    let newSize = textSize < 7 ? textSize + 1 : 7; // Max size 7
    setTextSize(newSize);
    document.execCommand("fontSize", false, newSize);
  };

  // Decrease Text Size
  const decreaseTextSize = () => {
    let newSize = textSize > 1 ? textSize - 1 : 1; // Min size 1
    setTextSize(newSize);
    document.execCommand("fontSize", false, newSize);
  };

  // Color Picker
  const handleColorChange = (e) => {
    const color = e.target.value;
    setTextColor(color);
    document.execCommand("foreColor", false, color);
  };

  // Image Upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageUrl(reader.result);
      setCustomSize(true);
    };
    reader.readAsDataURL(file);
  };

  // Remove Image
  const removeImage = () => {
    setImageUrl(null);
    setCustomSize(false);
  };

  // Textarea
  const handleCodeIconClick = () => {
    setShowTextarea(!showTextarea);
  };

  const handleChange = (e) => {
    setCode(e.target.value);
    adjustHeight();
  };

  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"; // Reset height
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px"; // Set new height
    }
  };

  const handleAction = (action) => {
    console.log("Action: ", action);
    console.log("Title: ", title);
    console.log("Selected Category: ", selectedCategory);
    console.log("Image URL: ", imageUrl);
    console.log("Text Color: ", textColor);
    console.log("Text Size: ", textSize);
    console.log("Code: ", code);
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-md">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-md text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div className="mt-3  bg-black text-white relative">
        <div className="p-2 border-b flex space-x-3 bg-black text-white rounded-md flex-wrap">
          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={() => handleEditorAction("bold")}
          >
            <FaBold />
          </button>
          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={() => handleEditorAction("italic")}
          >
            <FaItalic />
          </button>
          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={() => handleEditorAction("underline")}
          >
            <FaUnderline />
          </button>

          <button
            className="cursor-pointer p-2 hover:text-blue-500"
            onClick={() => handleEditorAction("strikethrough")}
          >
            <FaStrikethrough />
          </button>

          {/* Decrease Text Size Button */}
          <button
            className="p-2 cursor-pointer flex items-center hover:text-blue-500"
            onClick={increaseTextSize}
          >
            <FaFont /> <p>+</p>
          </button>

          {/* Increase Text Size Button */}
          <button
            className="p-2 cursor-pointer flex items-center hover:text-blue-500"
            onClick={decreaseTextSize}
          >
            <FaFont /> <p>-</p>
          </button>

          <div className="relative items-center flex">
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={() => colorPickerRef.current.click()}
            >
              <FaHighlighter />
            </button>
            <input
              type="color"
              ref={colorPickerRef}
              value={textColor}
              onChange={handleColorChange}
              className="hidden absolute top-50 left-50"
            />
          </div>
          {/* Text Alignment */}
          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={() => handleEditorAction("justifyLeft")}
          >
            <FaAlignLeft />
          </button>
          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={() => handleEditorAction("justifyCenter")}
          >
            <FaAlignCenter />
          </button>
          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={() => handleEditorAction("justifyRight")}
          >
            <FaAlignRight />
          </button>

          {/* Image Upload */}
          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={() => fileInputRef.current.click()}
          >
            <FaImage />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />

          {/* Code Editor Toggle */}

          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={handleCodeIconClick}
          >
            <FaCode />
          </button>

          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={() => handleEditorAction("undo")}
          >
            <FaUndo />
          </button>
          <button
            className="p-2 cursor-pointer hover:text-blue-500"
            onClick={() => handleEditorAction("redo")}
          >
            <FaRedo />
          </button>
        </div>
        {imageUrl && (
          <div className="mt-4 relative ">
            {customSize && (
              <div className="mb-2 flex space-x-2 px-3  max-md:flex-col ">
                <input
                  type="number"
                  value={imageSize.width}
                  onChange={(e) =>
                    setImageSize({ ...imageSize, width: e.target.value })
                  }
                  placeholder="Width"
                  className="border px-2 border-[#ccc] outline-none  py-1 max-md:mb-2 rounded"
                />
                <input
                  type="number"
                  value={imageSize.height}
                  onChange={(e) =>
                    setImageSize({ ...imageSize, height: e.target.value })
                  }
                  placeholder="Height"
                  className="border border-[#ccc] outline-none px-2 py-1 max-md:mb-2  rounded"
                />
                <button
                  onClick={removeImage}
                  className=" bg-red-500 cursor-pointer w-[30px] h-[30px] flex justify-center items-center text-white  rounded-full"
                >
                  <FaTimes />
                </button>
              </div>
            )}
            <div className="px-3">
              <img
                src={imageUrl}
                alt="Uploaded"
                width={imageSize.width}
                height={imageSize.height}
                className="border rounded-md"
                style={{
                  width: `${imageSize.width}px`,
                  height: `${imageSize.height}px`,
                }}
              />
            </div>
          </div>
        )}
        <label className=" font-inter font-semibold px-5 text-white pt-3">
          Add Question
        </label>

        <div
          ref={editorRef}
          contentEditable
          className="w-full px-4 py-3 min-h-[120px] text-white focus:outline-none"
        ></div>

        {showTextarea && (
          <textarea
            ref={textareaRef}
            value={code}
            onChange={handleChange}
            className="w-full mt-3 px-3 py-2 border border-gray-300 outline-none resize-none overflow-hidden"
            placeholder="Write your code here..."
          />
        )}
      </div>
      <div className="flex md:justify-between md:items-center max-md:flex-col mt-4">
        {/* Category Dropdown */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-3 w-full md:w-[250px] cursor-pointer border-gray-300 border rounded-md focus:outline-none"
        >
          <option disabled>Select Category</option>
          {categories.map((category, index) => (
            <option key={index} value={category} className="cursor-pointer">
              {category}
            </option>
          ))}
        </select>

        {/* Save & Draft Buttons */}
        <div className="flex items-center gap-3 mt-5">
          <button
            onClick={() => handleAction("Save")}
            className="bg-[#13005A] text-white cursor-pointer px-6 py-3 rounded-md font-medium"
          >
            Save
          </button>
          <button
            onClick={() => handleAction("Draft")}
            className="border border-gray-400 cursor-pointer text-gray-700 px-6 py-3 rounded-md font-medium"
          >
            Draft
          </button>
        </div>
      </div>
    </div>
  );
}
