import { Link } from "react-router-dom";
import { usePublic } from "../../hooks/usePublic";

export function Wordmark() {
  const { href } = usePublic();
  return (
    <Link className="wordmark" to={href()} aria-label="Veronika Violin">
      <span>VERONIKA</span>
      <small>V I O L I N</small>
    </Link>
  );
}
