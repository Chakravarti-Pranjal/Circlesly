"use client";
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
  FaListUl,
} from "react-icons/fa";
import axios from "axios";


export default function SubmitQuestions() {
  const [title, setTitle] = useState("");
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const [textColor, setTextColor] = useState("#000000");
  const colorPickerRef = useRef(null);
  const [textSize, setTextSize] = useState('22');
  const [imageSize, setImageSize] = useState({ width: 200, height: 200 });
  const [imageUrl, setImageUrl] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [category, setCategory] = useState(["Categories", "DSA", "Python", "JavaScript", "Java", "C", "C++"]);

  // Editor Actions
  const handleEditorAction = (command, value = null) => {
    document.execCommand(command, false, value);
  };  

  const handleTextSizeChange = (size) => {
    if (!editorRef.current) return;

    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    let parent = range.commonAncestorContainer;

    if (!editorRef.current.contains(parent)) {
      return;
    }

    while (parent && parent !== editorRef.current) {
      if (
        parent.nodeType === 1 &&
        (parent.tagName === "P" || parent.tagName === "SPAN")
      ) {
        parent.style.fontSize = `${size}px`;

        // Ensure the selected value updates
        setTextSize(size);

        const childTags = parent.querySelectorAll("p, span");
        childTags.forEach((child) => {
          while (child.firstChild) {
            parent.appendChild(child.firstChild);
          }
          child.remove();
        });

        return;
      }
      parent = parent.parentNode;
    }

    const p = document.createElement("p");
    p.style.fontSize = `${size}px`;
    p.appendChild(range.extractContents());
    range.insertNode(p);

    // Ensure the select dropdown updates correctly
    setTextSize(size);
  };

  // Color Picker
  const handleColorChange = (e) => {
    const color = e.target.value;
    setTextColor(color);
    document.execCommand("foreColor", false, color);
  };

const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const uploadedImageUrl = e.target.result;
      setImageUrl(uploadedImageUrl);

      if (editorRef.current) {
        const tempImg = new window.Image(); // Use window.Image to avoid conflict
        tempImg.onload = () => {
          const naturalWidth = tempImg.naturalWidth;
          const naturalHeight = tempImg.naturalHeight;
          setImageSize({ width: naturalWidth, height: naturalHeight });

          // Parent wrapper to align both controls + image
          const parentWrapperDiv = document.createElement("div");
          parentWrapperDiv.className = "w-fit p-2 my-2 rounded-md ";
          parentWrapperDiv.style.display = "block";
          parentWrapperDiv.style.marginLeft = "0";

          // Inner wrapper
          const wrapperDiv = document.createElement("div");
          wrapperDiv.className = "relative flex flex-col items-start gap-2";

          // Controls
          const controlsDiv = document.createElement("div");
          controlsDiv.className = "flex items-center gap-2 bg-white p-1  ";

          // Width Input
          const widthInput = document.createElement("input");
          widthInput.type = "number";
          widthInput.value = naturalWidth;
          widthInput.className = "border border-gray-400 px-2 py-1 text-sm w-[60px] rounded outline-none";
          widthInput.oninput = (e) => {
            const newWidth = e.target.value;
            imgElement.style.width = `${newWidth}px`;
            setImageSize((prev) => ({ ...prev, width: Number(newWidth) }));
          };

          // Height Input
          const heightInput = document.createElement("input");
          heightInput.type = "number";
          heightInput.value = naturalHeight;
          heightInput.className = "border border-gray-400 px-2 py-1 text-sm w-[60px] rounded outline-none";
          heightInput.oninput = (e) => {
            const newHeight = e.target.value;
            imgElement.style.height = `${newHeight}px`;
            setImageSize((prev) => ({ ...prev, height: Number(newHeight) }));
          };

          // Remove Button
          const removeButton = document.createElement("button");
          removeButton.innerHTML = "❌";
          removeButton.className = "bg-red-500 text-white w-6 h-6 p-1 flex justify-center items-center rounded-full cursor-pointer";
          removeButton.onclick = () => {
            parentWrapperDiv.remove();
            setImageUrl(null);
            setUploadedImage(null);
          };

          // Alignment Button + Menu
          const alignButton = document.createElement("button");
          alignButton.innerHTML = "↔";
          alignButton.className = "bg-gray-300 rounded px-1 cursor-pointer text-black";

          const alignMenu = document.createElement("div");
          alignMenu.className = "absolute bg-white border rounded shadow-md p-2 hidden z-10";

          const createAlignOption = (label, value) => {
            const btn = document.createElement("button");
            btn.innerText = label;
            btn.className = "block px-2 py-1 text-sm cursor-pointer hover:bg-gray-200 w-full text-left";
            btn.onclick = () => {
              alignMenu.classList.add("hidden");
              if (value === "left") {
                parentWrapperDiv.style.marginLeft = "0";
                parentWrapperDiv.style.marginRight = "auto";
              } else if (value === "center") {
                parentWrapperDiv.style.marginLeft = "auto";
                parentWrapperDiv.style.marginRight = "auto";
              } else if (value === "right") {
                parentWrapperDiv.style.marginLeft = "auto";
                parentWrapperDiv.style.marginRight = "0";
              }
            };
            return btn;
          };

          alignMenu.appendChild(createAlignOption("Left", "left"));
          alignMenu.appendChild(createAlignOption("Center", "center"));
          alignMenu.appendChild(createAlignOption("Right", "right"));

          alignButton.onclick = () => {
            alignMenu.classList.toggle("hidden");
          };

          // Image element
          const imgElement = document.createElement("img");
          imgElement.src = uploadedImageUrl;
          imgElement.style.width = `${naturalWidth}px`;
          imgElement.style.height = `${naturalHeight}px`;
          imgElement.className = "rounded-md border block";

          setUploadedImage(imgElement);

          // Append
          controlsDiv.appendChild(widthInput);
          controlsDiv.appendChild(heightInput);
          controlsDiv.appendChild(alignButton);
          controlsDiv.appendChild(removeButton);

          wrapperDiv.appendChild(controlsDiv);
          wrapperDiv.appendChild(alignMenu);
          wrapperDiv.appendChild(imgElement);

          parentWrapperDiv.appendChild(wrapperDiv);
          editorRef.current.appendChild(parentWrapperDiv);
        };

        tempImg.src = uploadedImageUrl;
      }
    };
    reader.readAsDataURL(file);
    event.target.value = null;
  }
};

  // Function to handle code icon click
  const handleCodeIconClick = () => {
    const newId = Date.now();

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);

    // Create wrapper span to hold the textarea + remove button
    const span = document.createElement('span');
    span.setAttribute('data-id', newId);
    span.className = 'relative inline-block';

    // Create the textarea element
    const textarea = document.createElement('textarea');
    textarea.placeholder = 'Write your code here...';
    textarea.className =
      ' inline-block align-middle w-[900px] max-w-full p-1 my-1 bg-gray-100 border border-gray-300 rounded-md resize-none outline-none';
    textarea.rows = 4;

    // Create the remove (X) button
    const removeBtn = document.createElement('button');
    removeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="absolute top-1 -right-1 h-4 w-4 text-red-500 hover:text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>`;
    removeBtn.className = 'absolute top-1 right-1 z-10';
    removeBtn.onclick = () => {
      span.remove();
    };

    span.appendChild(textarea);
    span.appendChild(removeBtn);

    // Insert at cursor position
    range.deleteContents();
    range.insertNode(span);

    // Move the cursor after the inserted textarea
    range.setStartAfter(span);
    range.setEndAfter(span);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  // Function to add bullet points
  const addBulletPoint = () => {
   const editor = editorRef.current;
  if (!editor) return;

  editor.focus();

  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;

  const range = selection.getRangeAt(0);

  // Create <ul><li> structure
  const ul = document.createElement("ul");
  ul.style.listStyleType = "disc"; // Optional styling
  ul.style.paddingLeft = "20px"; // Optional indentation

  const li = document.createElement("li");
  li.innerHTML = ""; // Placeholder text
  ul.appendChild(li);

  // Insert the bullet list
  range.deleteContents();
  range.insertNode(ul);

  // Move cursor inside <li> after the text
  const newRange = document.createRange();
  newRange.selectNodeContents(li);
  newRange.collapse(false);

  selection.removeAllRanges();
  selection.addRange(newRange);
};
 
