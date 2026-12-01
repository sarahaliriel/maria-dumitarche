import { Quote } from "lucide-react";
import { stories } from "../content/site";
import { Photo } from "./editorial";

export function Stories() {
  if (!stories.length)
    return (
      <div className="story-state">
        <Quote size={31} />
        <h3>Histórias em preparação</h3>
        <p>
          Este espaço é reservado a relatos compartilhados com autorização de
          quem viveu cada jornada.
        </p>
      </div>
    );
  return (
    <div className="story-grid">
      {stories.map((story) => (
        <figure className="story-state" key={story.name}>
          {story.photo && (
            <div className="story-photo">
              <Photo src={story.photo} alt={story.name} />
            </div>
          )}
          <small>{story.type}</small>
          <blockquote>{story.text}</blockquote>
          <figcaption>
            {story.name}
            {story.location && " · " + story.location}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
