import React from "react";

const Header = () => {
  const navLinks = [
    { text: "Product" },
    { text: "Features" },
    { text: "Pricing" },
    { text: "Resources" },
    { text: "Company" },
  ];

  const companyLogos = [
    { src: "https://www.pngmart.com/files/23/Nvidia-Logo-PNG-Image.png" },
    { src: "https://www.pngmart.com/files/23/Intel-Logo-PNG-HD-Isolated.png" },
    {
      src: "https://www.pngmart.com/files/16/official-Google-Logo-PNG-Clipart.png",
    },
    { src: "https://www.pngmart.com/files/23/Slack-Logo-PNG-File.png" },
    { src: "https://www.pngmart.com/files/22/GitHub-Transparent-PNG.png" },
  ];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="h-full w-full absolute inset-y-0">
        <div className="h-full relative">
          <svg
            className="md:translate-y-1/2 sm:translate-x-1/2 lg:translate-x-full absolute right-full transform translate-y-1/3 translate-x-1/4"
            width="404"
            height="784"
            fill="none"
            viewBox="0 0 404 784"
            id="Windframe_ZsQf8hgtu"
          >
            <defs>
              <pattern
                id="e229dbec-10e9-49ee-8ec3-0286ca089edf"
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <rect
                  x="0"
                  y="0"
                  width="4"
                  height="4"
                  className="text-gray-100"
                  fill="currentColor"
                ></rect>
              </pattern>
            </defs>
            <rect
              width="404"
              height="784"
              fill="url(#e229dbec-10e9-49ee-8ec3-0286ca089edf)"
            ></rect>
          </svg>
          <svg
            className="sm:-translate-x-1/2 md:-translate-x-3/4 lg:-translate-x-full absolute left-full transform -translate-y-3/4 -translate-x-1/4"
            width="404"
            height="784"
            fill="none"
            viewBox="0 0 404 784"
            id="Windframe_aX8SoiSk1"
          >
            <defs>
              <pattern
                id="d2a68204-c383-44b1-b99f-42ccff4e5365"
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <rect
                  x="0"
                  y="0"
                  width="4"
                  height="4"
                  className="text-gray-100"
                  fill="currentColor"
                ></rect>
              </pattern>
            </defs>
            <rect
              width="404"
              height="784"
              fill="url(#d2a68204-c383-44b1-b99f-42ccff4e5365)"
            ></rect>
          </svg>
        </div>
      </div>
      <div className="pt-6 pb-16 sm:pb-24 bg-radial relative from-violet-300 via-transparent to-transparent">
        <div className="mx-auto px-4 sm:px-6 max-w-7xl">
          <nav
            aria-label="Global"
            className="items-center justify-between sm:h-10 md:justify-center relative flex"
          >
            <div className="items-center md:absolute md:inset-y-0 md:left-0 flex flex-1">
              <div className="items-center justify-between w-full md:w-auto flex">
                <a href="#">
                  <span className="sr-only">SaaSPro</span>
                  <img
                    alt="SaaSPro Logo"
                    src="https://res.cloudinary.com/speedwares/image/upload/v1659284687/windframe-logo-main_daes7r.png"
                    className="h-6 w-auto sm:h-8"
                  />
                </a>
                <div className="items-center md:hidden -mr-2 flex">
                  <button
                    aria-expanded="false"
                    type="button"
                    className="mobile-menu-button p-2 inline-flex hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 bg-white rounded-md items-center justify-center text-gray-500"
                    onClick={toggleMobileMenu}
                  >
                    <span className="sr-only">Open main menu</span>
                    <svg
                      className="h-6 w-6"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden
                      id="Windframe_0HJrazxGX"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6h16M4 12h16M4 18h16"
                      ></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="md:flex md:space-x-10 hidden">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="font-medium text-gray-600 hover:text-indigo-600"
                >
                  {link.text}
                </a>
              ))}
            </div>
            <div className="md:absolute md:flex md:items-center md:justify-end md:inset-y-0 md:right-0 hidden">
              <span className="rounded-md inline-flex shadow">
                <a
                  href="#"
                  className="items-center px-4 py-2 text-base font-medium rounded-md text-indigo-600 bg-white inline-flex border border-transparent hover:bg-gray-50"
                >
                  Log in
                </a>
              </span>
              <span className="ml-3 rounded-md inline-flex shadow">
                <a
                  href="#"
                  className="justify-center rounded-md py-2 px-4 bg-indigo-600 text-sm font-medium text-white shadow-sm inline-flex border border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 hover:bg-indigo-700"
                >
                  Sign up
                </a>
              </span>
            </div>
          </nav>
        </div>
        <div className="mt-16 mx-auto px-4 sm:mt-24 sm:px-6 max-w-7xl">
          <div className="text-center">
            <p className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
              <span className="block">Transform Your Business</span>
              <span className="text-indigo-600 block">
                With Our SaaS Platform
              </span>
            </p>
            <p className="mt-3 mx-auto text-base text-gray-600 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl max-w-md">
              Streamline operations, gain powerful insights, and accelerate
              growth with our all-in-one solution that adapts to your business
              needs.
            </p>
            <div className="mt-5 mx-auto sm:flex sm:justify-center md:mt-8 max-w-md">
              <div className="rounded-md shadow">
                <a
                  href="#"
                  className="w-full items-center justify-center px-8 py-3 text-base font-medium rounded-md text-white bg-indigo-600 md:py-4 md:text-lg md:px-10 flex border border-transparent hover:bg-indigo-700"
                >
                  Get started
                </a>
              </div>
              <div className="mt-3 rounded-md sm:mt-0 sm:ml-3 shadow">
                <a
                  href="#"
                  className="w-full items-center justify-center px-8 py-3 text-base font-medium rounded-md text-indigo-600 bg-white md:py-4 md:text-lg md:px-10 flex border border-transparent hover:bg-gray-50"
                >
                  Live demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative">
        <div aria-hidden className="absolute inset-0 flex flex-col">
          <div className="flex-1"></div>
          <div className="w-full bg-gray-50 flex-1"></div>
        </div>
        <div className="mx-auto px-4 sm:px-6 max-w-7xl">
          <img
            alt="Dashboard interface showing analytics, metrics, and interactive charts for a business SaaS application"
            src="https://devwares-pull-zone.b-cdn.net/mockimages/51shots_so%20(1).png"
            className="relative rounded-lg shadow-xl mx-auto"
          />
        </div>
      </div>
      <div className="bg-gray-50 pt-12 sm:pt-16">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mx-auto text-center max-w-4xl">
            <p className="mt-3 text-xl text-gray-600 sm:mt-4">
              Trusted by over 5,000 companies worldwide
            </p>
          </div>
          <div className="mt-10 pb-12 sm:pb-16 justify-around flex flex-wrap">
            {companyLogos.map((logo, index) => (
              <img
                key={index}
                alt="Company logo"
                src={logo.src}
                className="h-8"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
