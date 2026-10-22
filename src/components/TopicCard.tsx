import { Link } from "react-router-dom";
import type { TopicCategory } from "../data/studyTopics";

interface TopicCardProps {
  title: string;
  emoji: string;
  to: string;
  category: TopicCategory;
}

export default function TopicCard({
  title,
  emoji,
  to,
  category,
}: TopicCardProps) {
  return (
    <Link to={to} className="topic-card" data-category={category}>
      <span className="topic-card-top">
        <span className="topic-card-emoji" aria-hidden="true">
          {emoji}
        </span>
        <span className="topic-card-arrow" aria-hidden="true">
          ↗
        </span>
      </span>
      <span className="topic-card-category">{category}</span>
      <span className="topic-card-title">{title}</span>
    </Link>
  );
}
