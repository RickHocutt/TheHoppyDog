import heroImage from '../assets/hoppy-dog-hero.jpg';
import mainLogo from '../assets/hoppy-dog-logo.jpg';
import SetTitle from './SetTitle';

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
            <div className="flex justify-center items-center flex-col md:flex-row mb-4">
              <img src={mainLogo} className="w-40 h-40 rounded-full block mr-6" />
              <h1 className="text-4xl lg:text-6xl font-bold mb-8 drop-shadow-2xl" style={{ fontFamily: "'Original Surfer', sans-serif" }}>
                Welcome to <span className="text-amber-400"> <br/> The Hoppy Dog</span>
              </h1>
            </div>

            <p className="text-xl text-gray-200 mb-8 leading-relaxed drop-shadow-lg">
              Southern New Hampshire's only indoor dog park &amp; taproom serving local craft beer and wine
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}