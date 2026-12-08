import heroImage from "../assets/hoppy-dog-hero.jpg";
import mainLogo from "../assets/hoppy-dog-logo.png";
import { Heart, Users, Shield, Award } from "lucide-react";
import storyImage from "../assets/dog-park.jpg";
import dogsAndBeer from "../assets/dogs-and-beer.jpg";
import dogsTreeStand from "../assets/dogs-tree-stand.jpg";
import { Map } from "./Map";
import SetTitle from "./SetTitle";

export function HomePage() {
  return (
    <div className="bg-charcoal-700">
      <SetTitle title="Home" />
      {/* Hero Section */}
      <section className="grid w-full">
        <img
          src={heroImage}
          alt="The Hoppy Dog indoor dog park, taproom, and lounge"
          className="col-start-1 row-start-1 block w-full h-auto self-start"
        />

        <div className="col-start-1 row-start-1 z-10 mt-10 w-full max-w-5xl justify-self-center self-start px-4 text-center text-ale-50">
          <div className="my-8 rounded-2xl border border-ale-300/30 bg-charcoal-700/80 p-8 backdrop-blur-sm">
            <div className="flex flex-col items-center justify-center md:mb-4 md:flex-row">
              <img
                src={mainLogo}
                alt=""
                className="block h-40 w-40 rounded-full md:mr-6"
              />
              <h1 className="mb-8 text-4xl text-ale-50 drop-shadow-2xl lg:text-6xl">
                Welcome to{" "}
                <span className="text-ale-300">
                  {" "}
                  <br /> The Hoppy Dog
                </span>
              </h1>
            </div>

            <p className="mb-4 text-lg leading-relaxed text-neutral-100 drop-shadow-lg">
              Southern New Hampshire's only indoor dog park &amp; taproom
              serving local craft beer and wine
            </p>
            <p className="mb-2 text-xl leading-relaxed text-ale-300 drop-shadow-lg">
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

      <section id="map" className="bg-charcoal-700 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center">
              <h2 className="mb-4 text-5xl">Come Hang Out With Us!</h2>
            </div>
            <Map />
          </div>
        </div>
      </section>

      <section id="about" className="relative bg-charcoal-500 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-6 text-5xl">
              About <span className="text-ale-300">The Hoppy Dog</span>
            </h2>
            <p className="text-xl leading-relaxed">
              Born and raised in the Granite State, we're more than just a dog
              park - we're a community where New Hampshire dogs and their humans
              can socialize, relax, and create wicked good memories.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-charcoal-700 py-20">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-8 text-4xl">Our Story</h2>
              <div className="space-y-6 leading-relaxed">
                <p>
                  The Hoppy Dog was born from a simple observation: Dog owners
                  needed a place where they could enjoy quality time while their
                  pets socialized safely, especially during those brutal New
                  England winters.
                </p>
                <p>
                  Our founders, Jim and Theresa Robinson, lifelong Granite
                  Staters and dog lovers who saw an opportunity to create a
                  space that serves both the four-legged and two-legged members
                  of our community. After traveling around visiting dog parks,
                  they realized there was a gap in the market for a premium
                  indoor experience right here in the "Live Free or Die" state.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src={storyImage}
                alt="Customers enjoying drinks with their dog at The Hoppy Dog"
                className="rounded-lg shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-t from-charcoal-900/70 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Park Photos */}
      <section className="bg-charcoal-500 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-6 text-4xl">Around the Park</h2>
            <p className="mx-auto max-w-3xl text-xl">
              Every corner is built for dogs to hang out and humans to unwind.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <figure>
              <img
                src={dogsAndBeer}
                alt="A Rottweiler and a yellow Labrador sitting on the turf platform while their person enjoys a drink"
                className="rounded-lg shadow-2xl w-full h-96 object-cover"
              />
              <figcaption className="mt-4 text-center text-neutral-300">
                A cold drink and a front-row seat while the dogs settle in
              </figcaption>
            </figure>
            <figure>
              <img
                src={dogsTreeStand}
                alt="A black Labrador and a yellow Labrador sitting on the wooden platform around the indoor tree"
                className="rounded-lg shadow-2xl w-full h-96 object-cover"
              />
              <figcaption className="mt-4 text-center text-neutral-300">
                The indoor tree stand, a favorite hangout
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-charcoal-700 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl">Our Mission &amp; Values</h2>
            <p className="mx-auto max-w-3xl text-xl">
              We're committed to creating a safe, fun, and inclusive environment
              where dogs and their families can thrive together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500">
                <Heart className="h-10 w-10 text-ale-50" />
              </div>
              <h3 className="mb-4 text-2xl">Community</h3>
              <p className="leading-relaxed">
                Building connections between dogs and their owners through
                shared experiences and good old-fashioned New England
                neighborliness.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500">
                <Shield className="h-10 w-10 text-ale-50" />
              </div>
              <h3 className="mb-4 text-2xl">Safety First</h3>
              <p className="leading-relaxed">
                Maintaining the highest standards of cleanliness, security, and
                health protocols.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500">
                <Award className="h-10 w-10 text-ale-50" />
              </div>
              <h3 className="mb-4 text-2xl">Quality</h3>
              <p className="leading-relaxed">
                Offering premium facilities, locally-sourced craft beverages,
                and service that exceeds expectations.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-amber-500">
                <Users className="h-10 w-10 text-ale-50" />
              </div>
              <h3 className="mb-4 text-2xl">Inclusion</h3>
              <p className="leading-relaxed">
                Welcoming dogs of all sizes, breeds, and personalities in a
                judgment-free environment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
