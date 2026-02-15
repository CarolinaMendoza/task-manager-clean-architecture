import React from "react";
import { render, screen } from "@testing-library/react";
import { AuthGuard } from "./AuthGuard";

const replaceMock = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ replace: replaceMock }),
}));

jest.mock("@/infrastructure/auth/tokenStorage", () => ({
  tokenStorage: {
    get: jest.fn(),
  },
}));

import { tokenStorage } from "@/infrastructure/auth/tokenStorage";

describe("AuthGuard", () => {
  beforeEach(() => {
    replaceMock.mockClear();
    (tokenStorage.get as jest.Mock).mockReset();
  });

  it("redirects to /login when no token", () => {
    (tokenStorage.get as jest.Mock).mockReturnValue(null);

    render(
      <AuthGuard>
        <div>Protected</div>
      </AuthGuard>
    );

    expect(replaceMock).toHaveBeenCalledWith("/login");
    expect(screen.queryByText("Protected")).toBeNull();
  });

  it("renders children when token exists", () => {
    (tokenStorage.get as jest.Mock).mockReturnValue("token");

    render(
      <AuthGuard>
        <div>Protected</div>
      </AuthGuard>
    );

    expect(replaceMock).not.toHaveBeenCalled();
    expect(screen.getByText("Protected")).toBeInTheDocument();
  });
});
