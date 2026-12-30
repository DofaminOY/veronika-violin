import { useEffect, useState } from "react";
import {
  api,
  setAuth,
  useAppDispatch,
  useAppSelector,
} from "../../store/store";
import { Login } from "./pages/Login";
import { StudioShell } from "./layout/StudioShell";

export function Studio() {
  const auth = useAppSelector((s) => s.studio.auth),
    dispatch = useAppDispatch();
  const session = api.useSessionQuery(undefined, { skip: !!auth });
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (session.data) {
      dispatch(setAuth(session.data));
      setChecked(true);
    } else if (session.isError) setChecked(true);
  }, [session.data, session.isError, dispatch]);
  if (auth) return <StudioShell />;
  if (!checked)
    return (
      <div className="studio-login">
        <div className="studio-loading">VERONIKA STUDIO · lädt…</div>
      </div>
    );
  return <Login />;
}
