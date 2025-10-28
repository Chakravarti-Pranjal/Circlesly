"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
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
  FaListUl,
} from "react-icons/fa";

export default function SolveQuestions({ question, index }) {
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const [imageUrl, setImageUrl] = useState("");
  const [textColor, setTextColor] = useState("#000000");
  const colorPickerRef = useRef(null);
  const categories = ["DSA", "Full Stack Development", "UI"];
  const [textSize, setTextSize] = useState("16px");
  const [imageSize, setImageSize] = useState({ width: 200, height: 200 });
  const [code, setCode] = useState("");
  const textareaRef = useRef(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  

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

  const handleChange = (e) => {
    setCode(e.target.value);
    adjustHeight();
  };

  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <h3 className="font-semibold text-lg md:text-[20px] font-inter">
          {index + 1}. {question.title}
        </h3>
        <span className="text-sm md:text-[16px] font-inter text-gray-500">
          {question.hasEditor ? "Submit Date:" : "Receive Date:"}{" "}
          {question.date}
        </span>
      </div>

      <p className="text-gray-600 text-sm md:text-[18px] mt-2">
        {question.description}
      </p>

      <p className="mt-2 text-sm">
        <span className="font-semibold font-inter text-[#022360]">
          Category:
        </span>{" "}
        <span className="font-semibold font-inter text-[#022360]">
          {question.category}
        </span>
      </p>

      <div>
        <Image
          src={question.image}
          width={109}
          height={104}
          alt="bg"
          className="rounded-md"
        />
      </div>

      <div className="mt-3   text-[#022360] relative">
        <div className="p-2 flex space-x-3 bg-gray-200   flex-wrap">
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
        

        <div className="border border-gray-300 ">
            <div
              ref={editorRef}
              contentEditable={true}
              className="w-full px-4 pt-3 editor-box min-h-[200px] max-h-[300px]  overflow-y-scroll  outline-none rounded-md resize-none overflow-hidden"
              suppressContentEditableWarning={true}
            ></div>
            
          </div>
      </div>
      <div className="mt-3 flex justify-end">
        <button className="bg-indigo-900 cursor-pointer text-white px-4 py-2 rounded-md shadow-md hover:bg-indigo-800">
          Submit Question
        </button>
      </div>
    </div>
  );
}
