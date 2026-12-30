import { Link } from "react-router-dom";
import { usePublic } from "../hooks/usePublic";

export function NotFound() {
  const { t, href } = usePublic();
  return (
    <section className="section container centered">
      <h1>404</h1>
      <Link className="button gold" to={href()}>
        {t("backHome")}
      </Link>
    </section>
  );
}
