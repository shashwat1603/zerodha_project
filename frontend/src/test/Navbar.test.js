import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../landing_page/Navbar";

describe("Navbar Component", () => {

  test("renders logo image", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const logo = screen.getByAltText("Logo");
    expect(logo).toBeInTheDocument();
  });

  test("renders Signup navigation link", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const signupLink = screen.getByText(/signup/i);
    expect(signupLink).toBeInTheDocument();
  });

});