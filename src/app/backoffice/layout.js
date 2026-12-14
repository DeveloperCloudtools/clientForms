

import Providers from "@/components/providers";
import SidebarWrapper from "@/components/Layout/SidebarWrapper";
import AuthGuard from "@/components/Layout/AuthGuard";

export default function BackofficeLayout({ children }) {
  return (
    <Providers>
      <AuthGuard>
      <SidebarWrapper>
        {children}
      </SidebarWrapper>
      </AuthGuard>
    </Providers>
  );
}