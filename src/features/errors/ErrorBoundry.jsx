import { useRouteError } from "react-router-dom";
import Container from "../../ui/Container";
import Button from "./../../ui/Button";

function ErrorBoundry({ errorContent = "An Error Occured" }) {
  const routerError = useRouteError();
  console.log(routerError);
  return (
    <Container>
      <h2 className="text-gray-100 text-center text-2xl">
        Something Went Wrong !
      </h2>
      <p className="text-sm text-gray-100/90 capitalize text-center">
        {routerError.data || routerError.message || errorContent}
      </p>
      <Button type="link" to={-1} content={"Go Back"} />
    </Container>
  );
}

export default ErrorBoundry;