// function for saving the question
const handleSave = () => {
  alert('Question submitted successfully!')
}

// funtion for saving question in draft
const handleDraft = () => {
  alert('Question drafted successfully!')
}

  // Function to handle dropdown change
  const handleDropdownChange = async (value) => {
    setDropdownValue(value);
    setIsDropdownOpen(false);

    console.log("Selected Value:", value); // Print to console

    // try {
    //   const response = await axios.get(`/api/questions?sort=${value}`);
    //   console.log("Fetched Data:", response.data);
    //   setQuestions(response.data);
    // } catch (error) {
    //   console.error("Error fetching data:", error);
    // }
  };

  return (
    <div className="md:p-10 p-5 border border-gray-200 shadow-md rounded-md">
      <div className="space-y-4">
          <div>
            <label className="block text-[16px] text-gray-400 mb-2 font-inter font-semibold">
              Title
            </label>
            <input
              type="text"
              placeholder="Add Title"
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              className="w-full p-3 border border-[#cccc]  text-gray-500 outline-none text-[19px] font-inter"
            />
          </div>
         
           {/* Description Editor */}
        <div className="mt-3   relative">
          <div className="p-2 flex space-x-3  text-gray-600 rounded-md flex-wrap">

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
            <div className="relative">
              {/* Font size button */}
              <button
                onClick={()=> {
                  setShowInput((prev) => !prev);
                  setShowColorPicker(false);
                }}
                className="p-2 cursor-pointer mt-[2px] flex items-center hover:text-blue-500"
              >
                <FaFont />
              </button>

              {/* Font size selector */}
              {showInput && (
                <div className="absolute top-7 -right-10 bg-white p-1 shadow-md rounded-md" onBlur={()=>setShowInput(false)}>
                  <select
                    value={textSize}
                    onChange={(e) => handleTextSizeChange(e.target.value)}
                    className="border border-gray-300 py-1 pl-2 w-18 outline-none rounded-md"
                  >
                    {[
                      ...[2, 4, 6, 8, 10, 12],
                      ...Array.from({ length: 17 }, (_, i) => i + 16)
                    ].map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Button to toggle color picker */}
            <div className="relative flex items-center">
              <button
                className="p-2 cursor-pointer hover:text-blue-500"
                onClick={() => {
                  setShowColorPicker((prev) => !prev);
                  setShowInput(false);
                  if (colorPickerRef.current) {
                    colorPickerRef.current.click();
                  }
                }}
              >
                <FaHighlighter />
              </button>

              {/* Color Picker Input (conditionally visible) */}
              {showColorPicker && (
                <div className="absolute top-7 -right-10 bg-white  shadow-md rounded-md" onBlur={()=>setShowColorPicker(false)}>
                  <input
                    type="color"
                    ref={colorPickerRef}
                    value={textColor}
                    onChange={handleColorChange}
                    className="border border-gray-300 py-1 pl-2 w-24 outline-none rounded-md"
                  />
                </div>
              )}
            </div>

            {/* add bullet points */}
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={addBulletPoint}
            >
              <FaListUl />
            </button>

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
            
            {/* undo button */}
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={() => handleEditorAction("undo")}
            >
              <FaUndo />
            </button>
            {/* redo button */}
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={() => handleEditorAction("redo")}
            >
              <FaRedo />
            </button>

          </div>

          <label className=" font-inter mb-2 block font-semibold  text-gray-400 ">
            Add Question
          </label>

          <div className="border border-gray-300 ">
            <div
              ref={editorRef}
              contentEditable={true}
              className="w-full px-4 pt-3 editor-box min-h-[200px] max-h-[300px]  overflow-y-scroll  outline-none rounded-md resize-none overflow-hidden"
              suppressContentEditableWarning={true}
            ></div>
            
          </div>
        </div>
        </div>

        <div className="flex items-center mt-6 justify-between lg:justify-start lg:space-x-48">
              <div>
                <select className="outline-none">
                  {category.map((category, index) => (
                    <option key={index} value={category} onChange={(e) => setCategory(e.target.value)}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3">
                  <button onClick={handleSave}  className="cursor-pointer border border-indigo-900 bg-indigo-900 px-8 py-2 rounded-md text-white">Save</button>
                  <button onClick={handleDraft} className="cursor-pointer border border-indigo-900 px-8 py-2 text-indigo-900 rounded-md">Draft</button>
              </div>
        </div>
    </div>
  );
}
