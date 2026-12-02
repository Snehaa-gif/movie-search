import { Link } from "react-router-dom";
import { Message } from "../components/StatusMessage";

function NotFoundPage() {
  return (
    <Message icon="🎞️" title="Page not found">
      <p>This page doesn't exist.</p>
      <Link to="/" className="mt-4 inline-block font-medium text-amber-400 hover:underline">Go to search →</Link>
    </Message>
  );
}

export default NotFoundPage;
