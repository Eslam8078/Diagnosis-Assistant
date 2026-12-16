import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RouterProvider } from "react-router-dom";

import { router } from "../Router";
import Results from "../pages/Results/Results";

// The real router is used, not a hand-built one, so these tests fail if a
// route is renamed, removed or pointed at the wrong component.
async function renderAt(path) {
  await router.navigate(path);
  return render(<RouterProvider router={router} />);
}

describe("home page", () => {
  it("opens in English with the product name and a call to action", async () => {
    await renderAt("/");

    expect(
      screen.getByRole("heading", { name: "Diagnosis Assistant AI" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get Started" })).toHaveAttribute(
      "href",
      "/Diagnosis"
    );
  });

  it("switches the whole page to Arabic and back", async () => {
    await renderAt("/");

    userEvent.click(screen.getByRole("button", { name: "العربية" }));

    expect(
      screen.getByRole("heading", { name: "مساعد تشخيص الأمراض الذكي" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "ابدأ الآن" })).toBeInTheDocument();

    userEvent.click(screen.getByRole("button", { name: "English" }));

    expect(
      screen.getByRole("heading", { name: "Diagnosis Assistant AI" })
    ).toBeInTheDocument();
  });

  it("describes the three features", async () => {
    await renderAt("/");

    expect(screen.getByRole("heading", { name: "Quick Diagnosis" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Accurate Results" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Expert Advice" })).toBeInTheDocument();
  });
});

describe("header", () => {
  it("links to every page of the app", async () => {
    await renderAt("/");

    const nav = screen.getByRole("navigation");
    for (const [label, href] of [
      ["Home", "/"],
      ["Diagnosis", "/Diagnosis"],
      ["Contact us", "/Contact"],
      ["Login", "/Login"],
      ["Register", "/Register"],
    ]) {
      expect(within(nav).getByRole("link", { name: label })).toHaveAttribute("href", href);
    }
  });
});

describe("diagnosis form", () => {
  it("keeps what the patient types in every field", async () => {
    await renderAt("/Diagnosis");

    userEvent.type(screen.getByLabelText("Name:"), "Sara Hassan");
    userEvent.type(screen.getByLabelText("Age:"), "34");
    userEvent.type(screen.getByLabelText("Gender:"), "female");
    userEvent.type(screen.getByLabelText("Symptoms:"), "fever and cough");

    expect(screen.getByLabelText("Name:")).toHaveValue("Sara Hassan");
    expect(screen.getByLabelText("Age:")).toHaveValue("34");
    expect(screen.getByLabelText("Gender:")).toHaveValue("female");
    expect(screen.getByLabelText("Symptoms:")).toHaveValue("fever and cough");
  });

  it("sends the patient on to the results page", async () => {
    await renderAt("/Diagnosis");

    // The header also carries a "Diagnosis" link, so the click is scoped to the form.
    const form = document.querySelector(".formdiagnosis form");
    userEvent.click(within(form).getByRole("link", { name: "Diagnosis" }));

    expect(
      await screen.findByRole("heading", { name: "Diagnosis Results" })
    ).toBeInTheDocument();
  });

  it("offers the same form in Arabic", async () => {
    await renderAt("/Diagnosis");

    userEvent.click(screen.getByRole("button", { name: "العربية" }));

    expect(screen.getByRole("heading", { name: "نموذج التشخيص" })).toBeInTheDocument();
    expect(screen.getByLabelText("الاسم:")).toBeInTheDocument();
    expect(screen.getByLabelText("الأعراض:")).toBeInTheDocument();
  });
});

describe("login and register", () => {
  it("the login page asks for an email and a password", async () => {
    await renderAt("/Login");

    const form = screen.getByRole("heading", { name: "Login" }).closest("form");
    expect(within(form).getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(within(form).getByLabelText("Password")).toHaveAttribute("type", "password");
  });

  it("the register page asks for a name, an email and two matching password fields", async () => {
    await renderAt("/Register");

    const form = screen.getByRole("heading", { name: "Register" }).closest("form");
    expect(within(form).getByLabelText("Full Name")).toHaveAttribute("type", "text");
    expect(within(form).getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(within(form).getByLabelText("Password")).toHaveAttribute("type", "password");
    expect(within(form).getByLabelText("Confirm Password")).toHaveAttribute("type", "password");
  });

  it("the register link on the login page opens the register page", async () => {
    await renderAt("/Login");

    const form = screen.getByRole("heading", { name: "Login" }).closest("form");
    userEvent.click(within(form).getByRole("link", { name: "Register" }));

    expect(
      await screen.findByRole("heading", { name: "Register" })
    ).toBeInTheDocument();
  });
});

describe("contact page", () => {
  it("has a name, an email and a message field", async () => {
    await renderAt("/Contact");

    expect(screen.getByRole("heading", { name: "Contact Us" })).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });
});

describe("unknown addresses", () => {
  it("show the 404 page instead of a blank screen", async () => {
    await renderAt("/this-page-does-not-exist");

    expect(screen.getByRole("heading", { name: "404" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Page Not Found" })).toBeInTheDocument();
  });
});

describe("results page", () => {
  it("shows every value it is handed", () => {
    render(
      <Results
        name="Sara Hassan"
        age="34"
        gender="female"
        symptoms="fever and cough"
        diagnosisResult="Influenza"
      />
    );

    expect(screen.getByText("Name: Sara Hassan")).toBeInTheDocument();
    expect(screen.getByText("Age: 34")).toBeInTheDocument();
    expect(screen.getByText("Gender: female")).toBeInTheDocument();
    expect(screen.getByText("Symptoms: fever and cough")).toBeInTheDocument();
    expect(screen.getByText("Diagnosis Result: Influenza")).toBeInTheDocument();
  });
});
