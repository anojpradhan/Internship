import { Divider } from "primereact/divider";
import { Button } from "primereact/button";

const Footer = () => {
  return (
    <footer
      style={{
        marginTop: "2rem",
        padding: "1.5rem",
        background: "var(--surface-100)",
      }}
    >
      <Divider />

      <div className="flex justify-content-between align-items-center flex-wrap gap-3">
        <span className="text-sm text-600">
          © {new Date().getFullYear()} Submitted by Anoj Pradhan
        </span>

        <div className="flex gap-2">
          <Button
            icon="pi pi-github"
            className="p-button-text p-button-sm"
            aria-label="GitHub"
            onClick={() =>
              window.open("https://github.com/anojpradhan", "_blank")
            }
          />

          <Button
            icon="pi pi-briefcase"
            className="p-button-text p-button-sm"
            aria-label="Portfolio"
            onClick={() => window.open("https://anojpradhan.com.np", "_blank")}
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
