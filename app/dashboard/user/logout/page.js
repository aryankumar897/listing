"use  client";

import VerticalTabs from "@/components/dashboard/user/VerticalTabs";
import Logout from "@/components/dashboard/user/logout/Logout";

export default function UserDashboardPage() {
  return (
    <VerticalTabs>
      <Logout />
    </VerticalTabs>
  );
}
