import heroImage from "../assets/hoppy-dog-hero.jpg";
import mainLogo from "../assets/hoppy-dog-logo.jpg";
import { Map } from "./Map";
import SetTitle from "./SetTitle";

export function HomePage() {
  return (
    <div className="bg-gray-900">
      <SetTitle title="Home" />
      {/* Hero Section */}
      <section className="grid w-full">
        <img
          src={heroImage}
          alt="The Hoppy Dog indoor dog park, taproom, and lounge"
          className="col-start-1 row-start-1 block w-full h-auto self-start"
        />

        <div className="col-start-1 row-start-1 z-10 w-full max-w-5xl justify-self-center self-start text-center text-white px-4 mt-10">
          <div className="bg-black bg-opacity-50 my-8 p-8 rounded-2xl">
            <div className="flex justify-center items-center flex-col md:flex-row md:mb-4">
              <img
                src={mainLogo}
                className="w-40 h-40 rounded-full block md:mr-6"
              />
              <h1
                className="text-4xl lg:text-6xl font-bold mb-8 drop-shadow-2xl"
                style={{ fontFamily: "'Original Surfer', sans-serif" }}
              >
                Welcome to{" "}
                <span className="text-amber-400">
                  {" "}
                  <br /> The Hoppy Dog
                </span>
              </h1>
            </div>

            <p className="text-lg text-gray-200 mb-4 leading-relaxed drop-shadow-lg">
              Southern New Hampshire's only indoor dog park &amp; taproom
              serving local craft beer and wine
            </p>
            <p className="text-xl text-gray-200 mb-2 leading-relaxed drop-shadow-lg">
              Download our App and Upload Vax Records
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-4">
              <a
                href="https://apps.apple.com/us/app/the-hoppy-dog/id6805862918?_branch_match_id=1655291953276209992"
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                iPhone App
              </a>

              <a
                href="https://thehoppydog.app.link/app"
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Online App
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center">
              <h2 className="mb-4 text-4xl font-bold text-white">
                Come Hang Out With Us!
              </h2>
            </div>
            <Map />
          </div>
        </div>
      </section>
    </div>
  );
}
