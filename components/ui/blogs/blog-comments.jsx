"use client"
import React, { useState } from 'react'
import { FaHeart } from "react-icons/fa";
import { IoChevronUpSharp } from "react-icons/io5";

const BlogComments = () => {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    {
      name: "Jane Doe",
      email: "info@gmail.com",
      text: "I really appreciate the insights and perspective shared in this article. It's definitely given me something to think about and has helped me see things from a different angle. Thank you for writing and sharing!",
      replies: [],
      showReplyInput: false,
      replyText: ''
    }
  ]);

  const [visibleCount, setVisibleCount] = useState(6);

  const handleAddComment = () => {
    if (comment.trim() !== '') {
      setComments(prev => [
        {
          name: "John Doe",
          email: "info@gmail.com",
          text: comment.trim(),
          replies: [],
          showReplyInput: false,
          replyText: ''
        },
        ...prev
      ]);
      setComment('');
    }
  };

  const handleToggleReplyInput = (index) => {
    setComments(prev =>
      prev.map((c, i) => i === index ? { ...c, showReplyInput: !c.showReplyInput } : c)
    );
  };

  // Handle Enter key to add reply
  const handleReplyKeyDown = (e, index) => {
    if (e.key === 'Enter') {
      setComments(prev =>
        prev.map((c, i) =>
          i === index && c.replyText.trim() !== ''
            ? {
                ...c,
                replies: [...c.replies, c.replyText.trim()],
                replyText: '',
                showReplyInput: false
              }
            : c
        )
      );
    }
  };

  // function to handle reply button click
  const handleReplyButtonClick = (index) => {
  setComments(prev =>
    prev.map((c, i) =>
      i === index && c.replyText.trim() !== ''
        ? {
            ...c,
            replies: [...c.replies, c.replyText.trim()],
            replyText: '',
            showReplyInput: false
          }
        : c
    )
  );
};


  const handleReplyInputChange = (e, index) => {
    const value = e.target.value;
    setComments(prev =>
      prev.map((c, i) => i === index ? { ...c, replyText: value } : c)
    );
  };

  return (
    <div className='w-full'>
      <div className='rounded-md border border-[#ccc] p-5 my-5 mx-5 md:mx-20'>
        <h2 className='text-xl font-semibold'>{comments.length.toLocaleString()} Comments</h2>

        {/* Add New Comment */}
        <div className='rounded-md border border-indigo-900 shadow-md p-5 my-5'>
          <p>John Doe</p>
          <p className="text-sm">info@gmail.com</p>
          <input
            type="text"
            value={comment}
            placeholder='Add Comment'
            className='text-lg text-gray-500 border-b border-[#ccc] outline-none w-full mt-3'
            onChange={(e) => setComment(e.target.value)}
          />
          <div className="w-full flex justify-end items-center mt-3">
            <button
              className="bg-[#022360] text-white px-8 py-3 rounded-xl cursor-pointer"
              onClick={handleAddComment}
            >
              Add Comment
            </button>
          </div>
        </div>

        {/* Comments List */}
        {comments.slice(0, visibleCount).map((com, index) => (
          <div key={index} className='mt-6'>
            <p className='font-semibold'>{com.name}</p>
            <p className='text-sm mb-2'>{com.email}</p>
            <p className='text-sm'>{com.text}</p>

            <span className='flex items-center gap-1 mt-3'>
              <FaHeart className='cursor-pointer text-red-500' />
              <nav
                className='flex items-center gap-2 cursor-pointer'
                onClick={() => handleToggleReplyInput(index)}
              >
                <p className='text-sm'>Add your reply</p>
                <IoChevronUpSharp className={`text-sm ${!com.showReplyInput ? 'rotate-180' : ''}`} />
              </nav>
            </span>

            {com.showReplyInput && (
              <div className='mt-3'>
                <div className="flex items-center justify-between">
                  <input
                  type="text"
                  value={com.replyText}
                  placeholder='Add Reply and press Enter'
                  className='text-lg text-gray-500 border-b border-[#ccc] outline-none w-full mt-3'
                  onChange={(e) => handleReplyInputChange(e, index)}
                  onKeyDown={(e) => handleReplyKeyDown(e, index)}
                />
                <button
                className="bg-[#022360] text-white px-8 py-3 rounded-xl cursor-pointer w-48"
                onClick={() => handleReplyButtonClick(index)}
              >
                Add Reply
              </button>
                </div>
              </div>
            )}

            {/* Render Replies */}
            {com.replies.length > 0 && (
              <div className='mt-3 space-y-2'>
                {com.replies.map((rep, idx) => (
                  <div key={idx} className=' text-gray-700 ml-8 mt-4'>
                    <p className='font-semibold'>John Doe</p>
                    <p>{rep}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Load More Button */}
        {comments.length > visibleCount && (
          <div className='mt-6 flex justify-center w-full bg-[#F1F2F3] rounded-md py-3 cursor-pointer'>
            <button
              className='text-indigo-900 font-semibold text-lg cursor-pointer'
              onClick={() => setVisibleCount(prev => prev + 6)}
            >
              Load more
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogComments;
