import { useState } from "react";
import { Link } from "react-router-dom";
import TopicCard from "../components/TopicCard";
import { studyTopics, topicCategories } from "../data/studyTopics";
import "./HomePage.css";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All topics");
  const topics = studyTopics.filter(
    (topic) =>
      (category === "All topics" || topic.category === category) &&
      `${topic.title} ${topic.category}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="hero-copy">
          <p className="eyebrow">
            <span aria-hidden="true">✳</span> A little more curious, every day
          </p>
          <h1 id="home-heading">
            Small studies.
            <br />
            <em>Big discoveries.</em>
          </h1>
          <p className="hero-description">
            From Roman emperors to the rings of Saturn. Pick a rabbit hole, flip
            a few cards, and find your next “I knew that!”
          </p>
          <a className="hero-button" href="#topic-library">
            Find your next topic <span aria-hidden="true">↗</span>
          </a>
          <p className="hero-footnote">
            {studyTopics.length} topics. Plenty of aha moments.
          </p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="art-spark spark-one">✳</span>
          <div className="art-card art-card-back">
            <span>STAY CURIOUS</span>
            <span className="orbit">◎</span>
          </div>
          <div className="art-card art-card-front">
            <span className="art-card-label">
              A LITTLE KNOWLEDGE GOES A LONG WAY
            </span>
            <span className="art-globe">✺</span>
            <span className="art-card-title">
              Oh, the things
              <br />
              you’ll know.
            </span>
            <span className="art-card-bottom">
              ONE CARD AT A TIME <span>↗</span>
            </span>
          </div>
          <span className="art-sticker">
            For the
            <br />
            <em>curious minds.</em>
          </span>
          <span className="art-spark spark-two">✧</span>
        </div>
      </section>

      <Link className="prep-banner" to="/jeopardy-prep">
        <span className="prep-banner-icon" aria-hidden="true">
          ▦
        </span>
        <div>
          <span className="eyebrow">Ready for the buzzer?</span>
          <h2>Make it a game night.</h2>
        </div>
        <p>
          Practice boards, quick drills, and a little friendly competition with
          yourself.
        </p>
        <span className="prep-banner-link">
          Explore Jeopardy Prep <span aria-hidden="true">↗</span>
        </span>
      </Link>

      <section
        id="topic-library"
        className="topic-library"
        aria-labelledby="library-heading"
      >
        <div className="library-heading">
          <div>
            <p className="eyebrow">Follow your curiosity</p>
            <h2 id="library-heading">
              The topic collection<span>.</span>
            </h2>
          </div>
          <label className="topic-search">
            <span aria-hidden="true">⌕</span>
            <span className="sr-only">Search topics</span>
            <input
              type="search"
              placeholder="Find something interesting…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
        <div className="topic-filters" aria-label="Filter topics by subject">
          {topicCategories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="topic-count" role="status">
          {topics.length} {topics.length === 1 ? "topic" : "topics"} to explore
        </p>
        <div className="topics-grid">
          {topics.map((topic) => (
            <TopicCard key={topic.to} {...topic} />
          ))}
        </div>
        {topics.length === 0 && (
          <div className="topic-empty">
            <h3>No discoveries here just yet.</h3>
            <p>Try another search or browse the full collection.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All topics");
              }}
            >
              Show all topics
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
