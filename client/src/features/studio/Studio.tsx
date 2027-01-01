import { useEffect, useState } from "react";

import {
  api,
  setAuth,
  useAppDispatch,
  useAppSelector,
} from "../../store/store";

import { Login } from "./pages/Login";
import { StudioShell } from "./layout/StudioShell";

import {
  AdminLanguageProvider,
  useAdminLanguage,
} from "./i18n/AdminLanguageProvider";

export function Studio() {
  return (
    <AdminLanguageProvider>
      <StudioContent />
    </AdminLanguageProvider>
  );
}

function StudioContent() {
  const { t } = useAdminLanguage();

  const auth = useAppSelector((s) => s.studio.auth);

  const dispatch = useAppDispatch();

  const session = api.useSessionQuery(undefined, { skip: !!auth });

  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (session.data) {
      dispatch(setAuth(session.data));
      setChecked(true);
    } else if (session.isError) {
      setChecked(true);
    }
  }, [session.data, session.isError, dispatch]);

  if (auth) {
    return <StudioShell />;
  }

  if (!checked) {
    return (
      <div className="studio-login">
        <div className="studio-loading">
          VERONIKA STUDIO · {t("status.loading")}
        </div>
      </div>
    );
  }

  return <Login />;
}
