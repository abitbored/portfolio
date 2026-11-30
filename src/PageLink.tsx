import { Link as RouterLink, useLocation, type LinkProps } from "react-router";

// Each pre-rendered page owns its metadata. Keep same-page anchors client-side.
export function Link(props: LinkProps & { to: string }) {
  const current = useLocation();
  const path = props.to.split("#")[0];
  return (
    <RouterLink
      {...props}
      reloadDocument={Boolean(path && path !== current.pathname)}
    />
  );
}
