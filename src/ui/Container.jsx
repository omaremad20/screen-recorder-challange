function Container({ children }) {
  return (
    <div className="h-dvh bg-linear-to-br flex justify-center from-gray-800 via-gray-900 to-gray-950 pt-16">
      <div className="w-[95%] mx-auto flex flex-col space-y-3 justify-center items-center">
        {children}
      </div>
    </div>
  );
}

export default Container;
