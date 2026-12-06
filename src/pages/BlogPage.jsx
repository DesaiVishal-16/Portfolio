import BlogCard from "../components/BlogCard";
import react19Img from "../assets/react-19-internals.png";
import reactDomImg from "../assets/react-dom-internals.png";

const blogs = [
  {
    BlogImg: react19Img,
    BlogTitle: "React 19 Internals",
    BlogDes:
      "From JSX and Babel to React Elements — how the JSX you write becomes plain JavaScript objects, and what $$typeof really means.",
    BlogDate: "Mar 25, 2026",
    BlogLink: "https://medium.com/@vishalxapp/react-19-internals-9729b69d4f5c",
  },
  {
    BlogImg: reactDomImg,
    BlogTitle: "React DOM Internals",
    BlogDes:
      "A deep dive into Fiber, the render phase (beginWork & completeWork), and the commit phase that puts pixels on the screen.",
    BlogDate: "Apr 18, 2026",
    BlogLink: "https://medium.com/@vishalxapp/react-dom-internals-d77e13cffa64",
  },
];

const BlogPage = () => {
  return (
    <div className="blog sm:px-8 sm:py-10 px-4 py-5 flex flex-col gap-4 overflow-hidden">
      <h1 className="text-gray-100  text-xl sm:text-3xl font-semibold">
        Blog
        <span className="block w-6 sm:w-10 h-1 sm:h-1.5 bg-yellow-500 rounded mt-4"></span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start mt-5 max-w-4xl">
        {blogs.map((blog) => (
          <BlogCard key={blog.BlogLink} {...blog} />
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
