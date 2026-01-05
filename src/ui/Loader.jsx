import Container from "./Container";

function Loader({ size = "16" }) {
  return (
    <Container>
      <div
        className={`animate-spin border-4 border-gray-300 border-b-transparent rounded-full h-${size} w-${size}`}
      ></div>
    </Container>
  );
}

export default Loader;
