import { IoMdBook } from "react-icons/io";
import { FaCircle } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const ResumePage = () => {
  return (
    <div className="resume mt-5 ml-4 sm:mt-10 sm:ml-8 flex flex-col gap-2 sm:gap-4 overflow-hidden">
      <div className="flex justify-between items-center pr-4 sm:pr-10">
        <h1 className="text-gray-100 text-xl sm:text-3xl font-semibold">
          Resume
          <span className="block w-8 sm:w-10 h-1 sm:h-1.5 bg-yellow-500 rounded mt-4"></span>
        </h1>
        <NavLink
          to="https://drive.google.com/file/d/1PMkpVPvG7Zq_k-0nGn53tMcwMTCK0SZA/view?usp=sharing"
          className="border-2 border-gray-800 text-white bg-yellow-500 hover:bg-yellow-400 py-2 px-4 sm:py-2.5 sm:px-6 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-300"
        >
          Access Resume on Drive
        </NavLink>
      </div>
      {/* Resume-details */}
      <div className="relative resume-details pt-5 overflow-y-auto h-[calc(100vh-250px)] hide-scrollbar scroll-smooth pb-20">
        {/* Experience */}
        <div className="experience mt-10">
          <div className="flex gap-5 items-center mb-8">
            <div className="border-t-2 border-l-2 border-gray-700 p-3 rounded-xl bg-neutral-800 shadow-sm">
              <IoMdBook className="fill-yellow-400 text-xl sm:text-2xl" />
            </div>
            <h2 className="text-xl sm:text-2xl text-gray-100 font-semibold">
              Experience
            </h2>
          </div>

          <div className="timeline-list ml-6 border-l-2 border-gray-700">
            {/* Udayam AI Labs - Full Stack */}
            <div className="timeline-item relative pb-10 pl-8">
              <div className="absolute -left-[9px] top-0 border-2 border-gray-700 p-1 rounded-full bg-neutral-800">
                <FaCircle className="fill-yellow-400 text-[8px]" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-sm sm:text-base text-gray-100 font-semibold">
                  Full Stack Developer - Udayam AI Labs (Remote)
                </h3>
                <span className="text-yellow-500/80 text-xs sm:text-sm font-medium">
                  Sep 2025 -- Present
                </span>
                <ul className="list-disc ml-4 flex flex-col gap-1.5 text-gray-300 text-xs sm:text-base leading-relaxed">
                  <li>
                    Developed role-based dashboards using Next.js and Supabase
                    with RBAC for 2+ user roles, improving Lighthouse
                    performance score from 65 to 90+.
                  </li>
                  <li>
                    Designed and integrated 10+ RESTful API endpoints to manage
                    user workflows, reducing average data fetch time by ~30%.
                  </li>
                </ul>
              </div>
            </div>

            {/* Udayam AI Labs - Web Developer */}
            <div className="timeline-item relative pb-10 pl-8">
              <div className="absolute -left-[9px] top-0 border-2 border-gray-700 p-1 rounded-full bg-neutral-800">
                <FaCircle className="fill-yellow-400 text-[8px]" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-sm sm:text-base text-gray-100 font-semibold">
                  Web Developer Intern - Udayam AI Labs (Remote)
                </h3>
                <span className="text-yellow-500/80 text-xs sm:text-sm font-medium">
                  Aug 2025 -- Sep 2025
                </span>
                <ul className="list-disc ml-4 flex flex-col gap-1.5 text-gray-300 text-xs sm:text-base leading-relaxed">
                  <li>
                    Revamped company website UI/UX, achieving a ~40% improvement
                    in page load speed and raising mobile usability score to 95+.
                  </li>
                  <li>
                    Implemented mobile-first responsive design using Tailwind
                    CSS, ensuring a consistent experience across 5+ screen sizes.
                  </li>
                  <li>
                    Reduced frontend bundle size by ~25% through code splitting
                    and removal of unused dependencies.
                  </li>
                </ul>
              </div>
            </div>

            {/* TechNova Solutions */}
            <div className="timeline-item relative pb-10 pl-8">
              <div className="absolute -left-[9px] top-0 border-2 border-gray-700 p-1 rounded-full bg-neutral-800">
                <FaCircle className="fill-yellow-400 text-[8px]" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-sm sm:text-base text-gray-100 font-semibold">
                  Frontend Developer Intern - TechNova Solutions (Remote)
                </h3>
                <span className="text-yellow-500/80 text-xs sm:text-sm font-medium">
                  Jan 2025 -- Jun 2025
                </span>
                <ul className="list-disc ml-4 flex flex-col gap-1.5 text-gray-300 text-xs sm:text-base leading-relaxed">
                  <li>
                    Built a library of 15+ reusable React and Tailwind CSS
                    components, reducing feature development time by ~30%.
                  </li>
                  <li>
                    Optimized component rendering using React.memo and lazy
                    loading, cutting unnecessary re-renders by ~40%.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="education mt-10">
          <div className="flex gap-5 items-center mb-8">
            <div className="border-t-2 border-l-2 border-gray-700 p-3 rounded-xl bg-neutral-800 shadow-sm">
              <IoMdBook className="fill-yellow-400 text-xl sm:text-2xl" />
            </div>
            <h2 className="text-xl sm:text-2xl text-gray-100 font-semibold">
              Education
            </h2>
          </div>

          <div className="timeline-list ml-6 border-l-2 border-gray-700">
            {/* Bachelor */}
            <div className="timeline-item relative pb-10 pl-8">
              <div className="absolute -left-[9px] top-0 border-2 border-gray-700 p-1 rounded-full bg-neutral-800">
                <FaCircle className="fill-yellow-400 text-[8px]" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-sm sm:text-base text-gray-100 font-semibold">
                  Mumbai University
                </h3>
                <span className="text-gray-300 text-xs sm:text-base">
                  Bachelor of Science in Information Technology (Bsc IT)
                </span>
                <span className="text-xs sm:text-base text-gray-300">
                  <b className="text-yellow-500">8.03</b>&nbsp;&nbsp;CGPA
                </span>
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
};

export default ResumePage;
