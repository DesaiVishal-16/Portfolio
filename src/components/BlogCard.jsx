import PropTypes from "prop-types";

const BlogCard = ({ BlogImg, BlogTitle, BlogDes, BlogDate, BlogLink }) => {
  return (
    <div className="shadow-lg shadow-black w-full rounded-xl overflow-hidden bg-gray-800/20 border border-gray-700/40 transition-transform duration-300 hover:-translate-y-1">
      <a
        href={BlogLink}
        target="_blank"
        rel="noopener noreferrer"
        className="z-5 border-none rounded-lg block"
      >
        <img
          src={BlogImg}
          alt={BlogTitle}
          className="w-full h-40 sm:h-52 object-cover rounded-xl"
        />

        <div className="flex flex-col gap-3 px-4 py-3 z-10">
          <span className="text-gray-400 text-xs sm:text-sm">
            &nbsp;&nbsp;{BlogDate}
          </span>
          <h1 className="text-gray-100 text-xs sm:text-lg">
            &nbsp;&nbsp;{BlogTitle}
          </h1>
          <span className="text-gray-300 text-xs sm:text-sm">
            &nbsp;&nbsp;
            {BlogDes}
          </span>
        </div>
      </a>
    </div>
  );
};
BlogCard.propTypes = {
  BlogImg: PropTypes.string.isRequired,
  BlogTitle: PropTypes.string.isRequired,
  BlogDes: PropTypes.string.isRequired,
  BlogDate: PropTypes.string.isRequired,
  BlogLink: PropTypes.string.isRequired,
};
export default BlogCard;
