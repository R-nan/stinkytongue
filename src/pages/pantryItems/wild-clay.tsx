import TopBar from "@/components/TopBar";
import "./wild-clay.css";
import Slideshow from "@/components/Slideshow";

export default function WildClayPage() {
  return (
    <div className="wild-clay-page">
      <TopBar />
      <div className="hero">
        <div className="hero-text">WILD CLAY RESEARCH</div>
        <div
          className="hero-image"
          style={{ backgroundImage: "url(/pantry/clay/wild-clay/image2.jpg)" }}
        ></div>
      </div>
      <div className="section-content">
        <div className="section-heading">What is clay?</div>

        <div className="section-paragraph">
          <p>
            First of all clay is not one thing. It’s a “conglomerate” of a large
            number of different and varying components. Eight main groups of
            components can be distinguished (which can be divided into many more
            subgroups):
          </p>
          <br />
          <ul>
            <li>- Clay mineral group</li>
            <li>- Quartz (silica)</li>
            <li>- Mica group</li>
            <li>- Feldspar group</li>
            <li>- Calcium and magnesium containing associate minerals</li>
            <li>- Iron oxide containing associate minerals</li>
            <li>- Titanium oxide containing associate minerals</li>
            <li>- Organic materials</li>
          </ul>
          <br />
          Apart from organic materials all other components are the product of a
          weathering process of a variety of minerals in rocks (Anton
          Reijnders).
          <br />
          <br />
          Clay is a network of different components working together and
          contributing different characteristics to become a new material
          (similar to fermentation, utilising different combinations of
          ingredients interacting with each other to create a new product).
        </div>

        <div className="section-heading">Clay Minerals</div>

        <div className="section-paragraph">
          <p>
            What makes clay is the presence of clay minerals. Clay minerals are
            a product of the weathering process of a variety of specific
            minerals in rocks. These specific minerals and the intensity of the
            weathering process determine which clay minerals will be formed.
            (Anton Reijnders)
            <br />
            <br />
            One can find clay and other raw materials in many places. If you dig
            a hole in your garden, you might find interesting clay. If you ask a
            farmer, surely, he will have areas in his fields with interesting
            resources.
            <br />
            <br />
            Harvesting wild clay involves community, needing an agreement from
            the land owner to access and harvest as well as the physical labour
            associated with harvest. It can be done as an individual but working
            as a group leads to a shared experience and a physical thing
            representing this.
            <br />
            <br />
            The wild clay process is very intensive and requires understanding
            clay bodies and how to refine the raw material that has been
            harvested.
          </p>
        </div>

        <img
          src="/pantry/clay/wild-clay/image1.jpg"
          alt="Material Research"
          className="wild-clay-image"
        />

        <div className="section-heading">
          Understanding the layers of land to harvest wild clay
        </div>

        <div className="section-paragraph">
          <p>Layers of soil (typically):</p>
          <br />
          <ul>
            <li>
              Organic: consisting of grasses and what is visible to the naked
              eye
            </li>

            <li>
              <a
                href="https://braytopsoilandgravel.com/the-structure-types-and-function-of-topsoil/#:~:text=The%20topsoil%20layer%20is%20a,%2C%20dead%20insects%2C%20and%20twigs."
                target="_blank"
                rel="noreferrer"
                className="external-link"
              >
                <h3>1. Top soil</h3>
                The topsoil layer is a mixture of sand, silt, clay, and
                broken-down organic matter, called humus. Humus is a rich,
                highly decomposed organic matter mostly made from dead plants,
                crunched-up leaves, dead insects, and twigs. ↗
              </a>
            </li>

            <li>
              <a
                href="https://en.wikipedia.org/wiki/Subsoil#:~:text=Subsoil%20is%20the%20layer%20of,are%20smaller%20mixed%20with%20it."
                target="_blank"
                rel="noreferrer"
                className="external-link"
              >
                <h3>2. Subsoil</h3>
                Subsoil is the layer of soil under the topsoil on the surface of
                the ground. Like topsoil, it is composed of a variable mixture
                of small particles such as sand, silt and clay, but with a much
                lower percentage of organic matter and humus.
              </a>
            </li>

            <li>
              <a
                href="https://opengeology.org/textbook/5-weathering-erosion-and-sedimentary-rocks/"
                target="_blank"
                rel="noreferrer"
                className="external-link"
              >
                <h3>3. Weathered Rock</h3>
                This is also known as substratum and is a zone of mechanical
                weathering. Here, bedrock fragments are physically broken but
                not chemically altered. This layer contains no organic material.
              </a>
            </li>
          </ul>
        </div>

        <img
          src="/pantry/clay/wild-clay/image3.jpg"
          alt="Material Research"
          className="wild-clay-image"
        />

        <div className="section-heading">
          Harvest - The Land: Beemster, Amsterdam
        </div>

        <div className="section-paragraph">
          <p>
            Finding suitable clay from the land can be difficult. Luckily here
            in the Netherlands a lot of the arable land has been reclaimed
            previously from the sea. Some land that farmers utilise to plant and
            grow produce derives from a dense clay base.
          </p>
        </div>
      </div>
      <div className="pantry-item-wild-clay-slideshow">
        <Slideshow imageFolder={"/pantry/clay/wild-clay"} />
      </div>
    </div>
  );
}
