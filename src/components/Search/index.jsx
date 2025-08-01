import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Search() {
  return (
    <div>
      <div className="sticky top-0 pt-2">
        <div className="relative">
          <FontAwesomeIcon
            icon={faSearch}
            className=" absolute top-3 left-3 text-gray-500"
          />
          <input
            placeholder="Search"
            className="w-full bg-gray-800 rounded-full outline-none py-2 pl-10 pr-4"
          />
        </div>
        <div className="bg-gray-800 rounded-xl mt-4 p-4">
          <h2 className="font-bold text-xl mb-4">Subscribe to Premium</h2>
          <p className="text-gray-500 mb-4">
            Subscribe to unlock new features and if eligible, receive a share of
            ads revenue.
          </p>
          <button className="bg-blue-400 text-white font-bold px-4 py-2 rounded-full hover:bg-blue-600 transition duration-200 cursor-pointer">
            Subriscribe
          </button>
        </div>
      </div>
    </div>
  );
}

export default Search;
