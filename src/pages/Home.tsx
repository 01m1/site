import linkedin from "../assets/linkedin.svg";
import github from "../assets/github.svg";
import sta from "../assets/university_of_st_andrews_logo.jpeg";
import { useNavigate } from "react-router-dom";
import "../styles/index.css";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <div className="pt-10 pb-5 flex flex-col items-center space-y-4 @container">
        <h1 className="text-5xl font-mono">Osi Mayungbo</h1>
        <div className="space-x-2 gap-y-5 flex @5xl:flex-row items-center">
          <a
            href="https://www.linkedin.com/in/osi-mayungbo/"
            className="font-mono"
            target="_blank"
          >
            <button className="flex items-center cursor-pointer border-b-3 border-solid border-gray-500 bg-gray-200 hover:bg-gray-300 py-3 px-3 rounded">
              <img src={linkedin} width={32}></img>
            </button>
          </a>
          <a
            href="https://github.com/01m1"
            className="font-mono"
            target="_blank"
          >
            <button className="flex items-center cursor-pointer border-b-3 border-solid border-gray-500 py-3 px-3 bg-gray-200 hover:bg-gray-300 rounded">
              <img src={github} width={32}></img>
            </button>
          </a>
          <a
            href="mailto:osimayungbo@gmail.com"
            className="font-mono"
            target="_blank"
          >
            <button className="flex items-center cursor-pointer border-b-3 border-solid border-gray-500 bg-gray-200 hover:bg-gray-300 py-4 px-4 rounded">
              ✉️
            </button>
          </a>
        </div>

        <div className="border-3 border-b-5 border-gray-500 rounded-md pb-5">
          <div className="flex flex-col items-center w-85 md:w-180 lg:w-210">
            <h1 className="text-2xl pt-5">About Me</h1>
            <p className="pl-4 text-[10px] md:text-[12px] lg:text-xl flex items-center">
              <div>
                <strong>
                  <a
                    className="text-blue-500"
                    href="https://www.st-andrews.ac.uk/subjects/computer-science/computer-science-bsc/direct/"
                    target="_blank"
                  >
                    Direct Entry{" "}
                  </a>
                </strong>
                Computer Science student at the
                <strong>
                  <a
                    className="text-blue-500"
                    href="https://www.st-andrews.ac.uk/"
                    target="_blank"
                  >
                    {" "}
                    University of St Andrews{" "}
                  </a>
                </strong>
              </div>
              <img className="w-15" src={sta}></img>
            </p>
            <strong className="text-gray-500 text-[10px] md:text-[12px] lg:text-[16px]">
              (Sep 2024 - Jun 2027)
            </strong>
            <hr className="border-1 mb-5 mt-5 w-75 md:w-180 xl:w-180 text-gray-400"></hr>
            <h1 className="text-2xl">Experience</h1>
            <p className="pl-5 text-[10px] md:text-[12px] lg:text-xl flex items-center mt-5">
              <div>
                Software Engineer Intern at
                <strong>
                  <a
                    className="text-blue-500"
                    href="https://the-trackr.com/"
                    target="_blank"
                  >
                    {" "}
                    Trackr
                  </a>
                </strong>
              </div>
            </p>
            <strong className="text-gray-500 text-[10px] md:text-[12px] lg:text-[16px]">
              (Dec 2026 - Present)
            </strong>
            <p className="pl-5 text-[10px] md:text-[12px] lg:text-xl flex items-center mt-5">
              <div>
                Software Engineer Intern at
                <strong>
                  <a
                    className="text-blue-500"
                    href="https://www.bamfunds.com/"
                    target="_blank"
                  >
                    {" "}
                    Balyasny Asset Management
                  </a>
                </strong>
              </div>
            </p>
            <strong className="text-gray-500 text-[10px] md:text-[12px] lg:text-[16px]">
              (Jun 2026 - Sep 2026)
            </strong>
            <p className="pl-5 text-[10px] md:text-[12px] lg:text-xl flex items-center mt-5">
              <div>
                Software Engineer Intern at
                <strong>
                  <a
                    className="text-blue-500"
                    href="https://www.arm.com/"
                    target="_blank"
                  >
                    {" "}
                    Arm
                  </a>
                </strong>
              </div>
            </p>
            <strong className="text-gray-500 text-[10px] md:text-[12px] lg:text-[16px]">
              (Jun 2025 - Aug 2025)
            </strong>
            <p className="text-[10px] pl-5 md:text-[12px] lg:text-xl items-center mt-5">
              <div>
                Spring/Insight Programmes at
                <strong>
                  <a
                    className="text-blue-500"
                    href="https://www.citadel.com/"
                    target="_blank"
                  >
                    {" "}
                    Citadel
                  </a>
                </strong>
                ,
                <strong>
                  <a
                    className="text-blue-500"
                    href="https://www.flowtraders.com/"
                    target="_blank"
                  >
                    {" "}
                    SIG
                  </a>
                </strong>
                , and
                <strong>
                  <a
                    className="text-blue-500"
                    href="https://www.mlp.com/"
                    target="_blank"
                  >
                    {" "}
                    Millennium
                  </a>
                </strong>
              </div>
            </p>
            <strong className="text-gray-500 text-[10px] md:text-[12px] lg:text-[16px]">
              (Mar 2025 - May 2025)
            </strong>
            <hr className="text-gray-400 border-1 mb-5 mt-8 w-75 md:w-180 xl:w-180"></hr>
            <h1 className="text-2xl mb-4">Programming Languages</h1>
            <p className="text-[12px] md:text-xl">
              Python • Java • C++ • C • SQL • JavaScript • TypeScript
            </p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button
            className="font-mono items-center cursor-pointer w-27 border-b-3 border-gray-500 bg-gray-200 hover:bg-gray-300 py-4 rounded"
            onClick={() => {
              navigate("/projects");
            }}
          >
            Projects
          </button>
          <a
            href="/site/Osi_Mayungbo_Resume.pdf"
            target="_blank"
            type="application/pdf"
          >
            <button className="font-mono cursor-pointer bg-gray-200 w-27 border-b-3 border-solid border-gray-500 hover:bg-gray-300 py-4 rounded">
              Resume
            </button>
          </a>
        </div>
      </div>
    </>
  );
}

export default Home;
