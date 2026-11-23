import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { Button } from "../../components/ui/button";
import { Checkbox, Input, Select } from "../../components/ui/fields";
import { Tabs } from "../../components/ui/tabs";

it("keeps a pending submit action labeled and disables duplicate submission", () => {
  const markup = renderToStaticMarkup(
    <Button type="submit" pending>
      Saving
    </Button>,
  );
  expect(markup).toContain('type="submit"');
  expect(markup).toContain('aria-busy="true"');
  expect(markup).toContain('disabled=""');
  expect(markup).toContain(">Saving</button>");
});

it("connects field labels, hints and errors to their native controls", () => {
  const input = renderToStaticMarkup(
    <Input
      id="email"
      label="Email"
      hint="Use your work email."
      error="Enter an email."
      aria-describedby="privacy"
    />,
  );
  expect(input).toContain('for="email"');
  expect(input).toContain('aria-describedby="privacy email-hint email-error"');
  expect(input).toContain('aria-invalid="true"');
  expect(input).toContain('id="email-error"');

  const select = renderToStaticMarkup(
    <Select id="service" label="Service">
      <option value="web">Web</option>
    </Select>,
  );
  expect(select).toContain('for="service"');
  expect(select).toContain('<option value="web">Web</option>');

  const checkbox = renderToStaticMarkup(
    <Checkbox id="consent" label="I agree" required />,
  );
  expect(checkbox).toContain('for="consent"');
  expect(checkbox).toContain('type="checkbox"');
  expect(checkbox).toContain('required=""');
});

it("selects the first enabled tab when the requested starting tab is disabled", () => {
  const markup = renderToStaticMarkup(
    <Tabs
      label="Products"
      defaultValue="keelix"
      items={[
        {
          id: "keelix",
          label: "Keelix",
          content: "Keelix details",
          disabled: true,
        },
        { id: "workup", label: "Workup", content: "Workup details" },
      ]}
    />,
  );
  expect(markup).toMatch(/aria-selected="false"[^>]*disabled=""[^>]*>Keelix/);
  expect(markup).toMatch(/aria-selected="true"[^>]*tabindex="0"[^>]*>Workup/);
  expect(markup).toMatch(/role="tabpanel"[^>]*hidden=""[^>]*>Keelix details/);
});
