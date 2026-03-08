import React from "react";
import Title from "./Header.styles.ts";

const Header = ({ appTitle }) => {
  return (
    <>
      <Title>{appTitle}</Title>
    </>
  );
};

export default Header;
