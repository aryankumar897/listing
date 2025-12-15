import { styled } from "@mui/material/styles";

export const AuthContainer = styled("div")({
  display: "flex",
  minHeight: "100vh",
 // backgroundColor: "#f9fafb",
  flexDirection: "column",
  "@media (min-width: 900px)": {
    flexDirection: "row",
  },
});

export const FormSection = styled("div")({
  flex: "0 0 100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "24px",
  "@media (min-width: 900px)": {
    flex: 1,
    padding: "32px",
  },
});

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
