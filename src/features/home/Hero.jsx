import Button from "../../ui/Button";
import Container from "../../ui/Container";

function Hero() {
  return (
    <Container>
      <h2 className="text-gray-100 text-5xl text-center">Best Recorder</h2>
      <p className="text-sm text-gray-200 text-center">
        Get Start And Record Everything.
      </p>
      <Button
        type="link"
        title={"Get Start"}
        to={"/screen-recorder"}
        content={"Getting Start"}
      />
    </Container>
  );
}

export default Hero;
