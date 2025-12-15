import { styled } from "@mui/material/styles";


export const FormContainer = styled("div")({
  width: "100%",
  maxWidth: "490px",
  padding: "24px",
  borderRadius: "16px",
  boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
  backgroundColor: "#ffffff",
  "@media (min-width: 600px)": {
    padding: "32px",
    borderRadius: "24px",
    boxShadow: "0px 10px 15px -3px rgba(0,0,0,0.1)",
  },
  "& h4": {
    fontSize: "1.5rem",
    "@media (min-width: 600px)": {
      fontSize: "2rem",
    },
  },
});

export const AuthFooter = styled("div")({
  textAlign: "center",
  marginTop: "16px",
  fontSize: "0.875rem",
  "& a": {
    fontWeight: 600,
    color: "#6366f1",
    textDecoration: "none",
    "&:hover": {
      textDecoration: "underline",
    },
  },
  "@media (min-width: 600px)": {
    fontSize: "1rem",
  },
});
