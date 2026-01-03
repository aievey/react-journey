import { TfiGithub } from "react-icons/tfi";
import { BsLinkedin } from "react-icons/bs";
import { SiMinutemailer } from "react-icons/si";
import { GoHeartFill } from "react-icons/go";
import { BsBookmarkCheckFill } from "react-icons/bs";
import Link from "next/link";
const Handle = () => {
  return (
    <Link
      href="mailto:amitabh283verma@gmail.com"
      className="hover:text-white text-2xl transition"
    >
      <SiMinutemailer />
    </Link>
  );
};

const Footer = () => {
  return (
    <footer className="bg-purple-900 text-purple-50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2 flex">
              <BsBookmarkCheckFill className="mt-1 mr-2 text-lime-500" />
              Learning
            </h3>

            <p>Building digital experiences one project at a time.</p>
          </div>

          <div className="flex gap-6 mb-6 md:mb-0">
            <Handle />
            <Handle />
            <Handle />
          </div>

          <div className="text-center md:text-right">
            <p>
              © {new Date().getFullYear()} My Projects Portfolio. All rights
              reserved.
            </p>
            <p className="text-sm mt-1 flex justify-center">
              Made with
              <GoHeartFill className="text-red-500  m-1" />
              by <span className="text-purple-500 ml-1 font-bold">aievey</span>!
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
