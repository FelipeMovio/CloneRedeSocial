import {
  faComment,
  faEllipsisH,
  faHeart,
  faRetweet,
  faUpload,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";

function Tweet({ tweet }) {
  const [like, setLike] = useState(0);
  const [retweet, setRetweet] = useState(0);
  const [comment, setComment] = useState(0);

  return (
    <div className="border-b border-gray-800 p-4 hover:bg-gray-800 transition duration-200">
      <div className="flex space-x-3">
        <img src={tweet.avatar} className="rounded-full w-12 h-12" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-bold">{tweet.name}</span>
              <span className="text-gray-500 ml-2">@{tweet.username}</span>
              <span className="text-gray-500 ml-2">{tweet.time}</span>
            </div>
            <FontAwesomeIcon
              icon={faEllipsisH}
              className="text-gray-500 cursor-pointer"
            />
          </div>
          <p className="mt-2">{tweet.content}</p>
          {tweet.image ? (
            <img
              src={tweet.image}
              className="mt-3 rounded-2xl max-w-full h-auto"
            />
          ) : (
            ""
          )}
          <div className="flex justify-between mt-4 text-gray-500">
            <div className="flex items-center cursor-pointer hover:text-blue-400">
              <FontAwesomeIcon
                icon={faComment}
                onClick={() => setComment(comment + 1)}
              />
              <span className="ml-2">{comment}</span>
            </div>
            <div className="flex items-center cursor-pointer hover:text-red-400">
              <FontAwesomeIcon
                icon={faHeart}
                onClick={() => setLike(like + 1)}
              />
              <span className="ml-2">{like}</span>
            </div>
            <div className="flex items-center cursor-pointer hover:text-green-400">
              <FontAwesomeIcon
                icon={faRetweet}
                onClick={() => setRetweet(retweet + 1)}
              />
              <span className="ml-2">{retweet}</span>
            </div>
            <div className="flex items-center cursor-pointer hover:text-blue-400">
              <FontAwesomeIcon icon={faUpload} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tweet;
