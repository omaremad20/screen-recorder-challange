import Button from "./../../ui/Button";
import Container from "./../../ui/Container";

function NotFound() {
  return (
    <Container>
      <h1 className="text-4xl font-bold text-center text-gray-100">
        Page Not Found
      </h1>
      <p className="text-sm text-center text-gray-100/90">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Button title={"Home"} type={"link"} content={"Go Home"} to={"/"} />
    </Container>
  );
}

export default NotFound;
