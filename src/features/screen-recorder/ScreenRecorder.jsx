import Button from "./../../ui/Button";
import Container from "./../../ui/Container";

function ScreenRecorder() {
  return (
    <Container>
      <Button
        content={"Start Recording 🔴"}
        type={"button"}
        title={"Start Recording"}
      />
    </Container>
  );
}

export default ScreenRecorder;
